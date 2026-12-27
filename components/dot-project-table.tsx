import { Fragment } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { chartFormatters } from "@/lib/chart-utils";
import type { DotInfo } from "@/lib/dot-types";
import {
  BICYCLE_PEDESTRIAN,
  sumTypes,
  type ProjectSpending,
} from "@/lib/dot-project-types";

const currency = (value?: number) =>
  value === undefined ? "-" : chartFormatters.currency(value);

const share = (value: number, total: number) => {
  const percent = (value / total) * 100;
  return percent < 0.1 ? "<0.1%" : `${percent.toFixed(1)}%`;
};

export function DotProjectTable({
  spending,
  programExpenditures,
}: {
  spending: ProjectSpending[];
  programExpenditures: DotInfo["programExpenditures"];
}) {
  const rows = spending.map((s) => ({
    fiscalYear: s.fiscalYear,
    total: s.total,
    types: { Highways: sumTypes(s.highways), ...s.otherModes } as Record<
      string,
      number
    >,
  }));
  const latest = rows[rows.length - 1];
  const types = Object.keys(latest.types).sort(
    (a, b) => latest.types[b] - latest.types[a],
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Spending by Project Type</CardTitle>
        <CardDescription>
          From Program Expenditures reports since TxDOT doesn't give sufficient
          spending breakdown details in their ACFRs
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead></TableHead>
              {rows.map((s) => (
                <TableHead key={s.fiscalYear} className="text-right">
                  FY{s.fiscalYear}
                </TableHead>
              ))}
              <TableHead className="text-right">
                FY{latest.fiscalYear} share
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {types.map((type) => (
              <TableRow key={type}>
                <TableCell className="whitespace-normal">
                  {type}
                  {type === BICYCLE_PEDESTRIAN && "*"}
                </TableCell>
                {rows.map((s) => (
                  <TableCell key={s.fiscalYear} className="text-right">
                    {currency(s.types[type])}
                  </TableCell>
                ))}
                <TableCell className="text-right">
                  {share(latest.types[type], latest.total)}
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="font-medium">
              <TableCell>Total</TableCell>
              {rows.map((s) => (
                <TableCell key={s.fiscalYear} className="text-right">
                  {currency(s.total)}
                </TableCell>
              ))}
              <TableCell className="text-right">100%</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <p className="text-xs text-muted-foreground mt-2">
          * The Transportation Alternatives category, which is mostly but not
          only bicycle and pedestrian projects.
        </p>
      </CardContent>
    </Card>
  );
}
