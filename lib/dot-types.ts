// Department of Transportation counterpart of lib/types.ts. Separate because a DoT's report differs
// from a city's: one "Transportation" function instead of departments, no property or hotel tax,
// toll roads as the business-type activity, and spending reported by project category.
import type { CityMetrics } from "./types";

export interface DotFinancialData {
  fiscalYear: number;
  pensionPlans: {
    name: string;
    totalPensionLiability: number;
    fiduciaryNetPosition: number;
    actuariallyDeterminedContribution?: number;
    actualContribution: number;
  }[];
  // State taxes deposited to the department (statistical section, printed in millions)
  taxRevenue: {
    motorFuels: number;
    crudeOilProduction: number;
    naturalGasProduction: number;
    salesAndUse: number;
    motorVehicle: number;
  };
  // Gov-wide Statement of Activities, full accrual: includes depreciation; excludes capital outlay & debt principal.
  // A DoT reports a single function, so the only split is governmental vs business-type (toll roads).
  fullAccrualExpenses: {
    governmental: number;
    businessType: number;
  };
  // Governmental funds statement, modified accrual: includes capital outlay & debt principal; excludes depreciation.
  modifiedAccrualExpenditures: {
    transportation: number;
    capitalOutlay: number;
    debtService: {
      principal: number;
      interest: number;
      otherFinancingFees: number;
    };
    total: number;
  };
  currentAndOtherAssets: number;
  capitalAssets: number;
  deferredOutflows: number;
  liabilities: number;
  deferredInflows: number;
  totalRevenue: number;
  operatingGrantsAndContributions: number;
  capitalGrantsAndContributions: number;
  // The Statement of Activities stopped printing interest after FY2015, so this is governmental funds interest + toll road interest expense
  debtInterest?: number;
  // Gross cost. Amortizable software and right-to-use assets are included, same as in capitalAssets
  governmentCapitalAssetsNotBeingDepreciated: number;
  governmentCapitalAssetsBeingDepreciated: number;
  businessCapitalAssetsNotBeingDepreciated: number;
  businessCapitalAssetsBeingDepreciated: number;
  // Statement of Activities program + general revenues, sums to totalRevenue. stateTaxes is accrual based,
  // so it differs from the cash receipts in taxRevenue
  revenueBySource: {
    grants: number;
    stateTaxes: number;
    feesAndCharges: number;
    tolls: number;
    appropriations: number;
    investmentAndOther: number;
  };
  // Not from the ACFR: Transportation Program Expenditures report, "Expenditures by Unified Transportation
  // Program Category", names verbatim. Contractor payments and grants, excludes indirect costs, and has no
  // line for ferry operations or debt service. total is the printed grand total
  programSpending?: {
    total: number;
    categories: { name: string; value: number }[];
  };
}

// No yearsOfFinancialCushion: its asset life benchmark is an average of cities
export type DotMetrics = Omit<
  CityMetrics,
  "interestToRevenue" | "yearsOfFinancialCushion"
> & {
  interestToRevenue?: number;
};

export interface DotInfo {
  id: string;
  name: string;
  shortName: string;
  reports: { fiscalYear: number; url: string }[];
  // Published every two years, each with two years of actual spending
  budgets: { fiscalYear: number; url: string }[];
  // Source of programSpending. tablePage is the first of three pages
  programExpenditures: {
    fiscalYear: number;
    url: string;
    tablePage: number;
  }[];
  notes?: string[];
}

export interface DotData {
  info: DotInfo;
  financialData: DotFinancialData[];
  metrics: DotMetrics[];
}
