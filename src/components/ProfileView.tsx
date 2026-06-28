import React, { useState } from 'react';
import { UserProfile } from '../types';
import { 
  UserCircle2, 
  Settings, 
  DollarSign, 
  ShieldCheck, 
  CheckCircle2, 
  Save, 
  Cpu,
  TrendingUp,
  Wallet,
  Sparkles
} from 'lucide-react';

interface ProfileViewProps {
  user: UserProfile | null;
  onUpdateProfile: (p: UserProfile) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateProfile }) => {
  const [name, setName] = useState(user?.name || 'Alex Vibe');
  const [email, setEmail] = useState(user?.email || 'alex.vibe@demo.ai');
  const [currencyCode, setCurrencyCode] = useState<'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY'>(user?.currencyCode || 'USD');
  const [budget, setBudget] = useState(user?.monthlyBudget || 3500);
  const [savingsGoal, setSavingsGoal] = useState(user?.savingsGoal || 10000);
  const [riskTolerance, setRiskTolerance] = useState<'conservative' | 'moderate' | 'aggressive'>(user?.riskTolerance || 'moderate');
  const [autoCat, setAutoCat] = useState(user?.aiAutoCategorize ?? true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const symbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', INR: '₹', JPY: '¥' };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      email,
      currencyCode,
      currencySymbol: symbols[currencyCode] || '$',
      monthlyBudget: Number(budget) || 3500,
      savingsGoal: Number(savingsGoal) || 10000,
      riskTolerance,
      aiAutoCategorize: autoCat
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8 bg-slate-50 min-h-[calc(100vh-4rem)] font-sans text-slate-900">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Epic 4 Story 4 & Epic 6 Story 7</span>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-1">CFO Controller Preferences & Identity</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Configure automated wealth targets, AI risk thresholds, and base reporting currencies.
          </p>
        </div>
        <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">
          {name.charAt(0)}
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Profile configuration saved successfully. All dashboard metrics updated!</span>
        </div>
      )}

      {/* Settings Form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Personal Data */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 font-bold text-slate-800 text-base">
            <UserCircle2 className="w-5 h-5 text-indigo-600" />
            <span>Account Profile</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Ledger ID</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Base Currency</label>
            <select
              value={currencyCode}
              onChange={(e) => setCurrencyCode(e.target.value as any)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="USD">USD ($) United States Dollar</option>
              <option value="EUR">EUR (€) Eurozone Euro</option>
              <option value="GBP">GBP (£) British Pound</option>
              <option value="INR">INR (₹) Indian Rupee</option>
              <option value="JPY">JPY (¥) Japanese Yen</option>
            </select>
          </div>
        </div>

        {/* Middle & Right Column: Wealth Strategy & AI Engine */}
        <div className="md:col-span-2 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 font-bold text-slate-800 text-base">
              <Wallet className="w-5 h-5 text-indigo-600" />
              <span>Wealth & Budget Strategy</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Monthly Burn Target ({symbols[currencyCode]})</label>
                <input
                  type="number"
                  required
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">Triggers CFO advice if spending exceeds this</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Emergency Fund Goal ({symbols[currencyCode]})</label>
                <input
                  type="number"
                  required
                  value={savingsGoal}
                  onChange={(e) => setSavingsGoal(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-emerald-600 focus:outline-none focus:border-indigo-500"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">Target wealth allocation milestone</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Investment Risk Tolerance</label>
              <div className="grid grid-cols-3 gap-3">
                {(['conservative', 'moderate', 'aggressive'] as const).map((risk) => (
                  <button
                    key={risk}
                    type="button"
                    onClick={() => setRiskTolerance(risk)}
                    className={`py-3 px-3 rounded-xl border text-xs font-bold uppercase transition-all text-center ${
                      riskTolerance === risk
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {risk}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Automated Gemini Categorization Engine</h4>
                <p className="text-xs text-slate-400">Instantly classify uploaded CSV/JSON transactions in background</p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={autoCat} 
                onChange={(e) => setAutoCat(e.target.checked)} 
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Controller Configuration</span>
          </button>

        </div>

      </form>

    </div>
  );
};
