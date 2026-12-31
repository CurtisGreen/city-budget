"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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

const SERIES = [
  { key: "highways", name: "Highways", color: "var(--chart-1)" },
  { key: "otherModes", name: "All other modes", color: "var(--chart-2)" },
];

export function DotHighwayVsOtherChart({
  spending,
}: {
  spending: ProjectSpending[];
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Highways vs All Other Modes</CardTitle>
      </CardHeader>
      <CardContent>
        <LineChart
          style={{
            width: "100%",
            maxHeight: "485px",
            aspectRatio: "16 / 9",
            minHeight: "300px",
          }}
          responsive
          data={spending.map((s) => ({
            fiscalYear: s.fiscalYear,
            highways: s.highways,
            otherModes:
              s.publicTransit +
              s.bicyclePedestrian +
              s.aviation +
              s.rail +
              s.waterway,
          }))}
          margin={{ top: 20, right: 20, left: 10, bottom: 5 }}
          className={`
            text-xs
            [&_.recharts-layer]:outline-hidden
            [&_.recharts-surface]:outline-hidden
          `}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="fiscalYear" />
          <YAxis
            width="auto"
            domain={[0, "auto"]}
            tickFormatter={(value) => chartFormatters.currency(value)}
          />
          <Tooltip
            content={
              <ChartTooltipContent
                formatter={(value) => chartFormatters.currency(value as number)}
              />
            }
          />
          <Legend />
          {SERIES.map(({ key, name, color }) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              name={name}
              stroke={color}
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </CardContent>
    </Card>
  );
}
