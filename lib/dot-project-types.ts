import type { DotFinancialData } from "./dot-types";

export interface ProjectSpending {
  fiscalYear: number;
  highways: number;
  publicTransit: number;
  bicyclePedestrian: number;
  aviation: number;
  rail: number;
  waterway: number;
  // Printed total, slightly more than the sum of the types because some district amounts are blank in the reports
  total: number;
}

export function toProjectSpending(
  financialData: DotFinancialData[],
): ProjectSpending[] {
  return financialData
    .filter((fd) => fd.programSpending)
    .map((fd) => {
      const p = fd.programSpending!;
      return {
        fiscalYear: fd.fiscalYear,
        highways:
          p.preventiveMaintenanceAndRehabilitation +
          p.metropolitanAndUrbanCorridors +
          p.nonTraditionallyFunded +
          p.statewideConnectivityCorridors +
          p.congestionMitigationAndAirQuality +
          p.structuresReplacementAndRehabilitation +
          p.metropolitanMobilityAndRehabilitation +
          p.safety +
          p.supplementalTransportation +
          p.districtDiscretionary +
          p.strategicPriority,
        publicTransit: p.publicTransportation,
        bicyclePedestrian: p.transportationAlternatives,
        aviation: p.aviation,
        rail: p.railRelated,
        waterway: p.maritime,
        total: p.total,
      };
    });
}
