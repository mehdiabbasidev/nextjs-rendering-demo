"use client";
import { useEffect, useState } from "react";
import { colorMap } from "@/src/app/_components/types/color-maps.type";
import { componentModel } from "../types/component-models.type";

export default function PageHeader({
  type, serverRenderTime
}: { type: componentModel; serverRenderTime?: string; }) {

  const [clientHydrateTime, setClientHydrateTime] = useState<string>();
  const [jsSizeKB, setJsSizeKB] = useState<number>(0);

  useEffect(() => {
    setClientHydrateTime(new Date().toLocaleTimeString());

    const total = performance.getEntriesByType("resource")
      .filter((e) => (e as PerformanceResourceTiming).initiatorType === "script")
      .reduce((sum, e: any) => sum + (e.transferSize || 0), 0);
    setJsSizeKB(Math.round(total / 1024));
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between mb-4 gap-3">
      <span className={`px-3 py-1 rounded-full text-white font-bold ${colorMap[type]}`}>{type}</span>
      <div className="text-sm text-gray-600 space-x-3">
        {serverRenderTime &&
          <span>server: {serverRenderTime}</span>}
        <span>client: {clientHydrateTime ?? "…"} </span>
        <span>JS ~ {jsSizeKB} KB</span>
      </div>
    </div>
  );
}
