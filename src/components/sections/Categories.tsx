"use client";

import { CATEGORIES } from "@/constants";
import { ArrowRight, TrendingUp, Terminal, Video, Sparkles, Search, Briefcase } from "lucide-react";
import Link from "next/link";

const CategoryIcon = ({ name, className }: { name: string, className?: string }) => {
     switch (name) {
          case "TrendingUp": return <TrendingUp className={className} />;
          case "Terminal": return <Terminal className={className} />;
          case "Video": return <Video className={className} />;
          case "Sparkles": return <Sparkles className={className} />;
          case "Search": return <Search className={className} />;
          case "Briefcase": return <Briefcase className={className} />;
          default: return <Terminal className={className} />;
     }
};

export default function Categories() {
     return (
          <section className="w-full py-20 px-4">
               <div className="max-w-7xl mx-auto">

                    {/* Section Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                         <div>
                              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Explore Categories</h2>
                              <p className="text-gray-400 text-lg">Find exactly what you need from our massive library.</p>
                         </div>
                         <Link href="/categories" className="text-blue-400 font-semibold hover:text-blue-300 flex items-center transition-colors group">
                              View All Categories <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                         </Link>
                    </div>

                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {CATEGORIES.map((cat) => (
                              <Link key={cat.id} href={cat.slug} className="group outline-none">
                                   <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300">
                                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.colorTheme} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                             <CategoryIcon name={cat.iconName} size={28} className="text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                             {cat.name}
                                        </h3>
                                        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                                             {cat.description}
                                        </p>
                                        <div className="inline-flex items-center justify-center px-3 py-1 bg-gray-800 text-gray-300 text-xs font-bold rounded-full">
                                             {cat.toolCount} Tools Available
                                        </div>
                                   </div>
                              </Link>
                         ))}
                    </div>

               </div>
          </section>
     );
}