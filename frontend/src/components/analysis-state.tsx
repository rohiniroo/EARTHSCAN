import type { AnalysisState } from "@/data/sample-analysis";

type AnalysisStateProps = { state: AnalysisState; message?: string; onRetry?: () => void };

export function AnalysisStateView({ state, message, onRetry }: AnalysisStateProps) {
  if (state === "results") return null;

  if (state === "loading") {
    return <div role="status" aria-live="polite" className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-[#e5eae3] bg-white px-6 text-center">
      <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#dce8dc] border-t-[#278052]" />
      <h2 className="mt-4 text-sm font-bold text-[#31483a]">Preparing sample comparison</h2>
      <p className="mt-1 max-w-sm text-xs leading-5 text-[#7b887f]">This short preview uses local illustrative data. It does not request satellite imagery.</p>
    </div>;
  }

  if (state === "error") {
    return <div role="alert" className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-[#efded6] bg-[#fffaf7] px-6 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fae9e1] text-lg font-bold text-[#a9583c]">!</span>
      <h2 className="mt-3 text-sm font-bold text-[#714634]">Check the selected dates</h2>
      <p className="mt-1 max-w-sm text-xs leading-5 text-[#8b6a5d]">{message ?? "Choose two different dates, with the earlier date first."}</p>
      {onRetry && <button type="button" onClick={onRetry} className="mt-4 rounded-lg border border-[#e8cfc3] bg-white px-3.5 py-2 text-xs font-semibold text-[#86553f] hover:bg-[#fff5ef]">Use sample dates</button>}
    </div>;
  }

  return <div className="relative overflow-hidden rounded-2xl border border-dashed border-[#dce5d9] bg-white px-6 py-10 text-center sm:py-14">
    <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true"><div className="absolute -right-8 -top-20 h-52 w-52 rounded-full border border-[#dce8db]"/><div className="absolute -right-1 -top-13 h-40 w-40 rounded-full border border-[#dce8db]"/><div className="absolute -right-8 -top-20 h-52 w-52 rounded-full border border-[#dce8db]"/></div>
    <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff6ee] text-[#4a825e]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none"><path d="M4 19 9 12l3 4 3-6 5 9H4Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5"/><circle cx="16.5" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.5"/></svg></span>
    <h2 className="relative mt-4 text-sm font-bold text-[#354b3b]">Your comparison is ready to preview</h2>
    <p className="relative mx-auto mt-1.5 max-w-md text-xs leading-5 text-[#7c897f]">Choose two dates and select <strong className="font-semibold text-[#58715f]">Analyze change</strong> to display the illustrative Bengaluru imagery and vegetation summary.</p>
    <p className="relative mt-4 inline-flex rounded-full bg-[#f4f7f2] px-3 py-1.5 text-[10px] font-semibold text-[#718075]">Sample data only · no live satellite connection</p>
  </div>;
}
