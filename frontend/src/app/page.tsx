'use client';

import { useState } from "react";
import { AnalysisStateView } from "@/components/analysis-state";
import { AnalysisSummary } from "@/components/analysis-summary";
import { DashboardHeader } from "@/components/dashboard-header";
import { ImageryPanel } from "@/components/imagery-panel";
import { LocationDateControls } from "@/components/location-date-controls";
import { VegetationChangeMap } from "@/components/vegetation-change-map";
import { sampleAnalysis, type AnalysisState } from "@/data/sample-analysis";

export default function Home() {
  const [earlierDate, setEarlierDate] = useState(sampleAnalysis.earlierDate);
  const [laterDate, setLaterDate] = useState(sampleAnalysis.laterDate);
  const [analysisState, setAnalysisState] = useState<AnalysisState>("empty");
  const [errorMessage, setErrorMessage] = useState("");

  function updateEarlierDate(value: string) {
    setEarlierDate(value);
    if (analysisState === "error") setAnalysisState("empty");
  }

  function updateLaterDate(value: string) {
    setLaterDate(value);
    if (analysisState === "error") setAnalysisState("empty");
  }

  function analyzeSample() {
    if (!earlierDate || !laterDate) {
      setErrorMessage("Select both an earlier date and a later date before continuing.");
      setAnalysisState("error");
      return;
    }

    if (earlierDate >= laterDate) {
      setErrorMessage("The later date must come after the earlier date. Choose two different dates in the right order.");
      setAnalysisState("error");
      return;
    }

    setAnalysisState("loading");
    window.setTimeout(() => setAnalysisState("results"), 650);
  }

  function resetSampleDates() {
    setEarlierDate(sampleAnalysis.earlierDate);
    setLaterDate(sampleAnalysis.laterDate);
    setErrorMessage("");
    setAnalysisState("empty");
  }

  return (
    <div className="min-h-screen bg-[#f5f7f3] text-[#263a2d]">
      <DashboardHeader />
      <main id="main" className="mx-auto max-w-[1480px] px-4 pb-12 pt-7 sm:px-6 sm:pt-9 lg:px-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-[#7b887e]"><span>ENVIRONMENTAL INTELLIGENCE</span><span className="h-1 w-1 rounded-full bg-[#9eaa9e]"/><span>INDIA</span></div>
            <h1 className="text-[25px] font-bold tracking-tight text-[#1d3929] sm:text-[30px]">Bengaluru Vegetation Monitor</h1>
            <p className="mt-1.5 text-sm text-[#758178]">Explore an illustrative view of vegetation change across the Bengaluru region.</p>
          </div>
          <div className="flex w-fit items-center gap-2 rounded-xl border border-[#e3e9e0] bg-white px-3.5 py-2.5 shadow-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eff6ee]"><svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 text-[#318157]" fill="none"><path d="M16 8.5c0 4.2-6 8.5-6 8.5S4 12.7 4 8.5a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.5"/></svg></span>
            <div><p className="text-[9px] font-semibold tracking-wide text-[#89948b]">CURRENT AREA</p><p className="text-xs font-bold text-[#3d5544]">Bengaluru, Karnataka</p></div>
          </div>
        </div>

        <LocationDateControls earlierDate={earlierDate} laterDate={laterDate} onEarlierDateChange={updateEarlierDate} onLaterDateChange={updateLaterDate} onAnalyze={analyzeSample} disabled={analysisState === "loading"} />

        <div className="mb-4 mt-8 flex items-center justify-between gap-3">
          <div><p className="text-[10px] font-bold tracking-[0.14em] text-[#839086]">OBSERVATION WORKSPACE</p><h2 className="mt-1 text-lg font-bold text-[#2b4433]">Vegetation comparison</h2></div>
          <span className="hidden items-center gap-2 rounded-lg border border-[#e3e9e0] bg-white px-3 py-2 text-[10px] font-semibold text-[#718075] sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-[#c59455]"/>Illustrative preview</span>
        </div>

        {analysisState === "results" ? (
          <>
            <section aria-label="Satellite imagery comparison" className="grid gap-4 lg:grid-cols-2">
              <ImageryPanel label="Earlier image" date={earlierDate} variant="earlier" />
              <ImageryPanel label="Later image" date={laterDate} variant="later" />
            </section>
            <section className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_350px]">
              <VegetationChangeMap />
              <AnalysisSummary earlierDate={earlierDate} laterDate={laterDate} />
            </section>
          </>
        ) : (
          <AnalysisStateView state={analysisState} message={errorMessage} onRetry={resetSampleDates} />
        )}
        <footer className="mt-6 flex flex-col gap-1 border-t border-[#e5eae3] pt-4 text-[10px] leading-4 text-[#879188] sm:flex-row sm:items-center sm:justify-between">
          <p>EARTHSCAN · Bengaluru vegetation monitoring prototype</p>
          <p>All imagery and measurements on this page are illustrative sample data.</p>
        </footer>
      </main>
    </div>
  );
}
