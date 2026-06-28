export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Food & Dining'
  | 'Rent & Utilities'
  | 'Salary & Income'
  | 'Entertainment'
  | 'Shopping'
  | 'Transport'
  | 'Investments'
  | 'Healthcare'
  | 'Subscriptions'
  | 'Freelance & Business'
  | 'Uncategorized';

export interface RawTransactionRow {
  [key: string]: any;
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
  confidence: 'high' | 'medium' | 'low';
  categorizedBy: 'rule' | 'ai' | 'manual';
  aiReasoning?: string;
  originalRaw?: RawTransactionRow;
}

export interface CleaningReport {
  totalRowsLoaded: number;
  duplicateRowsRemoved: number;
  missingDatesImputed: number;
  missingAmountsFixed: number;
  cleanedRows: number;
  executionTimeMs: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  currencySymbol: string;
  currencyCode: 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY';
  monthlyBudget: number;
  savingsGoal: number;
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  aiAutoCategorize: boolean;
}

export interface AiInsightItem {
  id: string;
  type: 'anomaly' | 'savings_tip' | 'forecast' | 'praise';
  title: string;
  description: string;
  impactAmount?: number;
  category?: Category;
  date: string;
}

export interface SampleDataset {
  id: string;
  name: string;
  description: string;
  recordCount: number;
  type: 'csv' | 'json';
  data: string | object[];
}

export type ViewPage = 'home' | 'login' | 'signup' | 'dashboard' | 'upload' | 'transactions' | 'insights' | 'profile' | 'env_setup' | 'testing';
