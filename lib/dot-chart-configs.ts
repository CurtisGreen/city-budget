import type { DotMetrics } from "./dot-types";

type DotChartKey =
  | Exclude<keyof DotMetrics, "fiscalYear">
  | "adcCoverage"
  | "pensionFundedRatio";

interface DotChartText {
  title: string;
  description: string;
  whatItMeans: string;
  whatToLookFor: string;
  formula: string;
  range?: [number, number];
}

// Same metrics and formulas as cities, explained for a state agency
export const dotChartConfigs: Record<DotChartKey, DotChartText> = {
  netFinancialPosition: {
    title: "Net Financial Position",
    description:
      "The difference between financial assets and total liabilities, including the toll road systems.",
    whatItMeans:
      "A positive net financial position says the department has more financial assets than obligations and is in a better position to weather downturns, invest in infrastructure, or respond to emergencies without borrowing or service cuts. If this number is negative the department has spent more than it has saved and is relying on future taxes, federal funds, and tolls to pay past bills. ~$9B of the negative value is deferred inflows from toll lanes.",
    whatToLookFor:
      "A rising trend means the department is improving its financial buffer. A falling trend means commitments are growing faster than the money set aside for them.",
    formula: "Current & other assets - (Liabilities + Deferred inflows)",
  },
  financialAssetsToLiabilities: {
    title: "Financial Assets to Liabilities",
    description: "The ratio of liquid assets to total liabilities",
    whatItMeans:
      "This ratio shows whether the department has enough liquid financial resources to cover what it owes. A ratio below 100% means it would not be able to pay off its liabilities using only its financial assets.",
    whatToLookFor:
      "A rising trend means a stronger financial buffer. A falling trend means less ability to handle obligations without borrowing or delaying projects.",
    formula: "Current & other assets / (Liabilities + Deferred inflows)",
  },
  assetsToLiabilities: {
    title: "Assets to Liabilities",
    description:
      "The value of all the department's assets (including highways and bridges) divided by its total liabilities.",
    whatItMeans:
      "A ratio above 100% means the department owns more than it owes (solvent). Below 100% means it owes more than it owns (insolvent). Most of the assets are roads and right-of-way that can't be sold to pay debt, so a high value here does not mean there is cash available.",
    whatToLookFor:
      "An upward trend means assets are being added faster than debt. A downward trend means the opposite.",
    formula:
      "(Current & other assets + Capital assets + Deferred outflows) / (Liabilities + Deferred inflows)",
  },
  netDebtToRevenue: {
    title: "Net Debt to Total Revenues",
    description:
      "Total liabilities minus financial assets divided by annual revenues",
    whatItMeans:
      "This shows how many years of income it would take to pay off all debts if every dollar went to debt repayment.",
    whatToLookFor:
      "If the ratio is rising, debt is growing faster than income. If it's falling, the department is gaining control of its obligations.",
    formula: "-1 * Net financial position / Total revenue",
  },
  interestToRevenue: {
    title: "Interest to Total Revenues",
    description: "The percentage of revenues spent on debt interest",
    whatItMeans:
      "This shows how much of the department's income goes to servicing debt rather than building and maintaining transportation. FY 2021 is missing because TxDOT has no report posted for that year.",
    whatToLookFor:
      "An increasing trend limits future choices and can crowd out basic services. A decreasing trend improves flexibility and budget health.",
    formula:
      "(Governmental funds interest + Toll road interest expense) / Total revenue",
  },
  netBookValueToCostOfTCA: {
    title: "Asset Life",
    description:
      "The current value of the department's physical assets compared to their original cost.",
    whatItMeans:
      "This indicates how well the department is maintaining its infrastructure. A low value means assets are aging and wearing out. Land and unfinished construction don't depreciate, and together they are about a quarter of the total here, which keeps this value high.",
    whatToLookFor:
      "A declining trend means assets are wearing out faster than they are replaced. A stable or rising trend suggests reinvestment is keeping up.",
    formula:
      "Capital assets / (Government & Business capital assets being depreciated + Not being depreciated)",
    range: [0.6, 1],
  },
  externalTransfersToRevenue: {
    title: "External Transfers to Total Revenue",
    description:
      "The percentage of revenue from capital and operating grants, mostly federal highway funding",
    whatItMeans:
      "This shows how dependent the department is on federal funding versus state taxes, fees, and tolls.",
    whatToLookFor:
      "A rising trend means more exposure to decisions made in Congress. A falling trend means more of the budget comes from Texas sources.",
    formula:
      "(Operating grants and contributions + Capital grants and contributions) / Total revenue",
  },
  adcCoverage: {
    title: "Pension Contribution Coverage",
    description:
      "The share of the Actuarially Determined Contribution (ADC) actually paid for the department's part of the state pension plan (ERS).",
    whatItMeans:
      "Each year an actuary calculates what must be contributed to cover benefits earned that year plus a payment against the existing shortfall. Below 100% means the department is underfunding its pension. Contribution rates are set by state law, not by the department.",
    whatToLookFor:
      "At or above 100% every year means the full amount is being paid. A value persistently below 100% defers cost onto future budgets.",
    formula: "Contributions in relation to the ADC / ADC",
  },
  pensionFundedRatio: {
    title: "Pension Funded Ratio",
    description: "The ratio of pension assets vs liabilities",
    whatItMeans:
      "This is how much of the retirement benefits already earned by employees is actually backed by money in the plan. 100% means fully funded. The remainder is an obligation that current or future taxpayers must cover.",
    whatToLookFor:
      "Rising toward 100% is healthy. Changes in investment returns, discount rate, or benefit terms can also affect this, so you need to look at the broader trend over time.",
    formula: "Plan fiduciary net position / Total pension liability",
  },
};
