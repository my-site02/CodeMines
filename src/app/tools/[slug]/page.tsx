"use client";

import { MASTER_TOOLS_LIST } from "@/constants";
import { notFound } from "next/navigation";
import { BookOpen, Info } from "lucide-react";
import { use } from "react";

// Tool Imports
import CssAnimationBuilder from "@/components/tools/CssAnimationBuilder";
import JsonFormatterValidator from "@/components/tools/JsonFormatterValidator";
import ApiMockServer from "@/components/tools/ApiMockServer";
import RegexTester from "@/components/tools/RegexTester";
import YouTubeThumbnailPreviewer from "@/components/tools/YouTubeThumbnailPreviewer";
import CodeSnippetAnimator from "@/components/tools/CodeSnippetAnimator";
import AudioStemSeparator from "@/components/tools/AudioStemSeparator";
import OptionsPayoffVisualizer from "@/components/tools/OptionsPayoffVisualizer";
import OptionStrategyBuilder from "@/components/tools/OptionStrategyBuilder";
import TradeJournalAnalyzer from "@/components/tools/TradeJournalAnalyzer";
import UtmLinkBuilder from "@/components/tools/UtmLinkBuilder";
import PositionSizeCalculator from "@/components/tools/PositionSizeCalculator";
import SaasMetricsCalculator from "@/components/tools/SaasMetricsCalculator";

export default function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
     // Unwrap the params Promise safely for Next.js 15
     const { slug } = use(params);

     // Find the exact tool from the database based on the unwrapped slug
     const tool = MASTER_TOOLS_LIST.find(t => t.slug === `/tools/${slug}`);

     // If someone types a random URL, show the 404 page
     if (!tool) {
          return notFound();
     }

     return (
          <div className="w-full min-h-screen bg-[#090d16] pt-24 pb-20 px-4">
               <div className="max-w-7xl mx-auto flex flex-col gap-10">

                    {/* 1. Global Tool Header (Title & About) */}
                    <div className="text-center max-w-3xl mx-auto mt-8 mb-4">
                         <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                              {tool.name}
                         </h1>
                         <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 inline-flex items-start gap-4 text-left">
                              <Info className="text-blue-400 shrink-0 mt-1" size={24} />
                              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                                   {tool.description}
                              </p>
                         </div>
                    </div>

                    {/* 2. The Interactive Tool Injection Zone */}
                    <div className="w-full">
                         {slug === "css-animation-builder" && <CssAnimationBuilder />}
                         {slug === "json-formatter-validator" && <JsonFormatterValidator />}
                         {slug === "api-mock-server" && <ApiMockServer />}
                         {slug === "regex-tester-visualizer" && <RegexTester />}
                         {slug === "youtube-thumbnail-previewer" && <YouTubeThumbnailPreviewer />}
                         {slug === "code-snippet-animator" && <CodeSnippetAnimator />}
                         {slug === "audio-stem-separator" && <AudioStemSeparator />}
                         {slug === "options-payoff-visualizer" && <OptionsPayoffVisualizer />}
                         {slug === "option-strategy-builder" && <OptionStrategyBuilder />}
                         {slug === "trade-journal-analyzer" && <TradeJournalAnalyzer />}
                         {slug === "utm-link-builder" && <UtmLinkBuilder />}
                         {slug === "position-size-calculator" && <PositionSizeCalculator />}
                         {slug === "saas-metrics-calculator" && <SaasMetricsCalculator />}
                    </div>

                    {/* 3. Dynamic "How to Use" Section */}
                    <div className="max-w-4xl mx-auto w-full bg-gray-900/40 border border-gray-800 rounded-3xl p-8 md:p-10 shadow-xl mt-12">
                         <div className="flex items-center gap-3 mb-8">
                              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                                   <BookOpen size={20} />
                              </div>
                              <h2 className="text-2xl font-bold text-white">How to use the {tool.name}</h2>
                         </div>

                         <div className="space-y-6">
                              {tool.howToUse ? (
                                   tool.howToUse.map((step, index) => (
                                        <div key={index} className="flex gap-4">
                                             <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-sm font-bold text-gray-400">
                                                  {index + 1}
                                             </div>
                                             <p className="text-gray-300 pt-1 leading-relaxed">{step}</p>
                                        </div>
                                   ))
                              ) : (
                                   <p className="text-gray-500 italic">
                                        Step-by-step instructions for this tool will be added shortly. The interface is designed to be intuitive and self-explanatory.
                                   </p>
                              )}
                         </div>
                    </div>

               </div>
          </div>
     );
}