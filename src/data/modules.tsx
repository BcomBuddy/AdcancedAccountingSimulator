import { Users, UserPlus, UserMinus, XCircle, AlertTriangle, Share, FileText, Building2, TrendingUp, DollarSign } from 'lucide-react';

export const modules = [
  {
    id: 'partnership-capital',
    title: 'Partnership Capital Accounts',
    unit: 'Unit I - Partnership Accounts I',
    icon: <Users />,
    topics: ['Fixed Capital Method', 'Fluctuating Capital Method', 'Partner Drawings', 'Interest Calculations']
  },
  {
    id: 'partnership-admission',
    title: 'Admission of Partner',
    unit: 'Unit I - Partnership Accounts I',
    icon: <UserPlus />,
    topics: ['Goodwill Treatment', 'Capital Adjustment', 'Profit Sharing Ratio', 'Revaluation of Assets']
  },
  {
    id: 'partnership-retirement',
    title: 'Retirement & Death of Partner',
    unit: 'Unit I - Partnership Accounts I',
    icon: <UserMinus />,
    topics: ['Settlement of Dues', 'Goodwill Adjustment', 'Capital Reconstruction', 'Joint Life Policy']
  },
  {
    id: 'partnership-dissolution',
    title: 'Dissolution of Partnership',
    unit: 'Unit II - Partnership Accounts II',
    icon: <XCircle />,
    topics: ['Realization Account', 'Settlement of Liabilities', 'Distribution of Assets', 'Closure Entries']
  },
  {
    id: 'partnership-insolvency',
    title: 'Insolvency of Partner',
    unit: 'Unit II - Partnership Accounts II',
    icon: <AlertTriangle />,
    topics: ['Garner vs Murray Rule', 'Deficiency Settlement', 'Capital Contribution', 'Loss Distribution']
  },
  {
    id: 'shares-issue',
    title: 'Issue of Shares & Debentures',
    unit: 'Unit III - Corporate Finance',
    icon: <Share />,
    topics: ['Par, Premium & Discount', 'Pro-rata Allotment', 'Forfeiture & Reissue', 'Bonus Shares']
  },
  {
    id: 'debenture-mgmt',
    title: 'Debenture Management',
    unit: 'Unit III - Corporate Finance',
    icon: <FileText />,
    topics: ['Issue of Debentures', 'Redemption Methods', 'Sinking Fund', 'Underwriting']
  },
  {
    id: 'company-accounts',
    title: 'Company Final Accounts',
    unit: 'Unit IV - Company Accounts',
    icon: <Building2 />,
    topics: ['Balance Sheet Format', 'P&L Statement', 'Profit Prior to Incorporation', 'Companies Act 2013']
  },
  {
    id: 'goodwill-valuation',
    title: 'Goodwill Valuation',
    unit: 'Unit V - Valuation',
    icon: <TrendingUp />,
    topics: ['Average Profits Method', 'Super Profits Method', 'Capitalization Method', 'Annuity Method']
  },
  {
    id: 'shares-valuation',
    title: 'Shares Valuation',
    unit: 'Unit V - Valuation',
    icon: <DollarSign />,
    topics: ['Net Assets Method', 'Yield Method', 'Fair Value Method', 'Market Price Method']
  }
];