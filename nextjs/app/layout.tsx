import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eclipse — Bet on the events",
  description:
    "A prediction market platform for real-world events. Analyze. Predict. Earn.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-white font-sans text-[14px] leading-[1.5]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
