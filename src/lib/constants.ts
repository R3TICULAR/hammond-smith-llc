import type { NavItem, Service } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Client Portal", href: "/client-portal" },
];

export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  contact: "/contact",
  clientPortal: "/client-portal",
  privacyPolicy: "/privacy-policy",
} as const;

export const SERVICES: Service[] = [
  {
    id: "individual-tax",
    title: "Individual Tax Preparation",
    description:
      "Personalized federal and state tax return preparation for individuals and families, maximizing deductions and ensuring full compliance.",
    benefits: [
      "Maximize eligible deductions and credits",
      "Federal and state return filing",
      "Prior year and amended return support",
      "Year-round tax questions answered",
    ],
  },
  {
    id: "business-tax",
    title: "Business Tax Preparation",
    description:
      "Comprehensive tax preparation for small businesses, partnerships, and corporations, tailored to your entity type and industry.",
    benefits: [
      "S-Corp, C-Corp, and partnership returns",
      "Quarterly estimated tax guidance",
      "Industry-specific deduction strategies",
      "Multi-state filing support",
    ],
  },
  {
    id: "tax-planning",
    title: "Tax Planning",
    description:
      "Proactive year-round tax planning strategies to minimize your tax liability and keep more of your hard-earned income.",
    benefits: [
      "Year-round strategic tax advice",
      "Retirement contribution optimization",
      "Income timing and deferral strategies",
      "Life event tax impact analysis",
      "Estimated tax payment planning",
    ],
  },
  {
    id: "bookkeeping",
    title: "Bookkeeping",
    description:
      "Accurate, timely bookkeeping services that keep your financial records organized and ready for tax season or audits.",
    benefits: [
      "Monthly account reconciliation",
      "Expense categorization and tracking",
      "Financial statement preparation",
      "Cloud-based bookkeeping solutions",
    ],
  },
  {
    id: "payroll",
    title: "Payroll Services",
    description:
      "Reliable payroll processing and tax deposit management so you can focus on running your business, not paperwork.",
    benefits: [
      "Timely payroll processing",
      "Federal and state payroll tax filings",
      "W-2 and 1099 preparation",
      "Direct deposit setup and management",
    ],
  },
  {
    id: "accounting",
    title: "Accounting Services",
    description:
      "Full-service accounting support for small businesses, providing financial clarity and actionable insights for growth.",
    benefits: [
      "Monthly and quarterly financial reports",
      "Cash flow analysis and forecasting",
      "Budget preparation and monitoring",
      "Business entity selection guidance",
      "Year-end closing and adjustments",
    ],
  },
  {
    id: "irs-assistance",
    title: "IRS Assistance / Tax Resolution",
    description:
      "Expert representation and resolution services for IRS notices, audits, and outstanding tax liabilities.",
    benefits: [
      "IRS notice response and resolution",
      "Audit representation and support",
      "Payment plan negotiation",
      "Penalty abatement requests",
      "Back tax filing assistance",
    ],
  },
];
