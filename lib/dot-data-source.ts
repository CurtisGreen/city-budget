import { txdotAcfr } from "@/data/dot/txdot";
import { txdotInfo } from "@/data/dot/txdot-info";
import type { DotData, DotFinancialData, DotMetrics } from "./dot-types";
import {
  calculateACFRMetrics,
  type ExpenseChartData,
} from "./format-chart-data";

// Deliberately not part of getAllCities(), so DoTs stay off the home page, map, compare page and DFW totals
const dots: DotData[] = [{ info: txdotInfo, financialData: txdotAcfr }].map(
  (dot) => ({ ...dot, metrics: calculateDotMetrics(dot.financialData) }),
);

export function getAllDots(): DotData[] {
  return dots;
}

export function getDotData(dotId: string): DotData | undefined {
  return dots.find((dot) => dot.info.id === dotId);
}

function calculateDotMetrics(financialData: DotFinancialData[]): DotMetrics[] {
  return financialData.map((fd) => {
    const metrics = calculateACFRMetrics({
      ...fd,
      debtInterest: fd.debtInterest ?? 0,
    });
    return fd.debtInterest === undefined
      ? { ...metrics, interestToRevenue: undefined }
      : metrics;
  });
}

function toChart(
  rows: ({ fiscalYear: number } & Record<string, number>)[],
): ExpenseChartData {
  const categories = new Set(rows.flatMap((row) => Object.keys(row)));
  categories.delete("fiscalYear");
  return { data: rows, categories: [...categories] };
}

export function toDotTaxChart(data: DotFinancialData[]): ExpenseChartData {
  return toChart(
    data.map(({ fiscalYear, taxRevenue }) => ({
      fiscalYear,
      "Motor fuel": taxRevenue.motorFuels,
      "Oil & gas production":
        taxRevenue.crudeOilProduction + taxRevenue.naturalGasProduction,
      Sales: taxRevenue.salesAndUse,
      "Motor vehicle sales & rental": taxRevenue.motorVehicle,
    })),
  );
}

export function toDotRevenueChart(data: DotFinancialData[]): ExpenseChartData {
  return toChart(
    data.map(({ fiscalYear, revenueBySource: r }) => ({
      fiscalYear,
      "State taxes": r.stateTaxes,
      "Federal & other grants": r.grants,
      "Fees & charges": r.feesAndCharges,
      Tolls: r.tolls,
      // Appropriations were slightly negative in FY2019, which on their own would stretch the axis below $0
      "Appropriations, investments & other":
        r.appropriations + r.investmentAndOther,
    })),
  );
}

export function toDotExpenseChart(data: DotFinancialData[]): ExpenseChartData {
  return toChart(
    data.map(({ fiscalYear, fullAccrualExpenses }) => ({
      fiscalYear,
      Transportation: fullAccrualExpenses.governmental,
      "Toll roads": fullAccrualExpenses.businessType,
    })),
  );
}

export function toDotExpenditureChart(
  data: DotFinancialData[],
): ExpenseChartData {
  return toChart(
    data.map(({ fiscalYear, modifiedAccrualExpenditures: e }) => ({
      fiscalYear,
      "Capital outlay": e.capitalOutlay,
      Transportation: e.transportation,
      "Debt service":
        e.debtService.principal +
        e.debtService.interest +
        e.debtService.otherFinancingFees,
    })),
  );
}
