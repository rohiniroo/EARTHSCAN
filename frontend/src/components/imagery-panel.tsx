type ImageryPanelProps = { label: string; date: string; variant: "earlier" | "later" };

export function ImageryPanel({ label, date, variant }: ImageryPanelProps) {
  const later = variant === "later";
  return (
    <article className="overflow-hidden rounded-2xl border border-[#e5eae3] bg-white shadow-[0_5px_24px_rgba(29,58,39,0.035)]">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div>
          <p className="text-[10px] font-bold tracking-[0.15em] text-[#829087]">{label.toUpperCase()}</p>
          <p className="mt-1 text-sm font-semibold text-[#283e30]">{date}</p>
        </div>
        <span className="rounded-md border border-[#e3e9e1] bg-[#f8faf7] px-2 py-1 text-[9px] font-bold tracking-[0.1em] text-[#66756a]">SAMPLE IMAGE</span>
      </div>
      <div className="relative aspect-[1.72/1] overflow-hidden bg-[#87927a]" role="img" aria-label={`Stylized illustrative satellite image for ${label.toLowerCase()} date ${date}`}>
        <SatelliteIllustration later={later} />
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-[#17261d]/75 px-2 py-1.5 text-[9px] font-semibold tracking-wide text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d5f1d8]" /> ILLUSTRATIVE DATA
        </div>
        <div className="absolute bottom-3 right-3 rounded-md bg-[#18251d]/70 px-2 py-1 text-[9px] font-medium text-white/90 backdrop-blur-sm">BENGALURU · SAMPLE VIEW</div>
      </div>
    </article>
  );
}

function SatelliteIllustration({ later }: { later: boolean }) {
  return (
    <svg viewBox="0 0 640 370" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`land-${later ? "later" : "early"}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={later ? "#78866c" : "#73866a"}/><stop offset="1" stopColor={later ? "#a99d7a" : "#9c9c78"}/></linearGradient>
        <pattern id={`blocks-${later ? "later" : "early"}`} width="52" height="43" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)"><rect x="3" y="3" width="20" height="15" rx="2" fill={later ? "#b8a98b" : "#a8a387"} opacity=".7"/><rect x="28" y="23" width="19" height="13" rx="2" fill="#777f6d" opacity=".65"/><path d="M0 20h52M24 0v43" stroke="#e0d8bf" strokeOpacity=".22" strokeWidth="2"/></pattern>
        <filter id={`soft-${later ? "later" : "early"}`}><feGaussianBlur stdDeviation="10"/></filter>
      </defs>
      <rect width="640" height="370" fill={`url(#land-${later ? "later" : "early"})`}/>
      <rect width="640" height="370" fill={`url(#blocks-${later ? "later" : "early"})`} opacity=".88"/>
      <path d="M-30 280C95 246 134 308 228 268s125-38 182-9 123-9 284-72" fill="none" stroke="#d8d3b9" strokeWidth="16" opacity=".7"/>
      <path d="M-30 280C95 246 134 308 228 268s125-38 182-9 123-9 284-72" fill="none" stroke="#888c7a" strokeWidth="2" strokeDasharray="5 6" opacity=".65"/>
      <path d="M182-20c12 67 38 87 19 143s-7 113 42 149 51 63 51 120" fill="none" stroke="#dbd6bc" strokeWidth="11" opacity=".72"/>
      <path d="M182-20c12 67 38 87 19 143s-7 113 42 149 51 63 51 120" fill="none" stroke="#888c7a" strokeWidth="1.5" strokeDasharray="5 5" opacity=".65"/>
      {[[75, 86, 38], [340, 95, 45], [526, 245, 52], [398, 326, 29], [102, 206, 24], [558, 66, 33]].map(([cx, cy, radius], index) => <circle key={index} cx={cx} cy={cy} r={radius} fill={index % 2 ? "#4e7655" : "#47754c"} opacity={later ? ".53" : ".76"} filter={`url(#soft-${later ? "later" : "early"})`}/>)}
      <path d="M301 0 363 0l-35 370h-45z" fill="#d6cbaa" opacity=".12"/>
      <rect x="0" y="0" width="640" height="370" fill="#32412e" opacity=".08"/>
    </svg>
  );
}
