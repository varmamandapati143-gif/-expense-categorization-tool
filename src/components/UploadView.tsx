import React, { useState } from 'react';
import { CleaningReport, SampleDataset, Transaction } from '../types';
import { SAMPLE_DATASETS } from '../data/sampleDatasets';
import { 
  UploadCloud, 
  FileText, 
  FileJson, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  ArrowRight, 
  Database,
  Layers,
  Clock,
  Trash2,
  RefreshCw
} from 'lucide-react';

interface UploadViewProps {
  onDataCleaned: (cleaned: Transaction[], report: CleaningReport) => void;
  lastReport: CleaningReport | null;
}

export const UploadView: React.FC<UploadViewProps> = ({ onDataCleaned, lastReport }) => {
  const [selectedType, setSelectedType] = useState<'csv' | 'json'>('csv');
  const [rawText, setRawText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);

  const loadSample = (sample: SampleDataset) => {
    setSelectedType(sample.type);
    if (typeof sample.data === 'string') {
      setRawText(sample.data);
    } else {
      setRawText(JSON.stringify(sample.data, null, 2));
    }
    setErrorMsg(null);
  };

  const handleProcessData = async () => {
    if (!rawText.trim()) {
      setErrorMsg("Please paste or load data before sanitizing.");
      return;
    }
    setLoading(true);
    setErrorMsg(null);

    try {
      // Call backend API proxy
      const res = await fetch('/api/clean-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawContent: rawText, fileType: selectedType })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Data cleaning failed");
      }

      const data = await res.json();
      onDataCleaned(data.transactions, data.report);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to connect to cleaning backend");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setRawText(e.target.result as string);
        setSelectedType(file.name.endsWith('.json') ? 'json' : 'csv');
      }
    };
    reader.readAsText(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8 bg-slate-50 min-h-[calc(100vh-4rem)] font-sans text-slate-900">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Epic 3 Story 2 & Epic 4 Story 2</span>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight mt-1">Pandas Data Cleaning & Upload</h1>
          <p className="text-sm text-slate-500 mt-1">
            Sanitize messy bank exports, automatically strip currency symbols, fix unparsed dates, and eliminate duplicate entries.
          </p>
        </div>
      </div>

      {/* Sample Datasets Selector */}
      <div className="space-y-3">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          Or Load Pre-Packaged Messy Datasets (1-Click Test)
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_DATASETS.map((sample) => (
            <button
              key={sample.id}
              onClick={() => loadSample(sample)}
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40 text-left transition-all shadow-sm group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-sm text-slate-800 group-hover:text-indigo-700">{sample.name}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 uppercase">
                    {sample.type}
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{sample.description}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
                <span>{sample.recordCount} records</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Upload Box & Cleaning Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Upload / Paste Editor */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Format Switcher */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
              <button
                onClick={() => setSelectedType('csv')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedType === 'csv' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> Tabular CSV
              </button>
              <button
                onClick={() => setSelectedType('json')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedType === 'json' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <FileJson className="w-3.5 h-3.5" /> Structured JSON
              </button>
            </div>

            {rawText && (
              <button
                onClick={() => setRawText('')}
                className="text-xs font-medium text-rose-600 hover:text-rose-700 flex items-center gap-1 bg-white px-3 py-1.5 rounded-xl border border-slate-200"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Input
              </button>
            )}
          </div>

          {/* Drag and Drop Zone */}
          <div 
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
            className={`relative p-6 rounded-2xl border-2 border-dashed transition-all ${
              dragActive ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="text-center space-y-2">
              <UploadCloud className="w-10 h-10 text-indigo-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                Drag and drop your bank CSV/JSON file here, or{" "}
                <label className="text-indigo-600 hover:underline cursor-pointer">
                  browse filesystem
                  <input 
                    type="file" 
                    accept=".csv,.json,.txt" 
                    className="hidden" 
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                  />
                </label>
              </p>
              <p className="text-xs text-slate-400">Supports standard bank transaction exports & freelance invoices</p>
            </div>
          </div>

          {/* Text Area */}
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder={selectedType === 'csv' ? "Paste raw CSV content here (Date, Description, Amount)..." : "Paste JSON array here..."}
            rows={10}
            className="w-full p-4 rounded-2xl bg-white border border-slate-200 text-xs font-mono focus:outline-none focus:border-indigo-500 shadow-sm leading-relaxed text-slate-800 placeholder-slate-400"
          />

          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            onClick={handleProcessData}
            disabled={loading || !rawText.trim()}
            className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running Pandas Sanitization Engine...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Sanitize & Load into Ledger</span>
              </>
            )}
          </button>
        </div>

        {/* Cleaning Pipeline Report */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <Database className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-800 text-base">Pandas Cleaning Report</h3>
            </div>

            {lastReport ? (
              <div className="space-y-4 text-xs font-mono">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Pipeline Success ({lastReport.executionTimeMs}ms latency)</span>
                </div>

                <div className="space-y-2 divide-y divide-slate-100">
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-500">Rows Ingested:</span>
                    <span className="font-bold text-slate-900">{lastReport.totalRowsLoaded}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-500">Cleaned & Kept:</span>
                    <span className="font-bold text-emerald-600">{lastReport.cleanedRows}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-500">Duplicates Removed:</span>
                    <span className="font-bold text-amber-600">{lastReport.duplicateRowsRemoved}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-500">Missing Dates Fixed:</span>
                    <span className="font-bold text-cyan-600">{lastReport.missingDatesImputed}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-500">Currency Symbols Stripped:</span>
                    <span className="font-bold text-indigo-600">{lastReport.totalRowsLoaded}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400 font-mono space-y-2">
                <Clock className="w-8 h-8 text-slate-300 mx-auto" />
                <p>Awaiting data upload. Paste or load a sample dataset to see real-time sanitization metrics.</p>
              </div>
            )}
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 space-y-3">
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">How It Works</span>
            <h4 className="font-bold text-slate-800 text-sm">Automated Normalization Workflow</h4>
            <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>Flexibly detects non-standard header keys (e.g. <code>Merchant / Details</code> vs <code>Description</code>).</li>
              <li>Collapses messy whitespace and strips commas or leading <code>$</code> signs.</li>
              <li>Generates MD5-like signature hash to eliminate duplicate posted charges.</li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};
