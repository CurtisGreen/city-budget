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
import type { ProjectSpending } from "@/lib/dot-project-types";

const TYPES = [
  { key: "highways", label: "Highways" },
  { key: "publicTransit", label: "Public transit" },
  { key: "bicyclePedestrian", label: "Bicycle & pedestrian*" },
  { key: "aviation", label: "Aviation" },
  { key: "rail", label: "Rail" },
  { key: "waterway", label: "Gulf Intracoastal Waterway" },
] as const;

const share = (value: number, total: number) => {
  const percent = (value / total) * 100;
  return percent < 0.1 ? "<0.1%" : `${percent.toFixed(1)}%`;
};

export function DotProjectTable({ spending }: { spending: ProjectSpending[] }) {
  const latest = spending[spending.length - 1];
  const types = [...TYPES].sort((a, b) => latest[b.key] - latest[a.key]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Spending by Project Type</CardTitle>
        <CardDescription>
          Data is from Program Expenditures reports because TxDOT doesn't give
          detailed spending breakdowns in their ACFRs
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead></TableHead>
              {spending.map((s) => (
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
            {types.map(({ key, label }) => (
              <TableRow key={key}>
                <TableCell className="whitespace-normal">{label}</TableCell>
                {spending.map((s) => (
                  <TableCell key={s.fiscalYear} className="text-right">
                    {chartFormatters.currency(s[key])}
                  </TableCell>
                ))}
                <TableCell className="text-right">
                  {share(latest[key], latest.total)}
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="font-medium">
              <TableCell>Total</TableCell>
              {spending.map((s) => (
                <TableCell key={s.fiscalYear} className="text-right">
                  {chartFormatters.currency(s.total)}
                </TableCell>
              ))}
              <TableCell className="text-right">100%</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <p className="text-xs text-muted-foreground mt-2">
          * This is "Transportation Alternatives", which is mostly but not
          entirely bicycle and pedestrian projects.
        </p>
      </CardContent>
    </Card>
  );
}
