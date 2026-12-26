const legendItems = [
  { label: "Vegetation increase", detail: "More vegetation indicator", color: "bg-[#3b9a66]" },
  { label: "Vegetation decrease", detail: "Less vegetation indicator", color: "bg-[#d88354]" },
  { label: "Little change", detail: "Similar between dates", color: "bg-[#b9c3b1]" },
  { label: "Unclear area", detail: "Not reliable in this sample", color: "bg-[#e5e4d8]" },
];

export function ChangeLegend() {
  return (
    <div aria-label="Vegetation change legend" className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:grid-cols-2">
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-start gap-2.5">
          <span aria-hidden="true" className={`mt-0.5 h-3.5 w-3.5 shrink-0 rounded-[4px] ${item.color} ${item.label === "Unclear area" ? "border border-dashed border-[#9a9b8a]" : ""}`} />
          <div><p className="text-[11px] font-semibold leading-4 text-[#405247]">{item.label}</p><p className="mt-0.5 text-[10px] leading-4 text-[#879188]">{item.detail}</p></div>
        </div>
      ))}
    </div>
  );
}
