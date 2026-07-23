"use client";

import { Zap, Shield, Smartphone, Lock, CheckCircle2, UserX } from "lucide-react";

const features = [
     { icon: Zap, title: "Lightning Fast", desc: "Client-side execution means our tools run instantly with zero server lag." },
     { icon: Shield, title: "100% Secure", desc: "Your data is processed in your browser. We never see or store your inputs." },
     { icon: Smartphone, title: "Mobile Optimized", desc: "Trading or coding on the go? Every tool is perfectly responsive." },
     { icon: UserX, title: "No Login Required", desc: "Access our core library of 500+ tools instantly without creating an account." },
     { icon: CheckCircle2, title: "High Precision", desc: "Algorithms built and tested by industry professionals for exact accuracy." },
     { icon: Lock, title: "Privacy Focused", desc: "No invasive tracking. We respect your workflow and your privacy." }
];

export default function Features() {
     return (
          <section className="w-full py-24 px-4 bg-[#090d16] relative">
               {/* Background radial gradient for subtle depth */}
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-[#090d16] to-[#090d16] pointer-events-none"></div>

               <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                         <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Built for Professionals</h2>
                         <p className="text-gray-400 text-lg">
                              We engineered CodeMines to be the fastest, most reliable toolset on the internet.
                         </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {features.map((feature, index) => {
                              const Icon = feature.icon;
                              return (
                                   <div
                                        key={index}
                                        className="group bg-gray-900/50 border border-gray-800 p-8 rounded-2xl hover:bg-gray-800/50 hover:border-blue-500/30 transition-all duration-300"
                                   >
                                        <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                                             <Icon className="text-blue-400" size={24} />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                        <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                                   </div>
                              );
                         })}
                    </div>
               </div>
          </section>
     );
}