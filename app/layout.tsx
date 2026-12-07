import type { ReactNode } from "react";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { ThemeRegistry } from "@/components/ThemeRegistry";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Ethan Wells — Software, photographs & records",
    template: "%s | Ethan Wells",
  },
  description:
    "Ethan Wells, AI solutions and engineering at Molex. My work, photography, and vinyl collection.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
        <Analytics />
      </body>
    </html>
  );
}
