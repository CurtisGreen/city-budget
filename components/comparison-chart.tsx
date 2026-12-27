"use client";

import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  Tooltip,
  ReferenceLine,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartTooltipContent } from "@/components/ui/chart";
import type { ChartFormatType, CityMetrics } from "@/lib/types";
import { chartFormatters } from "@/lib/chart-utils";
import { chartConfigs } from "@/lib/chart-configs";
import { useId } from "react";

// The parts of CityData the chart reads, so other entities (DotData) fit too
interface ChartEntity {
  info: { id: string; name: string };
  financialData: { fiscalYear: number }[];
  metrics: Partial<CityMetrics>[];
}

interface ComparisonChartProps {
  cities: ChartEntity[];
  averageMetrics?: CityMetrics[];
  metricKey: keyof CityMetrics;
  title: string;
  description: string;
  formatType?: ChartFormatType;
  showAverage?: boolean;
  maximumFractionDigits?: number;
}

const CITY_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function ComparisonChart({
  cities,
  averageMetrics = [],
  metricKey,
  title,
  description,
  formatType = "percent",
  maximumFractionDigits = 1,
}: ComparisonChartProps) {
  const formatter = chartFormatters[formatType];
  const chartConfig = chartConfigs[metricKey];

  // Get all unique years
  const years = new Set<number>();
  cities.forEach((city) => {
    city.financialData.forEach((data) => years.add(data.fiscalYear));
  });
  const sortedYears = Array.from(years).sort();

  // Prepare chart data
  const chartData = sortedYears.map((year) => {
    const dataPoint: any = { year };

    // Add all of the cities
    cities.forEach((city) => {
      const yearIndex = city.financialData.findIndex(
        (d) => d.fiscalYear === year,
      );
      if (yearIndex !== -1) {
        dataPoint[city.info.id] = city.metrics[yearIndex][metricKey] as number;
      }
    });

    // Add average
    const avgIndex = averageMetrics.findIndex((avg) => avg.fiscalYear === year);
    if (avgIndex !== -1) {
      dataPoint.average = averageMetrics[avgIndex][metricKey] as number;
    }

    return dataPoint;
  });

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex">
        <div
          className={`
            w-full 
            aspect-video 
            text-xs
            min-h-[250px]
            [&_.recharts-layer]:outline-hidden
            [&_.recharts-sector[stroke='#fff']]:stroke-transparent
            [&_.recharts-surface]:outline-hidden
            ml-[-10px]
          `}
        >
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            responsive
            className="h-full"
          >
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="year" className="text-xs" />
            <ReferenceLine y={0} strokeWidth={1.5} strokeOpacity={0.65} />
            <YAxis
              tickFormatter={(value) => formatter(value, maximumFractionDigits)}
              className="text-xs"
              domain={chartConfig.range}
            />
            <Tooltip
              content={
                <ChartTooltipContent
                  formatter={(value) =>
                    formatter(value as number, maximumFractionDigits)
                  }
                />
              }
            />
            <Legend />

            {cities.map((city, index) => (
              <Line
                key={city.info.id}
                type="monotone"
                dataKey={city.info.id}
                stroke={CITY_COLORS[index % CITY_COLORS.length]}
                strokeWidth={2}
                name={city.info.name}
                dot={{ r: 4 }}
              />
            ))}

            {averageMetrics.length > 0 && (
              <Line
                type="monotone"
                dataKey="average"
                stroke="black"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="DFW"
                dot={{ r: 3 }}
              />
            )}
          </LineChart>
        </div>
        <div className="mb-10">
          {chartConfig.positiveDirection == "up" ? (
            <div className="h-full w-[15px] bg-gradient-to-b from-blue-300 to-orange-300 rounded-sm" />
          ) : (
            <div className="h-full w-[15px] bg-gradient-to-b from-orange-300 to-blue-300 rounded-sm" />
          )}
        </div>
        <div className="mb-10 hidden md:block">
          <div className="h-full py-2 px-1 flex flex-col justify-between text-center text-[11px]">
            <div>{chartConfig.upwardDescription}</div>
            <div>{chartConfig.downwardDescription}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
