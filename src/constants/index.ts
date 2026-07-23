export interface Tool {
     id: string;
     name: string;
     description: string;
     category: string;
     slug: string;
     iconName: string;
     isPremium?: boolean;
     isTrending?: boolean;
}

export const CATEGORIES = [
     { id: "fin", name: "Financial Tools", slug: "/categories/financial-tools", description: "Calculators for equity, derivatives, and personal finance.", iconName: "TrendingUp", toolCount: 20, colorTheme: "from-emerald-500 to-teal-400" },
     { id: "dev", name: "Developer Tools", slug: "/categories/developer-tools", description: "Formatters and utilities for web development.", iconName: "Terminal", toolCount: 10, colorTheme: "from-blue-600 to-cyan-400" },
     { id: "creator", name: "Content Creator", slug: "/categories/content-creator", description: "YouTube and social media optimization.", iconName: "Video", toolCount: 10, colorTheme: "from-purple-500 to-pink-500" },
     { id: "text", name: "Text Tools", slug: "/categories/text-tools", description: "Counters, formatters, and text generators.", iconName: "FileText", toolCount: 10, colorTheme: "from-amber-500 to-orange-400" },
     { id: "seo", name: "SEO & Marketing", slug: "/categories/seo-tools", description: "Meta tags, sitemaps, and analytics.", iconName: "Search", toolCount: 10, colorTheme: "from-indigo-500 to-blue-500" },
     { id: "ai", name: "AI & Productivity", slug: "/categories/ai-tools", description: "Advanced AI generators and automations.", iconName: "Bot", toolCount: 10, colorTheme: "from-rose-500 to-red-500" }
];

export const MASTER_TOOLS_LIST: Tool[] = [
     // Financial Tools
     { id: "fin-1", name: "SIP Calculator", description: "Calculate mutual fund returns and wealth accumulation over time.", category: "financial-tools", slug: "/tools/sip-calculator", iconName: "LineChart", isPopular: true },
     {
          id: "fin-step-up",
          name: "Step-Up SIP Calculator",
          description: "Calculate mutual fund wealth projections with annual investment increases.",
          category: "financial-tools",
          slug: "/tools/step-up-sip-calculator",
          iconName: "TrendingUp"
     },
     {
          id: "fin-lumpsum",
          name: "Lumpsum Calculator",
          description: "Calculate future value for one-time capital investments.",
          category: "financial-tools",
          slug: "/tools/lumpsum-calculator",
          iconName: "Calculator"
     },
     {
          id: "fin-emi",
          name: "EMI Calculator",
          description: "Calculate monthly loan installments and interest breakdowns easily.",
          category: "financial-tools",
          slug: "/tools/emi-calculator",
          iconName: "Calculator"
     },
     {
          id: "fin-homeloan",
          name: "Home Loan Calculator",
          description: "Calculate housing loan EMIs, down payments, and interest breakdown.",
          category: "financial-tools",
          slug: "/tools/home-loan-calculator",
          iconName: "Home"
     },
     { id: "fin-2", name: "Options Payoff Calculator", description: "Visualize P&L for complex derivative strategies.", category: "financial-tools", slug: "/tools/options-payoff-calculator", iconName: "TrendingUp", isTrending: true },
     { id: "fin-3", name: "Compound Interest Calculator", description: "Project long-term wealth compounding accurately.", category: "financial-tools", slug: "/tools/compound-interest", iconName: "Calculator" },
     { id: "fin-4", name: "Position Size Calculator", description: "Determine exact equity exposure for risk management.", category: "financial-tools", slug: "/tools/position-size", iconName: "Shield", isPopular: true },

     // Developer Tools
     { id: "dev-1", name: "JSON Formatter", description: "Format, validate, and parse JSON data instantly.", category: "developer-tools", slug: "/tools/json-formatter", iconName: "Code", isPopular: true },
     { id: "dev-2", name: "CSS Minifier", description: "Compress CSS code for faster web performance.", category: "developer-tools", slug: "/tools/css-minifier", iconName: "Terminal" },
     { id: "dev-3", name: "CSS Wave Generator", description: "Create smooth, geometric CSS wave dividers.", category: "developer-tools", slug: "/tools/css-wave", iconName: "Sparkles", isTrending: true },

     // Content Creator
     { id: "cre-1", name: "YouTube Title Generator", description: "Generate high-CTR, algorithm-friendly video titles.", category: "content-creator", slug: "/tools/youtube-title", iconName: "Video", isPopular: true },
     { id: "cre-2", name: "YouTube Tags Generator", description: "Extract and generate SEO tags for maximum reach.", category: "content-creator", slug: "/tools/youtube-tags", iconName: "Hash", isTrending: true },

     // AI Tools
     { id: "ai-1", name: "AI Text Humanizer", description: "Convert robotic text into natural human writing.", category: "ai-tools", slug: "/tools/ai-humanizer", iconName: "Bot", isPremium: true, isTrending: true }
];

export const POPULAR_TOOLS = MASTER_TOOLS_LIST.filter(tool => tool.isPopular);
export const TRENDING_TOOLS = MASTER_TOOLS_LIST.filter(tool => tool.isTrending);

// Keep your existing FAQS here...
export const FAQS = [
     { question: "Are the standard tools completely free?", answer: "Yes, our core library of utilities is 100% free to use." },
     { question: "Is my data secure?", answer: "All standard tools execute locally in your browser. We do not store your inputs." },
     { question: "What is included in Premium?", answer: "Premium unlocks heavy-duty AI processing, OCR, and unlimited API access." }
];