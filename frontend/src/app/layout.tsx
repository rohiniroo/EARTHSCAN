import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EARTHSCAN | Bengaluru Vegetation Monitor",
  description:
    "Explore an illustrative vegetation monitoring dashboard for Bengaluru. Sample imagery and measurements only.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
