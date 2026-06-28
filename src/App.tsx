/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Category, CleaningReport, Transaction, UserProfile, ViewPage } from './types';
import { SAMPLE_DATASETS } from './data/sampleDatasets';
import { cleanAndTransformRawData } from './lib/pandasEngine';

import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AuthView } from './components/AuthView';
import { VibeEnvView } from './components/VibeEnvView';
import { DashboardView } from './components/DashboardView';
import { UploadView } from './components/UploadView';
import { TransactionsView } from './components/TransactionsView';
import { AiInsightsView } from './components/AiInsightsView';
import { ProfileView } from './components/ProfileView';
import { TestingSuiteView } from './components/TestingSuiteView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewPage>('home');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [lastReport, setLastReport] = useState<CleaningReport | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiProcessing, setAiProcessing] = useState(false);
  const [geminiConnected, setGeminiConnected] = useState(false);

  // Check backend health & Gemini status on startup
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setGeminiConnected(!!data.geminiConnected);
      })
      .catch(() => setGeminiConnected(false));
  }, []);

  // 1-Click Instant Demo Login (loads Q1 2026 messy bank CSV and sanitizes it immediately)
  const handleQuickDemoLogin = () => {
    const demoProfile: UserProfile = {
      name: 'Alex Vibe',
      email: 'alex.vibe@demo.ai',
      currencyCode: 'USD',
      currencySymbol: '$',
      monthlyBudget: 3500,
      savingsGoal: 10000,
      riskTolerance: 'moderate',
      aiAutoCategorize: true,
    };

    setUser(demoProfile);

    // Load personal 2026 sample dataset
    const sample = SAMPLE_DATASETS[0];
    const { transactions: cleanedTx, report } = cleanAndTransformRawData(sample.data as string, 'csv');
    setTransactions(cleanedTx);
    setLastReport(report);

    setCurrentView('dashboard');
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    if (transactions.length === 0) {
      // Auto-load starter data if empty
      const sample = SAMPLE_DATASETS[0];
      const { transactions: cleanedTx, report } = cleanAndTransformRawData(sample.data as string, 'csv');
      setTransactions(cleanedTx);
      setLastReport(report);
    }
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const handleDataCleaned = (cleaned: Transaction[], report: CleaningReport) => {
    setTransactions(cleaned);
    setLastReport(report);
    setCurrentView('transactions');
  };

  const handleUpdateTransactionCategory = (id: string, newCat: Category) => {
    setTransactions(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          category: newCat,
          confidence: 'high',
          categorizedBy: 'manual'
        };
      }
      return t;
    }));
  };

  // Run Batch AI Categorization via Gemini 3.5 Flash API
  const handleBatchAiCategorize = async () => {
    if (transactions.length === 0) return;
    setAiProcessing(true);

    try {
      const res = await fetch('/api/categorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactions })
      });

      if (!res.ok) throw new Error("Gemini Categorization failed");
      const data = await res.json();

      if (Array.isArray(data.categorized) && data.categorized.length > 0) {
        const aiMap = new Map(data.categorized.map((item: any) => [item.id, item]));

        setTransactions(prev => prev.map(t => {
          const aiRes: any = aiMap.get(t.id);
          if (aiRes && aiRes.category) {
            return {
              ...t,
              category: aiRes.category as Category,
              confidence: (aiRes.confidence || 'high') as any,
              categorizedBy: 'ai',
              aiReasoning: aiRes.reasoning
            };
          }
          return t;
        }));
      }
    } catch (err) {
      console.error("AI Categorization Batch Error:", err);
    } finally {
      setAiProcessing(false);
    }
  };

  // Render View Page
  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={setCurrentView} onQuickDemoLogin={handleQuickDemoLogin} />;
      case 'env_setup':
        return <VibeEnvView />;
      case 'login':
      case 'signup':
        return (
          <AuthView
            mode={currentView}
            onSwitchMode={(m) => setCurrentView(m)}
            onLoginSuccess={handleLoginSuccess}
            onQuickDemoLogin={handleQuickDemoLogin}
          />
        );
      case 'dashboard':
        return (
          <DashboardView
            transactions={transactions}
            user={user}
            onNavigate={setCurrentView}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        );
      case 'upload':
        return <UploadView onDataCleaned={handleDataCleaned} lastReport={lastReport} />;
      case 'transactions':
        return (
          <TransactionsView
            transactions={transactions}
            onUpdateTransaction={handleUpdateTransactionCategory}
            onBatchAiCategorize={handleBatchAiCategorize}
            aiProcessing={aiProcessing}
            currencySymbol={user?.currencySymbol || '$'}
          />
        );
      case 'insights':
        return <AiInsightsView transactions={transactions} user={user} />;
      case 'profile':
        return <ProfileView user={user} onUpdateProfile={setUser} />;
      case 'testing':
        return <TestingSuiteView onNavigate={setCurrentView} />;
      default:
        return <HomeView onNavigate={setCurrentView} onQuickDemoLogin={handleQuickDemoLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        user={user}
        onLogout={handleLogout}
        geminiActive={geminiConnected}
      />
      <main className="flex-1 flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
}

