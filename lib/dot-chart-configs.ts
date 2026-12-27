import { chartConfigs } from "./chart-configs";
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
}

// Same metrics and formulas as cities, explained for a state agency
export const dotChartConfigs: Record<DotChartKey, DotChartText> = {
  netFinancialPosition: {
    title: chartConfigs.netFinancialPosition.title,
    description:
      "The difference between financial assets and total liabilities, including the toll road systems.",
    whatItMeans:
      "If this number is negative the department owes more than its financial assets cover and relies on future taxes, federal funds, and tolls to pay for past projects. Part of this total is deferred income from privately operated toll lanes, which is recognized as revenue over the life of those agreements rather than paid back.",
    whatToLookFor:
      "A rising trend means the department is improving its financial buffer. A falling trend means commitments are growing faster than the money set aside for them.",
    formula: chartConfigs.netFinancialPosition.formula,
  },
  financialAssetsToLiabilities: {
    title: chartConfigs.financialAssetsToLiabilities.title,
    description: chartConfigs.financialAssetsToLiabilities.description,
    whatItMeans:
      "This ratio shows whether the department has enough liquid financial resources to cover what it owes. Below 100% means it could not pay off its liabilities using only its financial assets.",
    whatToLookFor:
      "A rising trend means a stronger financial buffer. A falling trend means less ability to handle obligations without borrowing or delaying projects.",
    formula: chartConfigs.financialAssetsToLiabilities.formula,
  },
  assetsToLiabilities: {
    title: chartConfigs.assetsToLiabilities.title,
    description:
      "The value of all the department's assets (including highways and bridges) divided by its total liabilities.",
    whatItMeans:
      "Above 100% means the department owns more than it owes. Most of the assets are roads and right-of-way that can't be sold to pay debt, so a high value here does not mean there is cash available.",
    whatToLookFor:
      "An upward trend means assets are being added faster than debt. A downward trend means the opposite.",
    formula: chartConfigs.assetsToLiabilities.formula,
  },
  netDebtToRevenue: {
    title: chartConfigs.netDebtToRevenue.title,
    description: chartConfigs.netDebtToRevenue.description,
    whatItMeans: chartConfigs.netDebtToRevenue.whatItMeans,
    whatToLookFor:
      "If the ratio is rising, debt is growing faster than income. If it's falling, the department is gaining control of its obligations.",
    formula: chartConfigs.netDebtToRevenue.formula,
  },
  interestToRevenue: {
    title: chartConfigs.interestToRevenue.title,
    description: chartConfigs.interestToRevenue.description,
    whatItMeans:
      "This shows how much of the department's income goes to servicing debt rather than building and maintaining transportation. FY 2021 is missing because TxDOT has no report posted for that year.",
    whatToLookFor: chartConfigs.interestToRevenue.whatToLookFor,
    formula:
      "(Governmental funds interest + Toll road interest expense) / Total revenue",
  },
  netBookValueToCostOfTCA: {
    title: chartConfigs.netBookValueToCostOfTCA.title,
    description:
      "The current value of the department's physical assets compared to their original cost.",
    whatItMeans:
      "A low value means assets are aging. Land and unfinished construction don't depreciate, and together they are about a quarter of the total here, which keeps this value high.",
    whatToLookFor:
      "A declining trend means assets are wearing out faster than they are replaced. A stable or rising trend suggests reinvestment is keeping up.",
    formula: chartConfigs.netBookValueToCostOfTCA.formula,
  },
  externalTransfersToRevenue: {
    title: chartConfigs.externalTransfersToRevenue.title,
    description:
      "The percentage of revenue from capital and operating grants, mostly federal highway funding",
    whatItMeans:
      "This shows how dependent the department is on federal funding versus state taxes, fees, and tolls.",
    whatToLookFor:
      "A rising trend means more exposure to decisions made in Congress. A falling trend means more of the budget comes from Texas sources.",
    formula: chartConfigs.externalTransfersToRevenue.formula,
  },
  adcCoverage: {
    title: chartConfigs.adcCoverage.title,
    description:
      "The share of the Actuarially Determined Contribution (ADC) actually paid for the department's part of the state pension plan (ERS).",
    whatItMeans:
      "Each year an actuary calculates what must be contributed to cover benefits earned that year plus a payment against the existing shortfall. Below 100% means the pension is being underfunded. Contribution rates are set by state law, not by the department.",
    whatToLookFor:
      "At or above 100% every year means the full amount is being paid. A value persistently below 100% defers cost onto future budgets.",
    formula: chartConfigs.adcCoverage.formula,
  },
  pensionFundedRatio: {
    title: chartConfigs.pensionFundedRatio.title,
    description: chartConfigs.pensionFundedRatio.description,
    whatItMeans: chartConfigs.pensionFundedRatio.whatItMeans,
    whatToLookFor:
      "Rising toward 100% is healthy. The jump in FY 2022 came mostly from a change in the discount rate used to value future benefits, not from new money.",
    formula: chartConfigs.pensionFundedRatio.formula,
  },
};
