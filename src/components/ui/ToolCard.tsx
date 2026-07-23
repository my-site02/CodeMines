"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Zap, LineChart, Code, Bot, Calculator } from "lucide-react";
import { Tool } from "@/types";

// A simple map to render the correct icon based on our constants data
const IconMap = ({ name, className }: { name: string, className?: string }) => {
     switch (name) {
          case "LineChart": return <LineChart className={className} />;
          case "Code": return <Code className={className} />;
          case "Bot": return <Bot className={className} />;
          case "Calculator": return <Calculator className={className} />;
          default: return <Zap className={className} />;
     }
};

export default function ToolCard({ tool }: { tool: Tool }) {
     return (
          <Link href={tool.slug} className="block h-full group outline-none">
               <div className="relative h-full bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col transition-all duration-300 hover:border-blue-500/50 hover:bg-gray-800/50 overflow-hidden">

                    {/* Top Section: Icon & Badges */}
                    <div className="flex justify-between items-start mb-5 relative z-10">
                         <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300">
                              <IconMap name={tool.iconName} size={24} />
                         </div>

                         <div className="flex flex-wrap gap-2 justify-end">
                              {tool.isPremium && (
                                   <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-md flex items-center gap-1">
                                        <Sparkles size={10} /> Pro
                                   </span>
                              )}
                              {tool.isTrending && (
                                   <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-md flex items-center gap-1">
                                        <TrendingUp size={10} /> Hot
                                   </span>
                              )}
                         </div>
                    </div>

                    {/* Content Section */}
                    <div className="relative z-10 flex-grow">
                         <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                              {tool.name}
                         </h3>
                         <p className="text-sm text-gray-400 leading-relaxed">
                              {tool.description}
                         </p>
                    </div>

                    {/* Bottom Action */}
                    <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between text-sm font-semibold text-gray-500 group-hover:text-blue-400 transition-colors relative z-10">
                         <span>Open Tool</span>
                         <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                    </div>
               </div>
          </Link>
     );
}