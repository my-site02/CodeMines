"use client";

import { useState, useMemo } from "react";
import { BarChart3, TrendingUp, Users, DollarSign, AlertCircle, IndianRupee } from "lucide-react";

export default function SaasMetricsCalculator() {
     const [arpu, setArpu] = useState<number | "">(1500); // Average Revenue Per User
     const [margin, setMargin] = useState<number | "">(80); // Gross Margin %
     const [churn, setChurn] = useState<number | "">(5); // Monthly Churn Rate %
     const [cac, setCac] = useState<number | "">(4000); // Customer Acquisition Cost

     const metrics = useMemo(() => {
          if (!arpu || !margin || !churn || !cac) return null;

          const arpuNum = Number(arpu);
          const marginNum = Number(margin) / 100;
          const churnNum = Number(churn) / 100;
          const cacNum = Number(cac);

          if (churnNum <= 0) return null; // Prevent infinity

          // 1. Customer Lifetime (Months) = 1 / Monthly Churn
          const lifetimeMonths = 1 / churnNum;

          // 2. Lifetime Value (LTV) = ARPU * Gross Margin * Lifetime
          const ltv = arpuNum * marginNum * lifetimeMonths;

          // 3. LTV:CAC Ratio
          const ltvCacRatio = ltv / cacNum;

          // 4. CAC Payback Period (Months) = CAC / (ARPU * Gross Margin)
          const paybackPeriod = cacNum / (arpuNum * marginNum);

          // Health Assessment
          let healthStatus = "Poor";
          let healthColor = "text-rose-400";
          let healthBg = "bg-rose-500/10 border-rose-500/20";

          if (ltvCacRatio >= 3 && paybackPeriod <= 12) {
               healthStatus = "Excellent";
               healthColor = "text-emerald-400";
               healthBg = "bg-emerald-500/10 border-emerald-500/20";
          } else if (ltvCacRatio >= 1.5) {
               healthStatus = "Fair";
               healthColor = "text-amber-400";
               healthBg = "bg-amber-500/10 border-amber-500/20";
          }

          return {
               lifetimeMonths,
               ltv,
               ltvCacRatio,
               paybackPeriod,
               healthStatus,
               healthColor,
               healthBg
          };
     }, [arpu, margin, churn, cac]);

     return (
          <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">

               {/* Header Section */}
               <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                         <BarChart3 size={24} />
                    </div>
                    <div>
                         <h2 className="text-2xl font-bold text-white">SaaS Metrics & Unit Economics</h2>
                         <p className="text-sm text-gray-400">Calculate LTV, CAC, and Payback Periods to evaluate startup health.</p>
                    </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Column: Inputs */}
                    <div className="lg:col-span-4 bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col gap-5 sticky top-24">
                         <h3 className="text-white font-bold text-lg border-b border-gray-800/60 pb-3 flex items-center gap-2">
                              <DollarSign size={18} className="text-blue-400" /> Economics Data
                         </h3>

                         <div className="space-y-4">
                              <div>
                                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                                        ARPU (Monthly Avg Revenue Per User)
                                   </label>
                                   <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                             <IndianRupee size={14} className="text-gray-500" />
                                        </div>
                                        <input
                                             type="number"
                                             value={arpu}
                                             onChange={(e) => setArpu(e.target.value ? Number(e.target.value) : "")}
                                             className="w-full bg-gray-950 border border-gray-700 rounded-xl pl-8 pr-4 py-2.5 text-sm text-white font-mono outline-none focus:border-blue-500"
                                        />
                                   </div>
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                                        Gross Margin (%)
                                   </label>
                                   <div className="relative">
                                        <input
                                             type="number"
                                             value={margin}
                                             onChange={(e) => setMargin(e.target.value ? Number(e.target.value) : "")}
                                             className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono outline-none focus:border-blue-500"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-500 font-bold">
                                             %
                                        </div>
                                   </div>
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                                        Monthly Churn Rate (%)
                                   </label>
                                   <div className="relative">
                                        <input
                                             type="number"
                                             value={churn}
                                             onChange={(e) => setChurn(e.target.value ? Number(e.target.value) : "")}
                                             className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white font-mono outline-none focus:border-blue-500"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-500 font-bold">
                                             %
                                        </div>
                                   </div>
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                                        CAC (Customer Acquisition Cost)
                                   </label>
                                   <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                             <IndianRupee size={14} className="text-gray-500" />
                                        </div>
                                        <input
                                             type="number"
                                             value={cac}
                                             onChange={(e) => setCac(e.target.value ? Number(e.target.value) : "")}
                                             className="w-full bg-gray-950 border border-gray-700 rounded-xl pl-8 pr-4 py-2.5 text-sm text-white font-mono outline-none focus:border-blue-500"
                                        />
                                   </div>
                              </div>
                         </div>
                    </div>

                    {/* Right Column: Output & Visuals */}
                    <div className="lg:col-span-8 flex flex-col gap-6">

                         <div className="bg-[#0c121e] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                              {/* Geometric Accent */}
                              <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

                              <div className="flex items-center justify-between mb-8 border-b border-gray-800/60 pb-4">
                                   <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                        <TrendingUp size={18} className="text-blue-400" /> Health Dashboard
                                   </h3>
                                   {metrics && (
                                        <div className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${metrics.healthBg} ${metrics.healthColor}`}>
                                             {metrics.healthStatus} Economics
                                        </div>
                                   )}
                              </div>

                              {!metrics ? (
                                   <div className="text-center py-10 opacity-50">
                                        <AlertCircle size={32} className="mx-auto text-gray-600 mb-3" />
                                        <p className="text-sm text-gray-400 font-medium">Enter all metrics to calculate your unit economics.</p>
                                   </div>
                              ) : (
                                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                        {/* LTV:CAC Ratio (The Golden Metric) */}
                                        <div className="md:col-span-2 bg-gradient-to-br from-blue-950/40 to-gray-900 border border-blue-900/50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
                                             <div>
                                                  <span className="text-[11px] text-blue-400 font-bold uppercase tracking-widest block mb-1">LTV:CAC Ratio</span>
                                                  <h4 className="text-4xl font-extrabold text-white font-mono">{metrics.ltvCacRatio.toFixed(1)}x</h4>
                                                  <p className="text-xs text-gray-400 mt-2 max-w-xs">
                                                       The benchmark for a healthy SaaS is <strong>3.0x</strong>. This means you make 3x more from a customer than it costs to acquire them.
                                                  </p>
                                             </div>

                                             {/* Geometric Ratio Visualizer */}
                                             <div className="flex flex-col gap-2 w-full md:w-48 shrink-0">
                                                  <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase">
                                                       <span>CAC</span>
                                                       <span>LTV</span>
                                                  </div>
                                                  <div className="flex gap-1 h-8 w-full">
                                                       <div className="h-full bg-rose-500 rounded-l-md transition-all" style={{ flex: 1 }}></div>
                                                       <div className={`h-full rounded-r-md transition-all ${metrics.ltvCacRatio >= 3 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ flex: Math.min(metrics.ltvCacRatio, 6) }}></div>
                                                  </div>
                                             </div>
                                        </div>

                                        {/* Lifetime Value */}
                                        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-5 shadow-lg">
                                             <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Customer Lifetime Value (LTV)</span>
                                             <span className="text-2xl font-bold font-mono text-emerald-400">
                                                  ₹{metrics.ltv.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                                             </span>
                                             <p className="text-[10px] text-gray-500 mt-1">Expected profit over {metrics.lifetimeMonths.toFixed(1)} months</p>
                                        </div>

                                        {/* Payback Period */}
                                        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-5 shadow-lg">
                                             <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2">CAC Payback Period</span>
                                             <span className={`text-2xl font-bold font-mono ${metrics.paybackPeriod <= 12 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                                  {metrics.paybackPeriod.toFixed(1)} Months
                                             </span>
                                             <p className="text-[10px] text-gray-500 mt-1">Time to recover acquisition cost (Target: &lt;12m)</p>
                                        </div>

                                   </div>
                              )}
                         </div>

                         <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex items-start gap-4">
                              <Users size={20} className="text-blue-500 shrink-0 mt-0.5" />
                              <p className="text-xs text-gray-400 leading-relaxed">
                                   <strong className="text-gray-300">Analysis:</strong> If your LTV:CAC ratio is below 1, your business is burning money on every new customer. If it is above 5, you might be under-spending on marketing and missing out on aggressive growth opportunities.
                              </p>
                         </div>

                    </div>
               </div>
          </div>
     );
}