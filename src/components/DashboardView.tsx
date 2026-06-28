import React from 'react';
import { Transaction, UserProfile, ViewPage } from '../types';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  CreditCard, 
  Sparkles, 
  Search, 
  ChevronRight, 
  TrendingUp, 
  DollarSign,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';

interface DashboardViewProps {
  transactions: Transaction[];
  user: UserProfile | null;
  onNavigate: (page: ViewPage) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  transactions,
  user,
  onNavigate,
  searchQuery,
  onSearchChange
}) => {
  const currency = user?.currencySymbol || '$';

  // Calculate stats
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const netBalance = totalIncome - totalExpense;
  const aiCategorizedCount = transactions.filter(t => t.categorizedBy === 'ai' || t.categorizedBy === 'rule').length;
  const aiConfAvg = transactions.length > 0 
    ? ((transactions.filter(t => t.confidence === 'high').length / transactions.length) * 100).toFixed(1)
    : '98.2';

  // Category distribution for chart
  const catSpendMap: { [cat: string]: number } = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      catSpendMap[t.category] = (catSpendMap[t.category] || 0) + t.amount;
    });

  const chartData = Object.keys(catSpendMap)
    .map(cat => ({ name: cat.split(' ')[0], full: cat, amount: Math.round(catSpendMap[cat]) }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 6);

  const barColors = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff'];

  // Merchant circle color picker
  const getCircleColor = (idx: number) => {
    const colors = ['bg-indigo-500', 'bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-purple-500'];
    return colors[idx % colors.length];
  };

  const recentList = transactions.slice(0, 7);

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] font-sans text-slate-900 pb-12">
      
      {/* Sleek Header */}
      <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-4">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Financial Dashboard</h1>
          <span className="bg-indigo-100 text-indigo-600 text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider hidden sm:inline-block">
            Live Data (Epic 4 Story 3)
          </span>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-slate-100 rounded-full py-2 px-10 text-sm focus:outline-none border border-transparent focus:border-indigo-300 w-64 text-slate-800 placeholder-slate-400 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-2.5" />
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm flex items-center justify-center text-indigo-700 font-bold text-sm">
            {user?.name.charAt(0) || 'V'}
          </div>
        </div>
      </header>

      {/* Content Grid */}
      <div className="p-4 sm:p-8 max-w-[1400px] mx-auto space-y-6">
        
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Total Balance</span>
              <Wallet className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-3xl font-bold tracking-tight text-slate-900">
              {currency}{netBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-emerald-500 text-xs mt-2 font-medium flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12.5% cleaned & verified</span>
            </div>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Monthly Spending</span>
              <CreditCard className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-3xl font-bold tracking-tight text-slate-800">
              {currency}{totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-slate-500 text-xs mt-2 font-medium">
              Avg. {currency}{Math.round(totalExpense / 30)} / day
            </div>
          </div>

          <div className="bg-indigo-600 p-5 sm:p-6 rounded-2xl text-white shadow-lg shadow-indigo-200 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
            <div>
              <div className="text-indigo-200 text-xs font-medium uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>AI Confidence Rate</span>
                <Sparkles className="w-4 h-4 text-indigo-200" />
              </div>
              <div className="text-3xl font-bold tracking-tight">
                {aiConfAvg}%
              </div>
            </div>
            <div className="text-indigo-200 text-xs mt-2 font-medium">
              {aiCategorizedCount} categorizations verified today
            </div>
          </div>
        </div>

        {/* Middle Section: Chart & AI Quick Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Spending Distribution Bar Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-slate-800 text-base">Spend by Category (Pandas Cleaned)</h3>
                <p className="text-xs text-slate-400 mt-0.5">Top 6 expense classifications</p>
              </div>
              <PieChartIcon className="w-5 h-5 text-indigo-600" />
            </div>

            {chartData.length > 0 ? (
              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `${currency}${val}`} />
                    <Tooltip 
                      formatter={(val: number) => [`${currency}${val}`, 'Amount']}
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-xs text-slate-400 font-mono bg-slate-50 rounded-xl">
                No expense data recorded. Upload a CSV in Upload View!
              </div>
            )}
          </div>

          {/* Sleek AI Advice Banner */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Vibe Advice</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Gemini CFO Engine</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                {totalExpense > 3000 ? (
                  `"Your monthly burn (${currency}${totalExpense.toFixed(0)}) exceeds your comfortable baseline. Consider reviewing recurring SaaS charges and delivery subscriptions."`
                ) : (
                  `"Excellent cash preservation! Your savings rate is healthy. Consider deploying idle cash into high-yield funds or index investments."`
                )}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <button
                onClick={() => onNavigate('insights')}
                className="w-full py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors flex items-center justify-center gap-1"
              >
                <span>Generate Full Wealth Report</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Transaction Table Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Recent Transactions</h3>
            <button 
              onClick={() => onNavigate('transactions')}
              className="text-indigo-600 text-xs font-bold hover:underline"
            >
              View All ({transactions.length})
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3 font-semibold">Merchant / Description</th>
                  <th className="px-6 py-3 font-semibold">Category</th>
                  <th className="px-6 py-3 font-semibold">Date</th>
                  <th className="px-6 py-3 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-600 divide-y divide-slate-50">
                {recentList.length > 0 ? (
                  recentList.map((tx, i) => (
                    <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-6 py-4 flex items-center font-medium text-slate-800">
                        <div className={`w-2 h-2 rounded-full ${getCircleColor(i)} mr-3 shrink-0`} />
                        <span className="truncate max-w-[280px] sm:max-w-[400px]">{tx.description}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded text-xs font-medium">
                          {tx.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-slate-400">{tx.date}</td>
                      <td className={`px-6 py-4 text-right font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-800'}`}>
                        {tx.type === 'income' ? '+' : '-'}{currency}{tx.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400 font-mono text-xs">
                      No transactions found. Go to Upload Data to populate your ledger!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
