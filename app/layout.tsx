import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap"
});

const siteUrl = "https://karthik-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Karthik | AI/ML Developer & Computer Science Student",
  description:
    "Karthik is a Computer Science and Artificial Intelligence & Machine Learning student building practical projects in AI, ML, software development, data analytics and networking.",
  keywords: [
    "Karthik",
    "AI ML Developer",
    "Computer Science Student",
    "Machine Learning Portfolio",
    "VITS",
    "JNTUH"
  ],
  openGraph: {
    title: "Karthik | AI/ML Developer & Computer Science Student",
    description:
      "Building practical solutions with Artificial Intelligence, Machine Learning, Data Analytics and Software Development.",
    url: siteUrl,
    siteName: "Karthik — Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Karthik | AI/ML Developer & Computer Science Student",
    description:
      "Building practical solutions with Artificial Intelligence, Machine Learning, Data Analytics and Software Development."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
