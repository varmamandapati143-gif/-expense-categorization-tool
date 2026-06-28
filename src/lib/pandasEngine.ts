import Papa from 'papaparse';
import { Category, CleaningReport, RawTransactionRow, Transaction } from '../types';

/**
 * Rule-based fallback categorization engine
 * Maps keywords to standard financial categories
 */
export function ruleBasedCategorize(desc: string, amount: number): { category: Category; confidence: 'high' | 'medium' | 'low'; type: 'income' | 'expense' } {
  const d = desc.toLowerCase().trim();
  const type = amount >= 0 ? 'income' : 'expense';

  if (type === 'income') {
    if (d.includes('payroll') || d.includes('salary') || d.includes('deposit') || d.includes('dividend') || d.includes('tranche') || d.includes('contract') || d.includes('invoice')) {
      return { category: 'Salary & Income', confidence: 'high', type: 'income' };
    }
    return { category: 'Freelance & Business', confidence: 'medium', type: 'income' };
  }

  // Expense rules
  if (d.includes('uber') || d.includes('lyft') || d.includes('chevron') || d.includes('shell') || d.includes('gas') || d.includes('transit') || d.includes('flight') || d.includes('train')) {
    return { category: 'Transport', confidence: 'high', type: 'expense' };
  }
  if (d.includes('starbucks') || d.includes('bistro') || d.includes('restaurant') || d.includes('doordash') || d.includes('whole foods') || d.includes('grocery') || d.includes('cafe') || d.includes('mcdonalds') || d.includes('dining') || d.includes('pizza')) {
    return { category: 'Food & Dining', confidence: 'high', type: 'expense' };
  }
  if (d.includes('rent') || d.includes('water') || d.includes('power') || d.includes('electric') || d.includes('utility') || d.includes('wework') || d.includes('internet') || d.includes('trash')) {
    return { category: 'Rent & Utilities', confidence: 'high', type: 'expense' };
  }
  if (d.includes('netflix') || d.includes('spotify') || d.includes('apple storage') || d.includes('notion') || d.includes('figma') || d.includes('adobe') || d.includes('subscription') || d.includes('hulu') || d.includes('github') || d.includes('slack')) {
    return { category: 'Subscriptions', confidence: 'high', type: 'expense' };
  }
  if (d.includes('amazon') || d.includes('target') || d.includes('walmart') || d.includes('bestbuy') || d.includes('shopping') || d.includes('logitech') || d.includes('monitor') || d.includes('mouse')) {
    return { category: 'Shopping', confidence: 'medium', type: 'expense' };
  }
  if (d.includes('gym') || d.includes('fitness') || d.includes('cinema') || d.includes('theater') || d.includes('concert') || d.includes('game')) {
    return { category: 'Entertainment', confidence: 'medium', type: 'expense' };
  }
  if (d.includes('aws') || d.includes('openai') || d.includes('cloud') || d.includes('hubspot') || d.includes('upwork') || d.includes('fee')) {
    return { category: 'Freelance & Business', confidence: 'high', type: 'expense' };
  }
  if (d.includes('doctor') || d.includes('pharmacy') || d.includes('dental') || d.includes('hospital') || d.includes('health')) {
    return { category: 'Healthcare', confidence: 'high', type: 'expense' };
  }
  if (d.includes('invest') || d.includes('vanguard') || d.includes('fidelity') || d.includes('stock') || d.includes('crypto')) {
    return { category: 'Investments', confidence: 'medium', type: 'expense' };
  }

  return { category: 'Uncategorized', confidence: 'low', type: 'expense' };
}

/**
 * Normalizes date strings into YYYY-MM-DD
 */
function normalizeDate(raw: any): string {
  if (!raw) return new Date().toISOString().split('T')[0];
  const str = String(raw).trim();
  // Handle YYYY/MM/DD or MM-DD-YYYY or YYYY-MM-DD
  const dateObj = new Date(str);
  if (!isNaN(dateObj.getTime())) {
    return dateObj.toISOString().split('T')[0];
  }
  return new Date().toISOString().split('T')[0];
}

/**
 * Pandas-style Data Cleaning Engine
 */
export function cleanAndTransformRawData(rawContent: string | object[], fileType: 'csv' | 'json'): { transactions: Transaction[]; report: CleaningReport } {
  const startTime = Date.now();
  let rawRows: RawTransactionRow[] = [];

  if (fileType === 'csv' && typeof rawContent === 'string') {
    const parsed = Papa.parse(rawContent.trim(), { header: true, skipEmptyLines: true });
    rawRows = parsed.data as RawTransactionRow[];
  } else if (fileType === 'json') {
    if (typeof rawContent === 'string') {
      try {
        rawRows = JSON.parse(rawContent);
      } catch (e) {
        rawRows = [];
      }
    } else if (Array.isArray(rawContent)) {
      rawRows = rawContent;
    }
  }

  const totalLoaded = rawRows.length;
  let dupRemoved = 0;
  let dateImputed = 0;
  let amtFixed = 0;

  const seenSignatures = new Set<string>();
  const cleanedList: Transaction[] = [];

  rawRows.forEach((row, idx) => {
    // 1. Detect keys flexibly
    const keys = Object.keys(row);
    const dateKey = keys.find(k => k.toLowerCase().includes('date')) || keys[0];
    const descKey = keys.find(k => k.toLowerCase().includes('desc') || k.toLowerCase().includes('title') || k.toLowerCase().includes('merchant')) || keys[1];
    const amtKey = keys.find(k => k.toLowerCase().includes('amount') || k.toLowerCase().includes('cost') || k.toLowerCase().includes('debit') || k.toLowerCase().includes('credit')) || keys[2];

    // Clean description
    let desc = row[descKey] ? String(row[descKey]).trim() : 'Unknown Transaction';
    desc = desc.replace(/\s+/g, ' '); // collapse multiple spaces

    // Clean date
    const rawDate = row[dateKey];
    if (!rawDate) dateImputed++;
    const normDate = normalizeDate(rawDate);

    // Clean amount
    let amtNum = 0;
    if (row[amtKey] !== undefined && row[amtKey] !== null) {
      const cleanStr = String(row[amtKey]).replace(/[^0-9.-]+/g, '');
      amtNum = parseFloat(cleanStr);
      if (isNaN(amtNum)) {
        amtNum = -10.00; // default imputed expense
        amtFixed++;
      }
    } else {
      amtNum = -15.00;
      amtFixed++;
    }

    // Deduplication check signature
    const signature = `${normDate}_${desc.toLowerCase()}_${amtNum}`;
    if (seenSignatures.has(signature)) {
      dupRemoved++;
      return; // Skip duplicate
    }
    seenSignatures.add(signature);

    // Categorize via rule fallback
    const ruleRes = ruleBasedCategorize(desc, amtNum);

    cleanedList.push({
      id: `tx_${Date.now()}_${idx}`,
      date: normDate,
      description: desc,
      amount: Math.abs(amtNum),
      type: amtNum >= 0 ? 'income' : 'expense',
      category: ruleRes.category,
      confidence: ruleRes.confidence,
      categorizedBy: 'rule',
      originalRaw: row
    });
  });

  // Sort by date descending
  cleanedList.sort((a, b) => b.date.localeCompare(a.date));

  const endTime = Date.now();

  const report: CleaningReport = {
    totalRowsLoaded: totalLoaded,
    duplicateRowsRemoved: dupRemoved,
    missingDatesImputed: dateImputed,
    missingAmountsFixed: amtFixed,
    cleanedRows: cleanedList.length,
    executionTimeMs: endTime - startTime
  };

  return { transactions: cleanedList, report };
}
