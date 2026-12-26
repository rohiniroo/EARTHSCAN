import { sampleAnalysis } from "@/data/sample-analysis";

export function AnalysisSummary({ earlierDate, laterDate }: { earlierDate: string; laterDate: string }) {
  const earlierValue = sampleAnalysis.earlierVegetation;
  const laterValue = sampleAnalysis.laterVegetation;
  return (
    <section id="analysis" aria-labelledby="summary-heading" className="rounded-2xl border border-[#e5eae3] bg-white p-5 shadow-[0_5px_24px_rgba(29,58,39,0.035)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-[10px] font-bold tracking-[0.15em] text-[#829087]">ANALYSIS SUMMARY</p><h2 id="summary-heading" className="mt-1 text-base font-bold text-[#283e30]">Vegetation overview</h2></div>
        <span className="rounded-md bg-[#fff5e9] px-2 py-1 text-[9px] font-bold tracking-[0.08em] text-[#9c6941]">SAMPLE ONLY</span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#5f6d63]">{sampleAnalysis.summary}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <MetricCard label="Earlier sample" date={earlierDate} value={`${earlierValue.toFixed(1)}%`} />
        <MetricCard label="Later sample" date={laterDate} value={`${laterValue.toFixed(1)}%`} />
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-[#e7ebe4] bg-[#f8faf7] px-3.5 py-3">
        <div><p className="text-[10px] font-semibold text-[#79867c]">Illustrative difference</p><p className="mt-0.5 text-xs text-[#53645a]">vegetation indicator</p></div>
        <span className="text-lg font-bold tabular-nums text-[#b56e4d]">−{Math.abs(sampleAnalysis.changePercent).toFixed(1)} <span className="text-xs font-semibold">pts</span></span>
      </div>
      <div className="mt-4 rounded-xl border border-[#e8eee6] bg-[#f5f8f3] p-3.5">
        <div className="flex gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-[#39835a]" fill="none"><circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5"/><path d="M10 9v4M10 6.5v.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
          <p className="text-[11px] leading-5 text-[#617166]">These values are illustrative placeholders. They are not measured satellite results, and no AI analysis has been performed.</p>
        </div>
      </div>
      <p className="mt-4 text-[10px] leading-4 text-[#8a948c]">Selected period: {earlierDate} → {laterDate}</p>
    </section>
  );
}

function MetricCard({ label, date, value }: { label: string; date: string; value: string }) {
  return <div className="rounded-xl border border-[#e7ebe4] p-3.5"><p className="text-[10px] font-semibold text-[#78857b]">{label}</p><p className="mt-1 text-xl font-bold tracking-tight text-[#264431]">{value}</p><p className="mt-1 text-[9px] text-[#98a098]">{date} · sample</p></div>;
}
