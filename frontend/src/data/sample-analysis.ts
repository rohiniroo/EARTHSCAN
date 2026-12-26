export const sampleAnalysis = {
  location: "Bengaluru, Karnataka",
  region: "Bengaluru urban region · illustrative boundary",
  earlierDate: "2025-01-15",
  laterDate: "2025-06-15",
  earlierVegetation: 38.6,
  laterVegetation: 36.9,
  changePercent: -1.7,
  areaSquareKm: 741,
  summary:
    "In this illustrative example, vegetation cover is lower in the later sample image. The shaded areas show a made-up comparison and are not measurements of Bengaluru.",
  note: "Illustrative sample only · no satellite imagery or AI analysis was used.",
};

export type AnalysisState = "empty" | "loading" | "error" | "results";
