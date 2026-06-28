import { SampleDataset } from '../types';

export const SAMPLE_DATASETS: SampleDataset[] = [
  {
    id: 'personal_2026',
    name: 'Personal Expense History (Q1 2026)',
    description: 'Messy bank export CSV with messy dates, mixed whitespace, and duplicate subscription charges.',
    recordCount: 15,
    type: 'csv',
    data: `Transaction Date, Description , Amount USD, Status
2026/01/03, UBER   *TRIP CITY CENTER , -24.50, Posted
01-05-2026, STARBUCKS STORE 1042 , -6.75, Posted
2026-01-05, STARBUCKS STORE 1042 , -6.75, Posted
2026/01/10, NETFLIX.COM SUBSCRIPTION, -15.99, Posted
2026-01-15, BI-WEEKLY PAYROLL DEPOSIT TECHCORP, +3450.00, Posted
2026-01-18, WHOLE FOODS MARKET GROCERY, -142.30, Posted
2026-01-20, CHEVRON GAS STATION #402, -45.10, Posted
2026/01/22, AMAZON.COM*MKTPLACE PRIME, -89.49, Posted
2026-01-28, CITY WATER & POWER UTILITY, -115.00, Posted
2026-02-01, MONTHLY APARTMENT RENT LEASE, -1850.00, Posted
2026-02-04, SPOTIFY PREMIUM FAMILY MUSIC, -16.99, Posted
2026-02-14, RESTAURANT LA BISTRO VALENTINES, -165.00, Posted
2026-02-15, BI-WEEKLY PAYROLL DEPOSIT TECHCORP, +3450.00, Posted
2026-02-20, PLANET FITNESS GYM MEMBERSHIP, -24.99, Posted
2026-02-25, APPLE STORAGE CLOUD 200GB, -2.99, Posted`
  },
  {
    id: 'startup_cashflow',
    name: 'Startup Runway & SaaS Spend',
    description: 'Corporate debit card transactions with AWS hosting, software tools, and investor wire funding.',
    recordCount: 12,
    type: 'csv',
    data: `Date,Merchant / Details,Debit_Credit
2026-01-02,ANGEL INVESTOR SEED WIRE TRANCHE 1,+50000.00
2026-01-04,AWS CLOUD COMPUTING SERVICES BILLING,-1420.50
2026-01-08,GITHUB ENTERPRISE ORG LICENSE,-210.00
2026-01-10,FIGMA DESIGN TEAM SUBSCRIPTION,-135.00
2026-01-12,GOOGLE WORKSPACE APPS GMAIL,-96.00
2026-01-15,WEWORK OFFICE SPACE COWORKING RENT,-3200.00
2026-01-18,OPENAI API CREDITS MONTHLY USE,-450.00
2026-01-22,SLACK TECHNOLOGIES TEAM COLLAB,-180.00
2026-01-25,STRIPE PAYMENT GATEWAY FEES,-84.20
2026-02-01,AWS CLOUD COMPUTING SERVICES BILLING,-1580.00
2026-02-05,CUSTOMER ENTERPRISE ANNUAL CONTRACT,+12500.00
2026-02-10,HUBSPOT CRM SALES PRO,-450.00`
  },
  {
    id: 'freelance_json',
    name: 'Freelancer Client Ledger',
    description: 'JSON array export from accounting software with invoices and equipment purchases.',
    recordCount: 8,
    type: 'json',
    data: [
      { date: '2026-01-05', title: 'Invoice #104 - Acme Corp UI Redesign', cost: 2800.0, category_hint: 'income' },
      { date: '2026-01-12', title: 'Logitech MX Master 3S Mouse Ergonomic', cost: -99.99, category_hint: 'expense' },
      { date: '2026-01-18', title: 'Adobe Creative Cloud Photography Plan', cost: -54.99, category_hint: 'expense' },
      { date: '2026-01-25', title: 'Invoice #105 - Beta Startup Landing Page', cost: 1500.0, category_hint: 'income' },
      { date: '2026-02-02', title: 'Upwork Service Commission Fees', cost: -150.0, category_hint: 'expense' },
      { date: '2026-02-10', title: 'Dell UltraSharp 27 inch 4K Monitor USB-C', cost: -589.0, category_hint: 'expense' },
      { date: '2026-02-18', title: 'Invoice #106 - Mobile App Wireframes Consultation', cost: 3200.0, category_hint: 'income' },
      { date: '2026-02-22', title: 'Notion Pro Annual Workspace Productivity', cost: -96.0, category_hint: 'expense' }
    ]
  }
];
