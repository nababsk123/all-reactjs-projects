import type { Metadata } from "next";
import { Syne, Newsreader } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meridian — Architecture Studio",
  description:
    "Meridian is an architecture studio shaping residences and cultural spaces through light, land, and human ritual. Led by Elena Voss.",
  openGraph: {
    title: "Meridian — Architecture Studio",
    description:
      "Architecture shaped by light, land, and human ritual.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-atmosphere text-ink">{children}</body>
    </html>
  );
}
