import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ChartExplanationCard } from "@/components/chart-explanation-card";
import { ComparisonChart } from "@/components/comparison-chart";
import { DotHighwayVsOtherChart } from "@/components/dot-highway-vs-other-chart";
import { DotInfoCard } from "@/components/dot-info-card";
import { DotProjectModesChart } from "@/components/dot-project-modes-chart";
import { DotProjectTable } from "@/components/dot-project-table";
import { ExpenseBreakdownChart } from "@/components/expense-breakdown-chart";
import { Footer } from "@/components/footer";
import { PensionChart } from "@/components/pension-chart";
import { ACFRDownloadButton } from "@/components/ui/acfr-download-button";
import { Button } from "@/components/ui/button";
import { LogoButton } from "@/components/ui/logo-button";
import { dotChartConfigs } from "@/lib/dot-chart-configs";
import {
  getAllDots,
  getDotData,
  toDotExpenditureChart,
  toDotExpenseChart,
  toDotRevenueChart,
  toDotTaxChart,
} from "@/lib/dot-data-source";
import { toProjectSpending } from "@/lib/dot-project-types";
import type { ChartFormatType } from "@/lib/types";

export const dynamic = "force-static";
export const dynamicParams = false;

interface DotPageProps {
  params: Promise<{ dotId: string }>;
}

export async function generateStaticParams() {
  return getAllDots().map((dot) => ({ dotId: dot.info.id }));
}

export async function generateMetadata({
  params,
}: DotPageProps): Promise<Metadata> {
  const { dotId } = await params;
  const dot = getDotData(dotId);
  return dot ? { title: `Budget.City - ${dot.info.shortName}` } : {};
}

const metricConfigs: {
  key: Exclude<
    keyof typeof dotChartConfigs,
    "adcCoverage" | "pensionFundedRatio"
  >;
  formatType: ChartFormatType;
  maximumFractionDigits?: number;
}[] = [
  { key: "netFinancialPosition", formatType: "currency" },
  {
    key: "financialAssetsToLiabilities",
    formatType: "percent",
    maximumFractionDigits: 0,
  },
  {
    key: "assetsToLiabilities",
    formatType: "percent",
    maximumFractionDigits: 0,
  },
  { key: "netDebtToRevenue", formatType: "percent", maximumFractionDigits: 0 },
  { key: "interestToRevenue", formatType: "percent" },
  { key: "netBookValueToCostOfTCA", formatType: "percent" },
  { key: "externalTransfersToRevenue", formatType: "percent" },
];

export default async function DotPage({ params }: DotPageProps) {
  const { dotId } = await params;
  const dot = getDotData(dotId);

  if (!dot) {
    notFound();
  }

  const { info, financialData, metrics } = dot;
  const metricsEntity = {
    info: { id: info.id, name: info.shortName },
    financialData: metrics,
    metrics,
  };
  const spending = toProjectSpending(financialData);
  const revenue = toDotRevenueChart(financialData);
  const taxes = toDotTaxChart(financialData);
  const expenses = toDotExpenseChart(financialData);
  const expenditures = toDotExpenditureChart(financialData);

  return (
    <div className="min-h-screen">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <LogoButton />
            <Link href="/" className="hidden sm:block">
              <Button variant="ghost" className="cursor-pointer">
                <ArrowLeft className="mr-2 h-4 w-4 text-green-700" />
                Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-b from-muted/50 to-background pt-12 pb-6">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-2">{info.name}</h2>
          <p className="text-xl text-muted-foreground">Financial History</p>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <DotInfoCard dotData={dot} />
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold mb-6">Program Expenditures</h3>
          <DotProjectTable
            spending={spending}
            programExpenditures={info.programExpenditures}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <DotHighwayVsOtherChart spending={spending} />
            <DotProjectModesChart spending={spending} />
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold mb-6">Audited Expenses</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 mb-6">
            <ExpenseBreakdownChart
              title="Expenses"
              description="Cost of services, includes depreciation & expected pension costs (Full Accrual)"
              data={expenses.data}
              categories={expenses.categories}
            />
            <ExpenseBreakdownChart
              title="Expenditures"
              description="Money spent this year, includes full cost of new assets & paying down debt. Excludes toll road systems (Modified Accrual)"
              data={expenditures.data}
              categories={expenditures.categories}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ExpenseBreakdownChart
              title="Revenue by Source"
              description="All revenue earned each year, including toll roads"
              data={revenue.data}
              categories={revenue.categories}
            />
            <ExpenseBreakdownChart
              title="State Taxes Received"
              description="Voters dedicated part of oil and gas taxes (Proposition 1, from FY 2015), sales taxes (Proposition 7, from FY 2018), and motor vehicle taxes (Proposition 7, from FY 2021) to the State Highway Fund"
              data={taxes.data}
              categories={taxes.categories}
            />
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex mb-6">
            <h3 className="text-2xl font-bold">Finances Over Time</h3>
            <div className="mt-1 ml-1">
              <ACFRDownloadButton cityData={dot} />
            </div>
          </div>

          <div className="space-y-12">
            {metricConfigs.map(({ key, ...format }) => (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" key={key}>
                <div className="lg:col-span-2">
                  <ComparisonChart
                    cities={[metricsEntity]}
                    metricKey={key}
                    title={dotChartConfigs[key].title}
                    description={dotChartConfigs[key].description}
                    {...format}
                  />
                </div>
                <ChartExplanationCard
                  understandingTheMetric={dotChartConfigs[key].whatItMeans}
                  whatToLookFor={dotChartConfigs[key].whatToLookFor}
                  formula={dotChartConfigs[key].formula}
                />
              </div>
            ))}

            {(["adcCoverage", "pensionFundedRatio"] as const).map((key) => (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" key={key}>
                <div className="lg:col-span-2">
                  <PensionChart
                    cityName={info.shortName}
                    financialData={financialData}
                    description={dotChartConfigs[key].description}
                    metricKey={key}
                  />
                </div>
                <ChartExplanationCard
                  understandingTheMetric={dotChartConfigs[key].whatItMeans}
                  whatToLookFor={dotChartConfigs[key].whatToLookFor}
                  formula={dotChartConfigs[key].formula}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {info.notes && (
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="text-2xl font-bold mb-6">Notes</div>
            <ul className="ml-4">
              {info.notes.map((note) => (
                <li key={note} className="list-disc mb-2">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
