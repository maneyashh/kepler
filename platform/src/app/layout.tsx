import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import { SettingsProvider } from "@/components/settings-provider";

export const metadata: Metadata = {
  title: "Kepler — CBSE Maths, Class 9 & 10",
  description:
    "Find the exact maths concept you are stuck on, learn it by solving, and prove it stuck. CBSE Class 9 and Class 10.",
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
