import { Metadata } from "next";

export const SITE_CONFIG = {
     name: "CodeMines Tools",
     domain: "codemines.com",
     url: "https://codemines.com",
     description: "Free, high-performance browser tools for developers, content creators, traders, and founders.",
     keywords: [
          "developer tools",
          "JSON validator Wasm",
          "CSS animation builder",
          "options payoff calculator",
          "YouTube thumbnail previewer",
          "AI prompt optimizer",
          "PII data scrubber"
     ]
};

export function generateHomepageMetadata(): Metadata {
     return {
          title: "CodeMines Tools | Free Online Developer, AI & Creator Utilities",
          description: SITE_CONFIG.description,
          keywords: SITE_CONFIG.keywords,
          alternates: {
               canonical: SITE_CONFIG.url,
          },
          openGraph: {
               title: "CodeMines Tools | Free Online Developer & AI Utilities",
               description: SITE_CONFIG.description,
               url: SITE_CONFIG.url,
               siteName: SITE_CONFIG.name,
               images: [
                    {
                         url: `${SITE_CONFIG.url}/og-homepage.png`,
                         width: 1200,
                         height: 630,
                         alt: "CodeMines Online Tools Platform"
                    }
               ],
               type: "website"
          },
          twitter: {
               card: "summary_large_image",
               title: "CodeMines Tools | All-in-One Online Platform",
               description: SITE_CONFIG.description,
               images: [`${SITE_CONFIG.url}/og-homepage.png`]
          }
     };
}

export function generateHomepageSchema() {
     return {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": SITE_CONFIG.name,
          "url": SITE_CONFIG.url,
          "description": SITE_CONFIG.description,
          "potentialAction": {
               "@type": "SearchAction",
               "target": `${SITE_CONFIG.url}/search?q={search_term_string}`,
               "query-input": "required name=search_term_string"
          }
     };
}