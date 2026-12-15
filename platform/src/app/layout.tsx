import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import { SettingsProvider } from "@/components/settings-provider";

export const metadata: Metadata = {
  title: "Kepler — CBSE Maths & Science, Class 9 & 10",
  description:
    "Learn CBSE Class 9 and Class 10 Maths and Science with clear notes, labelled diagrams, hard practice and full timed board-pattern papers.",
};

export const viewport: Viewport = {
  themeColor: "#05070d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
