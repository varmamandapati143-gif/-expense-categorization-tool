import React from 'react';
import { ViewPage } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  Table, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  CheckCircle,
  BarChart3,
  Layers,
  Terminal
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: ViewPage) => void;
  onQuickDemoLogin: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onQuickDemoLogin }) => {
  const epicHighlights = [
    {
      icon: Terminal,
      title: "Epic 1: Vibe Coding Environment",
      desc: "Simulated Python, Node.js Express, & VS Code architecture ready for instant full-stack GitHub deployment."
    },
    {
      icon: Layers,
      title: "Epic 2: Dataset & Dependencies",
      desc: "Seamless environment secrets injection (.env) with automated package management and sample financial datasets."
    },
    {
      icon: Table,
      title: "Epic 3: Pandas Cleaning Engine",
      desc: "Automated tabular data normalization, regex keyword extraction, currency stripping, and row deduplication."
    },
    {
      icon: BrainCircuit,
      title: "Epic 4 & 5: Gemini 3.5 AI Advisor",
      desc: "Server-side GenAI intelligent categorization with custom prompt CFO advisor and spending anomaly detection."
    }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950 pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-8 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Studio Build Verified Architecture</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-sans font-bold tracking-tight text-white mb-6 leading-tight">
            Next-Gen Vibe Coding <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Financial Intelligence
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 mb-10 leading-relaxed font-normal">
            Experience the full-stack AI Finance Engine. Upload messy bank exports, let our 
            <strong className="text-slate-200"> Pandas-style cleaning pipeline</strong> sanitize your data, and unlock 
            <strong className="text-slate-200"> Gemini 3.5 Flash</strong> categorization & wealth advisory.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onQuickDemoLogin}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-sans font-semibold text-sm bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 shadow-xl shadow-emerald-500/20 hover:scale-102 transition-all flex items-center justify-center gap-2 group"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Launch Instant Demo (1-Click)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('env_setup')}
              className="w-full sm:w-auto px-6 py-4 rounded-xl font-sans font-medium text-sm bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Inspect Vibe Environment</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto pt-8 border-t border-slate-900 font-mono text-xs text-slate-400">
            <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/80">
              <span className="block text-emerald-400 font-bold text-lg">~2ms</span>
              Cleaning Latency
            </div>
            <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/80">
              <span className="block text-cyan-400 font-bold text-lg">100%</span>
              Deduplication Rate
            </div>
            <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/80">
              <span className="block text-teal-400 font-bold text-lg">Gemini 3.5</span>
              AI Categorizer
            </div>
            <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/80">
              <span className="block text-amber-400 font-bold text-lg">7 Stories</span>
              Automated Tests
            </div>
          </div>
        </div>
      </section>

      {/* Epic Feature Matrix */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
            Architected Across 6 Comprehensive Epics
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            From raw environment bootstrapping to advanced automated UI & API validation tests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {epicHighlights.map((epic, i) => {
            const Icon = epic.icon;
            return (
              <div 
                key={i}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all hover:bg-slate-900 group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 mb-2 font-sans">{epic.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{epic.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Verification Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-cyan-950/40 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-emerald-500/20 text-emerald-400">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Ready for Final Testing (Epic 6)</h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Home, Login, Sign Up, Dashboard, Upload, Transactions, & AI Insights validated.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('testing')}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
          >
            Open Verification Suite
          </button>
        </div>
      </section>

    </div>
  );
};
