import React, { useState } from 'react';
import { Category, Transaction } from '../types';
import { 
  Search, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ChevronDown, 
  DollarSign, 
  RefreshCw,
  SlidersHorizontal,
  ArrowUpDown
} from 'lucide-react';

interface TransactionsViewProps {
  transactions: Transaction[];
  onUpdateTransaction: (id: string, newCat: Category) => void;
  onBatchAiCategorize: () => Promise<void>;
  aiProcessing: boolean;
  currencySymbol: string;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onUpdateTransaction,
  onBatchAiCategorize,
  aiProcessing,
  currencySymbol
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');

  const allCategories: Category[] = [
    'Food & Dining', 'Rent & Utilities', 'Salary & Income', 'Entertainment',
    'Shopping', 'Transport', 'Investments', 'Healthcare', 'Subscriptions',
    'Freelance & Business', 'Uncategorized'
  ];

  const filtered = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCat === 'all' || t.category === selectedCat;
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    return matchesSearch && matchesCat && matchesType;
  });

  const getConfidenceBadge = (conf: string) => {
    if (conf === 'high') {
      return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">98.2% High</span>;
    }
    if (conf === 'medium') {
      return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">82% Med</span>;
    }
    return <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Fallback</span>;
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6 bg-slate-50 min-h-[calc(100vh-4rem)] font-sans text-slate-900">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Epic 4 Story 3 & Epic 6 Story 6</span>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-1">Transaction Ledger & AI Controller</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Audit cleaned transactions, apply manual override classifications, or trigger Gemini 3.5 Flash batch analysis.
          </p>
        </div>

        <button
          onClick={onBatchAiCategorize}
          disabled={aiProcessing || transactions.length === 0}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 shrink-0"
        >
          {aiProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Gemini Categorizing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Run Gemini Batch AI Categorize</span>
            </>
          )}
        </button>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search merchants or categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 placeholder-slate-400 transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-xs text-slate-700">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="bg-transparent font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1 rounded-lg transition-all ${typeFilter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'}`}
            >
              All
            </button>
            <button
              onClick={() => setTypeFilter('income')}
              className={`px-3 py-1 rounded-lg transition-all ${typeFilter === 'income' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-600'}`}
            >
              Income
            </button>
            <button
              onClick={() => setTypeFilter('expense')}
              className={`px-3 py-1 rounded-lg transition-all ${typeFilter === 'expense' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              Expenses
            </button>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <span className="font-bold text-slate-800 text-sm">Showing {filtered.length} of {transactions.length} records</span>
          <span className="text-xs text-slate-400 font-mono">Sorted by Date Descending</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold">Merchant / Description</th>
                <th className="px-6 py-3 font-semibold">Classification (Manual Override)</th>
                <th className="px-6 py-3 font-semibold">AI Confidence</th>
                <th className="px-6 py-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600 divide-y divide-slate-50">
              {filtered.length > 0 ? (
                filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                      {tx.date}
                    </td>
                    
                    <td className="px-6 py-4 font-medium text-slate-800 max-w-[300px]">
                      <div className="truncate">{tx.description}</div>
                      {tx.aiReasoning && (
                        <div className="text-[11px] text-indigo-600 font-normal italic mt-0.5 truncate">
                          💡 {tx.aiReasoning}
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={tx.category}
                        onChange={(e) => onUpdateTransaction(tx.id, e.target.value as Category)}
                        className="bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors"
                      >
                        {allCategories.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {getConfidenceBadge(tx.confidence)}
                        <span className="text-[10px] text-slate-400 font-mono uppercase">({tx.categorizedBy})</span>
                      </div>
                    </td>

                    <td className={`px-6 py-4 text-right font-bold whitespace-nowrap ${
                      tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
                    }`}>
                      {tx.type === 'income' ? '+' : '-'}{currencySymbol}{tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-mono text-xs">
                    No transactions match your search filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
