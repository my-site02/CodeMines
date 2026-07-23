"use client";

import { useState, useEffect } from "react";
import { Sparkles, Copy, Check, Play, Settings2 } from "lucide-react";

type AnimationType = "morphing-wave" | "geometric-pulse" | "smooth-float" | "clean-expand";
type EasingType = "ease" | "linear" | "ease-in" | "ease-out" | "ease-in-out" | "cubic-bezier(0.68, -0.55, 0.265, 1.55)";

export default function CssAnimationBuilder() {
     const [animType, setAnimType] = useState<AnimationType>("morphing-wave");
     const [duration, setDuration] = useState<number>(3);
     const [easing, setEasing] = useState<EasingType>("ease-in-out");
     const [isCopied, setIsCopied] = useState(false);
     const [isPlaying, setIsPlaying] = useState(true);

     // Keyframe dictionaries mapping strictly to clean, geometric, and professional effects
     const keyframesMap: Record<AnimationType, string> = {
          "morphing-wave": `
@keyframes morphing-wave {
  0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
}`,
          "geometric-pulse": `
@keyframes geometric-pulse {
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(59, 130, 246, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
}`,
          "smooth-float": `
@keyframes smooth-float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
}`,
          "clean-expand": `
@keyframes clean-expand {
  0% { letter-spacing: normal; opacity: 1; }
  50% { letter-spacing: 4px; opacity: 0.8; }
  100% { letter-spacing: normal; opacity: 1; }
}`
     };

     const generatedCSS = `
.animated-element {
  animation: ${animType} ${duration}s ${easing} infinite;
}
${keyframesMap[animType]}
  `.trim();

     const handleCopy = () => {
          navigator.clipboard.writeText(generatedCSS);
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000);
     };

     return (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

               {/* Dynamic Style Injection for Preview */}
               <style>{isPlaying ? keyframesMap[animType] : ""}</style>

               {/* Input Controls */}
               <div className="lg:col-span-6 bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col gap-8">
                    <div className="flex items-center gap-3 mb-2">
                         <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                              <Settings2 size={20} />
                         </div>
                         <div>
                              <h2 className="text-2xl font-bold text-white">Animation Variables</h2>
                              <p className="text-sm text-gray-400">Configure your CSS micro-interaction.</p>
                         </div>
                    </div>

                    {/* Animation Type Selection */}
                    <div className="space-y-3">
                         <label className="text-gray-300 font-medium text-sm">Effect Type</label>
                         <div className="grid grid-cols-2 gap-3">
                              {[
                                   { id: "morphing-wave", label: "Morphing Wave" },
                                   { id: "geometric-pulse", label: "Geometric Pulse" },
                                   { id: "smooth-float", label: "Smooth Float" },
                                   { id: "clean-expand", label: "Clean Expand" }
                              ].map((type) => (
                                   <button
                                        key={type.id}
                                        onClick={() => setAnimType(type.id as AnimationType)}
                                        className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${animType === type.id
                                                  ? "bg-blue-600/20 border-blue-500/50 text-blue-400"
                                                  : "bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700"
                                             }`}
                                   >
                                        {type.label}
                                   </button>
                              ))}
                         </div>
                    </div>

                    {/* Duration Slider */}
                    <div className="space-y-4">
                         <div className="flex justify-between items-center">
                              <label className="text-gray-300 font-medium text-sm">Duration</label>
                              <span className="text-blue-400 font-mono bg-blue-500/10 px-2 py-1 rounded-md text-xs">{duration}s</span>
                         </div>
                         <input
                              type="range"
                              min="0.5" max="10" step="0.5"
                              value={duration}
                              onChange={(e) => setDuration(Number(e.target.value))}
                              className="w-full accent-blue-500 cursor-pointer"
                         />
                    </div>

                    {/* Easing Function */}
                    <div className="space-y-3">
                         <label className="text-gray-300 font-medium text-sm">Easing Curve</label>
                         <select
                              value={easing}
                              onChange={(e) => setEasing(e.target.value as EasingType)}
                              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 appearance-none cursor-pointer"
                         >
                              <option value="ease">Ease (Default)</option>
                              <option value="linear">Linear</option>
                              <option value="ease-in-out">Ease In Out</option>
                              <option value="cubic-bezier(0.68, -0.55, 0.265, 1.55)">Bouncy (Cubic Bezier)</option>
                         </select>
                    </div>
               </div>

               {/* Results & Preview Dashboard */}
               <div className="lg:col-span-6 flex flex-col gap-8">

                    {/* Live Preview Canvas */}
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 flex-grow flex items-center justify-center relative overflow-hidden min-h-[300px]">
                         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                         <button
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="absolute top-4 right-4 bg-gray-800/80 hover:bg-gray-700 text-gray-400 p-2 rounded-lg backdrop-blur-sm z-10 transition-colors"
                         >
                              <Play size={16} className={isPlaying ? "text-blue-400" : ""} />
                         </button>

                         {/* The Animated Element */}
                         <div
                              className="bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-xl flex items-center justify-center text-white font-bold tracking-widest z-0"
                              style={{
                                   width: "140px",
                                   height: "140px",
                                   animation: isPlaying ? `${animType} ${duration}s ${easing} infinite` : "none",
                              }}
                         >
                              {animType === "clean-expand" ? "CSS" : <Sparkles size={40} />}
                         </div>
                    </div>

                    {/* Code Output Block */}
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 relative group">
                         <div className="flex items-center justify-between mb-4">
                              <span className="text-xs text-gray-500 font-mono uppercase tracking-widest">Output.css</span>
                              <button
                                   onClick={handleCopy}
                                   className="flex items-center gap-1.5 text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors"
                              >
                                   {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                                   {isCopied ? "Copied!" : "Copy Code"}
                              </button>
                         </div>
                         <pre className="text-sm font-mono text-gray-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                              <code className="text-emerald-400">.animated-element</code> {"{"}
                              {"\n  "}animation: <span className="text-blue-400">{animType}</span> <span className="text-amber-400">{duration}s</span> <span className="text-purple-400">{easing}</span> infinite;
                              {"\n}\n\n"}
                              <span className="text-gray-400">{keyframesMap[animType]}</span>
                         </pre>
                    </div>

               </div>
          </div>
     );
}