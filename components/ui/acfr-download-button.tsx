"use client";

import { downloadACFR, type DownloadableData } from "@/lib/download-acfr";
import { Download } from "lucide-react";

export const ACFRDownloadButton = ({
  cityData,
}: {
  cityData: DownloadableData;
}) => (
  <div
    className="hover:bg-accent hover:text-accent-foreground rounded-sm py-1 px-2 transition-all cursor-pointer w-fit"
    onClick={() => downloadACFR(cityData)}
    title="Download ACFR data as JSON"
  >
    <Download className="h-5 w-5 text-muted-foreground" />
  </div>
);
