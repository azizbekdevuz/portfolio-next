import type { Viewport } from "next";
import { headers } from "next/headers";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { defaultLocale, isLocale, LOCALE_HEADER } from "@/i18n/config";
import "./transit.css";
import "./case-study.css";
import "./station-sections.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080f16" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const current = (await headers()).get(LOCALE_HEADER);
  return (
    <html lang={current && isLocale(current) ? current : defaultLocale}>
      <body>{children}<Analytics /><SpeedInsights /></body>
    </html>
  );
}
