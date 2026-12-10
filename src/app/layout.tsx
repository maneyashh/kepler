import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "@fontsource-variable/fredoka";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import "./large-text.css";

export const metadata: Metadata = {
  title: "Kepler — a cozy space to learn",
  description:
    "Kepler is a friendly learning buddy that notices how you learn, finds the tricky bits, and plans a day that fits your energy.",
  applicationName: "Kepler",
  authors: [{ name: "Kepler" }],
  keywords: ["education", "AI", "learning", "accessibility", "wellbeing", "kids"],
  openGraph: {
    title: "Kepler — a cozy space to learn",
    description:
      "A friendly learning buddy for every kind of mind. Misconception-aware, accessibility-first, wellbeing-aware.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070814",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
