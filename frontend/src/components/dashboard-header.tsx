function LeafMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9">
      <rect width="40" height="40" rx="13" fill="#d8f3df" />
      <path d="M28.5 10.5C18 11 12 15.8 12 23.2c0 3.8 2.5 6.1 5.8 6.1 7.5 0 11.1-9 10.7-18.8Z" fill="#19764b" />
      <path d="M11 29c3.6-5.5 7.4-8.6 13.5-12" fill="none" stroke="#e8fff0" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export function DashboardHeader() {
  return (
    <header className="border-b border-[#e5eae3] bg-white">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
        <a href="#main" className="flex items-center gap-3" aria-label="EARTHSCAN dashboard home">
          <LeafMark />
          <span className="text-[15px] font-extrabold tracking-[0.13em] text-[#163b2b]">EARTHSCAN</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[13px] font-medium text-[#64716a] md:flex">
          <a className="border-b-2 border-[#258252] py-2 text-[#1b633f]" href="#main">Monitoring</a>
          <a className="py-2 transition hover:text-[#1b633f]" href="#analysis">Analysis</a>
          <span className="rounded-full border border-[#e1e9e1] bg-[#f6f9f5] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#597062]">BETA · SAMPLE DATA</span>
        </nav>
        <span className="rounded-full bg-[#edf6ee] px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#27734c] md:hidden">SAMPLE</span>
      </div>
    </header>
  );
}
