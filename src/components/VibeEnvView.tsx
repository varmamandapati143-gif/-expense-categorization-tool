import React, { useState } from 'react';
import { 
  Terminal, 
  FolderTree, 
  FileCode, 
  Cpu, 
  Key, 
  CheckCircle2, 
  Copy, 
  Check,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';

export const VibeEnvView: React.FC = () => {
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(id);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const reqTxt = `# requirements.txt - Simulated Vibe Backend Environment
flask==3.0.2
pandas==2.2.0
numpy==1.26.4
google-genai==0.3.0
python-dotenv==1.0.1
gunicorn==21.2.0
papaparse-wrapper==1.0.0`;

  const envContent = `# .env - Environment Key Credentials
GEMINI_API_KEY="AIzaSy...[Connected via AI Studio Secrets Runtime]"
APP_URL="https://vibe-ledger-prod.cloudrun.app"
FLASK_ENV="production"
PORT=3000
PANDAS_CLEANING_STRICT_MODE="true"`;

  const folderStructure = `├── .env                 # API Secrets & Runtime Config
├── requirements.txt     # Python & Backend ML Dependencies
├── package.json         # Node Express + Vite SPA Engine
├── server.ts            # Full-stack API Proxy & Gemini Router
├── src/
│   ├── lib/
│   │   └── pandasEngine.ts # Pandas Data Normalization & Cleaning
│   ├── components/      # Sleek Interface UI Modules
│   └── types.ts         # Strictly Typed Financial Ledgers`;

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-8 bg-slate-50 min-h-[calc(100vh-5rem)] font-sans text-slate-900">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
            <Terminal className="w-4 h-4" />
            <span>Epic 1 & Epic 2 Architecture Setup</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Vibe Coding & Dataset Setup</h1>
          <p className="text-sm text-slate-500 mt-1">
            Simulated Python Virtual Environment, VS Code Workspace, Express API Server, and Dataset Credentials.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-700 text-xs font-mono">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Flask & Node VM Active (Port 3000)</span>
        </div>
      </div>

      {/* Story Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Package className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">Story 1: Python & VS Code Ready</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full Python 3.11 virtual environment simulation alongside Node.js & TypeScript ES2022 compiler configured.
          </p>
          <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" /> Configured & Validated
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">Story 2: GenAI Prompt Coding</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            ChatGPT & Gemini 3.5 Flash prompt-based development toolchains wired directly to server-side API routes.
          </p>
          <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" /> Gemini SDK v2.4 Active
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Key className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">Story 3: Secure .env Secrets</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            API keys safely isolated server-side. Zero client exposure of confidential Gemini or banking API tokens.
          </p>
          <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" /> Isolated Server Runtime
          </div>
        </div>
      </div>

      {/* Code Inspector Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Folder Tree */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <FolderTree className="w-4 h-4 text-indigo-600" />
              <span>AI Generated Folder Structure (Epic 1 Story 3)</span>
            </div>
            <button
              onClick={() => copyText(folderStructure, 'tree')}
              className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
              title="Copy Structure"
            >
              {copiedTab === 'tree' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="p-5 bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto flex-1 leading-relaxed">
            <pre>{folderStructure}</pre>
          </div>
        </div>

        {/* Requirements.txt */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <FileCode className="w-4 h-4 text-indigo-600" />
              <span>requirements.txt (Epic 2 Story 1 & 2)</span>
            </div>
            <button
              onClick={() => copyText(reqTxt, 'req')}
              className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
              title="Copy Requirements"
            >
              {copiedTab === 'req' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="p-5 bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto flex-1 leading-relaxed">
            <pre>{reqTxt}</pre>
          </div>
        </div>

        {/* .env Preview */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Cpu className="w-4 h-4 text-indigo-600" />
              <span>.env Configuration (Epic 2 Story 3)</span>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">
              Server-side Protected
            </span>
          </div>
          <div className="p-5 bg-slate-900 text-cyan-300 font-mono text-xs overflow-x-auto leading-relaxed">
            <pre>{envContent}</pre>
          </div>
        </div>

      </div>

    </div>
  );
};
