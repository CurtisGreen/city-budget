import type { DotInfo } from "@/lib/dot-types";
import manifest from "@/manifests/txdot.json";

export const txdotInfo: DotInfo = {
  id: "txdot",
  name: "Texas Department of Transportation",
  shortName: "TxDOT",
  reports: manifest.pdfs.map((pdf) => ({
    fiscalYear: pdf.year,
    url: pdf.archiveUrl ?? pdf.url,
  })),
  budgets: [
    {
      fiscalYear: 2016,
      url: "https://ftp.txdot.gov/pub/txdot-info/fin/op-budget-fy16.pdf",
    },
    {
      fiscalYear: 2018,
      url: "https://ftp.txdot.gov/pub/txdot-info/fin/op-budget-fy18.pdf",
    },
    {
      fiscalYear: 2020,
      url: "https://ftp.txdot.gov/pub/txdot-info/fin/op-budget-fy20.pdf",
    },
    {
      fiscalYear: 2022,
      url: "https://ftp.txdot.gov/pub/txdot-info/fin/op-budget-fy22.pdf",
    },
    {
      fiscalYear: 2024,
      url: "https://ftp.txdot.gov/pub/txdot-info/fin/op-budget-fy24.pdf",
    },
    {
      fiscalYear: 2026,
      url: "https://www.txdot.gov/content/dam/docs/division/fin/operating-budget/2026/txdot-fy2026-operating-budget.pdf",
    },
  ],
  programExpenditures: [
    {
      fiscalYear: 2021,
      url: "https://ftp.dot.state.tx.us/pub/txdot/fin/fy2021.pdf",
      tablePage: 10,
    },
    {
      fiscalYear: 2022,
      url: "https://ftp.dot.state.tx.us/pub/txdot/fin/fy2022.pdf",
      tablePage: 10,
    },
    {
      fiscalYear: 2023,
      url: "https://ftp.dot.state.tx.us/pub/txdot/fin/fy2023.pdf",
      tablePage: 11,
    },
    {
      fiscalYear: 2024,
      url: "https://www.txdot.gov/content/dam/docs/division/fin/transportation-program-expenditures/fy2024-transportation-program-expenditures.pdf",
      tablePage: 11,
    },
    {
      fiscalYear: 2025,
      url: "https://www.txdot.gov/content/dam/docs/division/fin/transportation-program-expenditures/fy2025-transportation-program-expenditures.pdf",
      tablePage: 12,
    },
  ],
  notes: [
    `FY 2018 AFR: "TxDOT’s total liabilities increased by $4.9 billion during the current fiscal year to $32.4 billion. The majority of this change is due to the recognition of $3.8 billion for TxDOT’s share of the state’s other post-employment (OPEB) obligation as a result of implementing GASB statement 75."`,
    `FY 2022 ACFR: "The decrease in liabilities was primarily due to a decrease in long-term pension liabilities of $2.7 billion during fiscal 2022."`,
    `FY 2022 ACFR: "Changes in assumptions include the single discount rate increasing from 3.62 percent in 2021 to 7.00 percent in 2022." [...] "The change in total pension liability is due to the change in the single discount rate included as an assumption change."`,
    `FY 2025 ACFR: "The fund balance decreased by $2.6 billion in the State Highway Fund primarily due to the $1.7 billion PPP Buyout Expenditure and a $731.6 million increase in capital outlay expenditures in fiscal 2025 compared to fiscal 2024."`,
  ],
};
