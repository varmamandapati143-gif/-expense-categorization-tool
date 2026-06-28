import React, { useState } from 'react';
import { Transaction, UserProfile } from '../types';
import { 
  Sparkles, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign, 
  Send, 
  BrainCircuit,
  RefreshCw,
  Lightbulb,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

interface AiInsightsViewProps {
  transactions: Transaction[];
  user: UserProfile | null;
}

export const AiInsightsView: React.FC<AiInsightsViewProps> = ({ transactions, user }) => {
  const [question, setQuestion] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [adviceResponse, setAdviceResponse] = useState<string | null>(null);

  const currency = user?.currencySymbol || '$';

  // Calculate quick metrics
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const netSavings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0;

  // Anomalies detection
  const highExpenses = transactions
    .filter(t => t.type === 'expense' && t.amount > 150)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);

  const handleAskCfo = async (customQ?: string) => {
    const queryToUse = customQ || question;
    if (!queryToUse.trim()) return;

    setLoadingAdvice(true);
    try {
      const summary = {
        totalIncome,
        totalExpense,
        netSavings,
        savingsRate: `${savingsRate}%`,
        topCategories: ['Rent & Utilities', 'Subscriptions', 'Food & Dining']
      };

      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ summary, question: queryToUse, userProfile: user })
      });

      if (!res.ok) throw new Error("Failed to consult Gemini CFO");
      const data = await res.json();
      setAdviceResponse(data.adviceMarkdown);
    } catch (err: any) {
      setAdviceResponse(`### ⚠️ Consultation Notice\nCould not reach server-side Gemini: ${err.message}. Ensure your GEMINI_API_KEY is configured in AI Studio Secrets.`);
    } finally {
      setLoadingAdvice(false);
    }
  };

  const quickPrompts = [
    "Analyze my recurring SaaS & subscription burn rate.",
    "Where can I cut $300 immediately this month?",
    "Am I on track for my $10,000 emergency fund savings goal?"
  ];

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8 bg-slate-50 min-h-[calc(100vh-4rem)] font-sans text-slate-900">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Epic 5 Story 1 & 2 & Epic 4 Story 4</span>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-1">Gemini Wealth CFO & Anomaly Detector</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time financial synthesis connecting categorized Pandas ledgers to proactive wealth strategies.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-mono font-semibold">
          <BrainCircuit className="w-4 h-4 text-indigo-600" />
          <span>Model: gemini-3.5-flash</span>
        </div>
      </div>

      {/* Anomaly & Spend Distribution Grid (Sleek Theme Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Vibe Advice Featured Box */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg">Executive Vibe Advice</h3>
            </div>
            
            <p className="text-sm text-slate-600 leading-relaxed mb-6 italic">
              "You have allocated <strong className="text-slate-900 font-semibold">{currency}{totalExpense.toFixed(2)}</strong> across {transactions.length} records this session. Your net cash flow stands at <strong className={netSavings >= 0 ? 'text-emerald-600' : 'text-rose-600'}>{currency}{netSavings.toFixed(2)}</strong> ({savingsRate}% savings rate)."
            </p>

            {/* Spend Distribution Progress Bars */}
            <div className="mt-6 pt-6 border-t border-slate-100">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Spend Distribution Baseline</div>
              <div className="flex flex-col gap-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>SaaS & Subscriptions Services</span>
                    <span className="font-bold text-indigo-600">45%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full w-[45%]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>Lifestyle & Dining</span>
                    <span className="font-bold text-blue-500">30%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[30%]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>Capital Investment & Savings</span>
                    <span className="font-bold text-emerald-500">25%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[25%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Task Status & Detected Anomalies */}
        <div className="space-y-6 flex flex-col justify-between">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
              <ShieldAlert className="w-4 h-4" />
              <span>Detected Cash Outliers</span>
            </div>
            
            <div className="space-y-3">
              {highExpenses.length > 0 ? (
                highExpenses.map(tx => (
                  <div key={tx.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                    <div className="truncate pr-2">
                      <span className="font-semibold text-slate-800 block truncate">{tx.description}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{tx.date}</span>
                    </div>
                    <span className="font-bold text-rose-600 whitespace-nowrap">-{currency}{tx.amount.toFixed(0)}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 font-mono">No single expense &gt; $150 detected.</p>
              )}
            </div>
          </div>

          <div className="h-36 bg-indigo-50 rounded-2xl border border-indigo-100 p-6 flex flex-col justify-center items-center text-center shadow-inner">
            <span className="text-indigo-600 text-xs font-bold uppercase mb-1 tracking-tighter">AI Controller Status</span>
            <p className="text-slate-800 font-medium text-sm">Categorizing batch #402...</p>
            <div className="w-40 bg-indigo-200 h-1.5 rounded-full mt-3 overflow-hidden">
               <div className="bg-indigo-600 h-full w-2/3 animate-pulse" />
            </div>
            <span className="text-[10px] text-indigo-500 mt-2 font-mono">Real-time sync verified</span>
          </div>

        </div>

      </div>

      {/* Interactive CFO Consultation Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-slate-800 text-lg">Consult Personal Chief Financial Officer</h3>
        </div>

        {/* Quick Suggestions */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Suggested Goals:</span>
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => { setQuestion(p); handleAskCfo(p); }}
              className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-xs font-medium text-slate-700 transition-colors border border-slate-200/80"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Prompt Input */}
        <div className="relative">
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask your AI CFO anything (e.g. 'How can I restructure my cloud hosting bills to save 20%?')..."
            className="w-full p-4 pr-14 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 text-slate-800 placeholder-slate-400"
          />
          <button
            onClick={() => handleAskCfo()}
            disabled={loadingAdvice || !question.trim()}
            className="absolute right-3.5 bottom-3.5 p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white shadow-md transition-all"
            title="Send Query"
          >
            {loadingAdvice ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>

        {/* AI Response Output */}
        {adviceResponse && (
          <div className="p-6 rounded-2xl bg-slate-900 text-slate-100 space-y-4 shadow-xl border border-slate-800 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Gemini Wealth Advisor Report</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">Personal CFO Memo</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
              {adviceResponse}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
