type LocationDateControlsProps = {
  earlierDate: string;
  laterDate: string;
  onEarlierDateChange: (value: string) => void;
  onLaterDateChange: (value: string) => void;
  onAnalyze: () => void;
  disabled?: boolean;
};

function CalendarIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 text-[#718078]" fill="none"><rect x="3" y="4.5" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M6.5 3v3M13.5 3v3M3.5 8h13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
}

export function LocationDateControls({ earlierDate, laterDate, onEarlierDateChange, onLaterDateChange, onAnalyze, disabled = false }: LocationDateControlsProps) {
  return (
    <section aria-labelledby="controls-heading" className="rounded-2xl border border-[#e5eae3] bg-white p-5 shadow-[0_5px_24px_rgba(29,58,39,0.035)] sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold tracking-[0.16em] text-[#7d8b81]">ANALYSIS SETUP</p>
          <h2 id="controls-heading" className="mt-1 text-base font-bold text-[#20392b]">Choose an area and dates</h2>
        </div>
        <span className="hidden rounded-lg bg-[#f3f7f2] px-3 py-2 text-xs font-medium text-[#64766a] sm:inline-flex">Vegetation monitoring</span>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
        <div>
          <label className="mb-2 block text-xs font-semibold text-[#526158]" htmlFor="location">Location</label>
          <div id="location" className="flex h-11 items-center gap-2.5 rounded-xl border border-[#e3e9e1] bg-[#fafbf9] px-3.5 text-sm font-semibold text-[#263f30]">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 text-[#318157]" fill="none"><path d="M16 8.5c0 4.2-6 8.5-6 8.5S4 12.7 4 8.5a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.5"/></svg>
            Bengaluru, Karnataka
            <span className="ml-auto text-[10px] font-bold tracking-wide text-[#829087]">INDIA</span>
          </div>
        </div>
        <DateField id="earlier-date" label="Earlier date" value={earlierDate} onChange={onEarlierDateChange} />
        <DateField id="later-date" label="Later date" value={laterDate} onChange={onLaterDateChange} />
        <button type="button" onClick={onAnalyze} disabled={disabled} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1d7047] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#155c39] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#278452] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none"><circle cx="8.7" cy="8.7" r="5.5" stroke="currentColor" strokeWidth="1.7"/><path d="m13 13 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7"/></svg>
          {disabled ? "Preparing…" : "Analyze change"}
        </button>
      </div>
      <p className="mt-4 text-[11px] leading-5 text-[#77847a]">Dates identify the sample comparison period. The imagery and results shown below are illustrative, not live satellite data.</p>
    </section>
  );
}

function DateField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#526158]" htmlFor={id}>{label}</label>
      <div className="flex h-11 items-center gap-2 rounded-xl border border-[#e3e9e1] bg-white px-3">
        <CalendarIcon />
        <input id={id} type="date" value={value} onChange={(event) => onChange(event.target.value)} className="min-w-0 w-full bg-transparent text-sm font-medium text-[#33473a] outline-none [color-scheme:light]" />
      </div>
    </div>
  );
}
