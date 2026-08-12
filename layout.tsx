import type { Metadata } from "next";
import { Chakra_Petch, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sri Dhanvanth | Player Profile",
  description:
    "Sri Dhanvanth — 2nd-year Information Technology student at SSN College of Engineering. Software development, AI/ML, and problem solving.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${chakra.variable} ${rajdhani.variable} ${jetbrains.variable}`}>
      <body className="bg-void-field scanlines">{children}</body>
    </html>
  );
}
