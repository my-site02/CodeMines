import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CodeMines | All-in-One Online Tools Platform",
  description: "Access 500+ free online tools, financial calculators, developer utilities, and AI generators.",
  keywords: "online tools, developer utilities, financial calculators, options payoff, SEO generators",
  openGraph: {
    title: "CodeMines | Premium Online Tools",
    description: "High-performance tools for engineers, traders, and content creators.",
    type: "website",
    url: "https://codemines.com",
  },
  alternates: {
    canonical: "https://codemines.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // We put the schema variable back exactly where it belongs!
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "CodeMines",
    "url": "https://codemines.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://codemines.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col bg-[#090d16] text-slate-100 antialiased`} suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}