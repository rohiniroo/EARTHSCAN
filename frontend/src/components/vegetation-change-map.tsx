import { ChangeLegend } from "./change-legend";

export function VegetationChangeMap() {
  return (
    <section aria-labelledby="change-map-heading" className="overflow-hidden rounded-2xl border border-[#e5eae3] bg-white shadow-[0_5px_24px_rgba(29,58,39,0.035)]">
      <div className="flex items-start justify-between gap-3 px-4 pb-3 pt-5 sm:px-5">
        <div><p className="text-[10px] font-bold tracking-[0.15em] text-[#829087]">CHANGE DETECTION</p><h2 id="change-map-heading" className="mt-1 text-sm font-bold text-[#283e30] sm:text-base">Vegetation change visualization</h2></div>
        <span className="shrink-0 rounded-md bg-[#fff5e9] px-2 py-1 text-[9px] font-bold tracking-[0.08em] text-[#9c6941]">ILLUSTRATIVE</span>
      </div>
      <div className="px-4 sm:px-5">
        <div className="relative overflow-hidden rounded-xl border border-[#e8ebe3] bg-[#e8ebdf]" role="img" aria-label="Illustrative map showing sample vegetation increases and decreases around a Bengaluru outline">
          <ChangeMapArtwork />
          <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[9px] font-semibold tracking-wide text-[#596b5e] shadow-sm">SAMPLE CHANGE MAP</span>
          <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-xs font-bold text-[#54645a] shadow-sm" aria-label="North">N ↑</span>
        </div>
      </div>
      <div className="px-4 py-4 sm:px-5">
        <p className="mb-3 text-[10px] font-bold tracking-[0.12em] text-[#758278]">MAP LEGEND</p>
        <ChangeLegend />
      </div>
    </section>
  );
}

function ChangeMapArtwork() {
  return (
    <svg viewBox="0 0 640 370" className="block aspect-[1.72/1] w-full" aria-hidden="true">
      <defs><pattern id="street-grid" width="45" height="35" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><path d="M0 18h45M22 0v35" stroke="#c6cbbd" strokeWidth="1.4" opacity=".6"/></pattern><pattern id="unclear-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#e8e5d6"/><path d="M0 0v8" stroke="#bdbba9" strokeWidth="2"/></pattern></defs>
      <rect width="640" height="370" fill="#eceee6"/><rect width="640" height="370" fill="url(#street-grid)"/>
      <path d="M-20 285C97 255 143 315 240 276s140-34 200-3 122-15 241-61" fill="none" stroke="#fafaf5" strokeWidth="14"/><path d="M-20 285C97 255 143 315 240 276s140-34 200-3 122-15 241-61" fill="none" stroke="#bdc6b9" strokeWidth="1.5" strokeDasharray="6 5"/>
      <path d="M176-20c18 74 36 94 22 153s-6 108 42 144 54 66 52 111" fill="none" stroke="#fafaf5" strokeWidth="12"/><path d="M176-20c18 74 36 94 22 153s-6 108 42 144 54 66 52 111" fill="none" stroke="#bdc6b9" strokeWidth="1.5" strokeDasharray="6 5"/>
      <path d="M74 68 132 44l42 25-14 51-56 10-38-28zM431 57l64-10 25 39-29 49-54-5-30-34zM460 258l53-27 46 22-8 53-48 18-45-23zM77 232l50-27 35 21-8 51-46 23-41-29z" fill="#3b9a66" opacity=".87"/>
      <path d="m241 76 52-23 43 29-8 43-53 14-41-27zM337 229l43-22 52 16 6 43-46 28-53-20zM215 284l29-14 29 18-6 35-30 12-27-24z" fill="#d88354" opacity=".88"/>
      <path d="m324 48 48-16 29 30-10 37-40 15-34-25zM124 149l35-15 28 26-9 37-36 5-25-22zM533 148l42-15 22 30-13 36-39 4-22-23z" fill="url(#unclear-hatch)" stroke="#c5c3b5" strokeDasharray="4 3"/>
      <g fill="#53685a" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="600"><text x="85" y="185">BENGALURU</text><text x="83" y="203" fontSize="9" fontWeight="400" letterSpacing="1.5">ILLUSTRATIVE REGION</text></g>
      <circle cx="158" cy="180" r="5" fill="#1f7047" stroke="#fff" strokeWidth="2"/>
      <rect x="0" y="0" width="640" height="370" fill="#718268" opacity=".04"/>
    </svg>
  );
}
