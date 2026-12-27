import type { DotFinancialData } from "./dot-types";

export const BICYCLE_PEDESTRIAN = "Bicycle & pedestrian";

// Report category -> label shown on the page
const highwayTypes: Record<string, string> = {
  "Preventive Maintenance and Rehabilitation":
    "Preventive maintenance & rehabilitation",
  "Metropolitan and Urban Area Corridor Projects": "Urban corridors",
  "Non-Traditionally Funded Transportation Projects":
    "Non-traditionally funded projects",
  "Statewide Connectivity Corridor Projects":
    "Statewide connectivity corridors",
  "Congestion Mitigation and Air Quality Improvement":
    "Congestion & air quality",
  "Structures Replacement and Rehabilitation":
    "Bridge replacement & rehabilitation",
  "Metropolitan Mobility and Rehabilitation":
    "Metropolitan mobility & rehabilitation",
  "Safety Projects": "Safety projects",
  "Supplemental Transportation Projects": "Supplemental projects",
  "District Discretionary": "District discretionary",
  "Strategic Priority": "Strategic priority projects",
};
const otherModes: Record<string, string> = {
  "Public Transportation": "Public transit",
  "Transportation Alternatives": BICYCLE_PEDESTRIAN,
  Aviation: "Aviation",
  "Rail Related Projects": "Rail",
  "Maritime Program": "Gulf Intracoastal Waterway",
};
export const OTHER_MODES = Object.values(otherModes);

export interface ProjectSpending {
  fiscalYear: number;
  highways: Record<string, number>;
  otherModes: Record<string, number>;
  // Printed total, slightly more than the categories because some district amounts are blank in the reports
  total: number;
}

export function toProjectSpending(
  financialData: DotFinancialData[],
): ProjectSpending[] {
  return financialData.flatMap(({ fiscalYear, programSpending }) => {
    if (!programSpending) return [];
    const spending: ProjectSpending = {
      fiscalYear,
      highways: {},
      otherModes: {},
      total: programSpending.total,
    };
    for (const { name, value } of programSpending.categories) {
      if (highwayTypes[name]) spending.highways[highwayTypes[name]] = value;
      else if (otherModes[name]) spending.otherModes[otherModes[name]] = value;
      // Fail the build rather than silently drop spending when a report renames a category
      else throw new Error(`FY${fiscalYear}: unmapped category ${name}`);
    }
    return [spending];
  });
}

export const sumTypes = (types: Record<string, number>) =>
  Object.values(types).reduce((total, value) => total + value, 0);
