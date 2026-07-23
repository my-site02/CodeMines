"use client";

import { motion } from "framer-motion";
import { Search, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export default function Hero() {
     return (
          <section className="relative w-full pt-32 pb-24 px-4 flex flex-col items-center text-center overflow-hidden">

               {/* Premium Background Glow Effect */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

               {/* Hero Content */}
               <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-4xl mx-auto flex flex-col items-center"
               >
                    <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold">
                         <Zap size={14} className="fill-blue-400" />
                         <span>CodeMines v2.0 is Live</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                         The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">All-in-One</span> Tools Platform
                    </h1>

                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
                         Supercharge your workflow. Access 500+ premium calculators, generators, and utilities built for developers, traders, and creators. Completely free.
                    </p>

                    {/* Massive Interactive Search Bar */}
                    <div className="w-full max-w-2xl relative group">
                         <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

                         <div className="relative flex items-center w-full h-16 rounded-xl bg-gray-900 border border-gray-700 shadow-2xl focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all overflow-hidden">
                              <Search className="absolute left-6 text-gray-400" size={24} />
                              <input
                                   type="text"
                                   placeholder="Search for any tool... (e.g., 'JSON Formatter')"
                                   className="w-full h-full bg-transparent pl-16 pr-32 text-lg outline-none placeholder:text-gray-500 text-white"
                              />
                              <div className="absolute right-2 flex items-center">
                                   <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                                        Search
                                   </button>
                              </div>
                         </div>
                    </div>

                    {/* Popular Search Suggestions */}
                    <div className="flex flex-wrap justify-center items-center gap-3 mt-8 text-sm text-gray-400">
                         <span className="font-medium text-gray-500">Popular:</span>
                         <Link href="/tools/options-payoff-calculator" className="px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors cursor-pointer">
                              Options Payoff
                         </Link>
                         <Link href="/tools/youtube-title-generator" className="px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors cursor-pointer">
                              YouTube Title
                         </Link>
                         <Link href="/tools/json-formatter" className="px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors cursor-pointer">
                              JSON Formatter
                         </Link>
                         <Link href="/tools/ai-text-humanizer" className="px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 hover:bg-gray-800 hover:text-white transition-colors cursor-pointer flex items-center gap-1">
                              AI Humanizer <ArrowRight size={12} />
                         </Link>
                    </div>
               </motion.div>

          </section>
     );
}