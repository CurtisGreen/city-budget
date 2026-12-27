import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { chartFormatters } from "@/lib/chart-utils";
import type { DotData } from "@/lib/dot-types";
import {
  Building,
  DollarSign,
  NotebookText,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const Stat = ({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-start gap-3">
    <Icon className="h-5 w-5 mt-0.5 text-green-700 shrink-0" />
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      {children}
    </div>
  </div>
);

const Amount = ({ value }: { value: number }) => (
  <p className="text-lg font-semibold">{chartFormatters.currency(value)}</p>
);

const YearLinks = ({
  links,
}: {
  links: { fiscalYear: number; url: string }[];
}) => (
  <div className="flex flex-wrap gap-2 max-w-[230px]">
    {links.map(({ fiscalYear, url }) => (
      <a
        key={fiscalYear}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-sm hover:text-green-600"
      >
        {fiscalYear}
      </a>
    ))}
  </div>
);

export function DotInfoCard({ dotData }: { dotData: DotData }) {
  const latest = dotData.financialData.at(-1);
  if (!latest) return null;

  return (
    <Card>
      <CardHeader className="flex gap-1">
        <CardTitle className="text-lg">Department Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-4">
            <Stat
              icon={DollarSign}
              label={`Total Revenue (FY ${latest.fiscalYear})`}
            >
              <Amount value={latest.totalRevenue} />
            </Stat>
            <Stat icon={Building} label="Assets">
              <Amount
                value={latest.capitalAssets + latest.currentAndOtherAssets}
              />
            </Stat>
          </div>
          <Stat icon={Wallet} label="Budgets">
            <YearLinks links={dotData.info.budgets} />
          </Stat>
          <Stat icon={NotebookText} label="Financial Reports">
            <YearLinks links={dotData.info.reports} />
          </Stat>
          <Stat icon={NotebookText} label="Program Expenditures">
            <YearLinks links={dotData.info.programExpenditures} />
          </Stat>
        </div>
      </CardContent>
    </Card>
  );
}
