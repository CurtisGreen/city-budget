"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartTooltipContent } from "@/components/ui/chart";
import { chartFormatters } from "@/lib/chart-utils";
import type { ProjectSpending } from "@/lib/dot-project-types";

// Light to dark, oldest to newest
const yearColor = (index: number, count: number) =>
  `color-mix(in oklab, var(--chart-1) ${Math.round(35 + (65 * (index + 1)) / count)}%, white)`;

const MODES = [
  { key: "publicTransit", label: "Public transit" },
  { key: "bicyclePedestrian", label: "Bike & ped" },
  { key: "aviation", label: "Aviation" },
  { key: "rail", label: "Rail" },
  { key: "waterway", label: "Waterway" },
] as const;

export function DotProjectModesChart({
  spending,
}: {
  spending: ProjectSpending[];
}) {
  const data = MODES.map(({ key, label }) => {
    const row: Record<string, number | string> = {
      mode: label,
    };
    for (const s of spending) {
      row[`FY${s.fiscalYear}`] = s[key];
    }
    return row;
  });

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Non-Highway Transportation</CardTitle>
        <CardDescription>
          Transit, bicycle and pedestrian, aviation, rail, and waterway spending
        </CardDescription>
      </CardHeader>
      <CardContent>
        <BarChart
          style={{
            width: "100%",
            maxHeight: "485px",
            aspectRatio: "16 / 9",
            minHeight: "300px",
          }}
          responsive
          data={data}
          margin={{ top: 20, right: 10, left: 10, bottom: 5 }}
          className={`
            text-xs
            [&_.recharts-layer]:outline-hidden
            [&_.recharts-surface]:outline-hidden
          `}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis
            dataKey="mode"
            interval={0}
            angle={-30}
            textAnchor="end"
            height={55}
          />
          <YAxis
            width="auto"
            tickFormatter={(value) => chartFormatters.currency(value)}
          />
          <Tooltip
            content={
              <ChartTooltipContent
                sortByValue={false}
                formatter={(value) => chartFormatters.currency(value as number)}
              />
            }
          />
          <Legend
            itemSorter="dataKey"
            formatter={(value) => (
              <span className="text-foreground">{value}</span>
            )}
          />
          {spending.map((s, index) => (
            <Bar
              key={s.fiscalYear}
              dataKey={`FY${s.fiscalYear}`}
              fill={yearColor(index, spending.length)}
            />
          ))}
        </BarChart>
      </CardContent>
    </Card>
  );
}
