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
  // Statistical section, printed in millions
  taxRevenue: {
    motorFuels: number;
    crudeOilProduction: number;
    naturalGasProduction: number;
    salesAndUse: number;
    motorVehicle: number;
  };
  // Gov-wide Statement of Activities, full accrual: includes depreciation; excludes capital outlay & debt principal.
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
  // Governmental funds interest + toll road interest expense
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
  // Not from the ACFR, from Transportation Program Expenditures report
  programSpending?: {
    total: number;
    preventiveMaintenanceAndRehabilitation: number;
    metropolitanAndUrbanCorridors: number;
    nonTraditionallyFunded: number;
    statewideConnectivityCorridors: number;
    congestionMitigationAndAirQuality: number;
    structuresReplacementAndRehabilitation: number;
    metropolitanMobilityAndRehabilitation: number;
    safety: number;
    transportationAlternatives: number;
    supplementalTransportation: number;
    districtDiscretionary: number;
    strategicPriority: number;
    aviation: number;
    publicTransportation: number;
    railRelated: number;
    maritime: number;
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
