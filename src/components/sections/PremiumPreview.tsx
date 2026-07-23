"use client";

import { Sparkles, Bot, Image as ImageIcon, FileText, Check } from "lucide-react";
import Link from "next/link";

const premiumFeatures = [
     "Advanced AI Text Humanizer",
     "High-Volume OCR (Image to Text)",
     "Unlimited API Access",
     "No-Ads Experience",
     "Priority Processing Speed"
];

export default function PremiumPreview() {
     return (
          <section className="w-full py-24 px-4">
               <div className="max-w-7xl mx-auto bg-gradient-to-br from-gray-900 via-gray-900 to-[#1a1025] border border-purple-500/20 rounded-3xl overflow-hidden relative flex flex-col lg:flex-row">

                    {/* Abstract Geometric Background */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3"></div>

                    {/* Content Side */}
                    <div className="p-10 lg:p-16 flex-1 relative z-10">
                         <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold mb-6 uppercase tracking-widest">
                              <Sparkles size={14} /> CodeMines Pro
                         </div>
                         <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                              Unlock heavy-duty processing power.
                         </h2>
                         <p className="text-gray-400 text-lg mb-8 max-w-lg">
                              Need to process massive data sets, run advanced AI models, or extract text from hundreds of images? Upgrade to our premium cloud servers.
                         </p>

                         <ul className="space-y-4 mb-10">
                              {premiumFeatures.map((feature, idx) => (
                                   <li key={idx} className="flex items-center text-gray-300 font-medium">
                                        <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                                             <Check size={12} className="text-purple-400" />
                                        </div>
                                        {feature}
                                   </li>
                              ))}
                         </ul>

                         <Link href="/premium" className="inline-block bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 duration-300">
                              View Premium Features
                         </Link>
                    </div>

                    {/* Visual / Icon Side */}
                    <div className="flex-1 p-10 lg:p-16 flex items-center justify-center relative z-10 bg-black/20 border-l border-white/5">
                         <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                              <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex flex-col items-center text-center gap-3 transform translate-y-4">
                                   <Bot size={32} className="text-purple-400" />
                                   <span className="font-semibold text-white">AI Models</span>
                              </div>
                              <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex flex-col items-center text-center gap-3">
                                   <ImageIcon size={32} className="text-amber-400" />
                                   <span className="font-semibold text-white">Vision OCR</span>
                              </div>
                              <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex flex-col items-center text-center gap-3 translate-y-4">
                                   <FileText size={32} className="text-blue-400" />
                                   <span className="font-semibold text-white">PDF Engine</span>
                              </div>
                              <div className="bg-purple-600 p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg shadow-purple-500/20">
                                   <span className="font-extrabold text-white text-2xl">+50</span>
                                   <span className="font-medium text-purple-200 text-sm">Pro Tools</span>
                              </div>
                         </div>
                    </div>

               </div>
          </section>
     );
}