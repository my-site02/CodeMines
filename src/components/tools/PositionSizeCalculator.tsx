"use client";

import { useState, useMemo } from "react";
import { Calculator, ShieldAlert, Target, IndianRupee, PieChart, ShieldCheck, AlertTriangle } from "lucide-react";

export default function PositionSizeCalculator() {
     const [accountBalance, setAccountBalance] = useState<number | "">(100000);
     const [riskPercentage, setRiskPercentage] = useState<number | "">(2);
     const [entryPrice, setEntryPrice] = useState<number | "">(500);
     const [stopLoss, setStopLoss] = useState<number | "">(480);

     // Core Math Logic
     const results = useMemo(() => {
          if (!accountBalance || !riskPercentage || !entryPrice || !stopLoss || entryPrice === stopLoss) {
               return null;
          }

          const balance = Number(accountBalance);
          const riskPct = Number(riskPercentage);
          const entry = Number(entryPrice);
          const sl = Number(stopLoss);

          // Amount willing to lose on this specific trade
          const riskAmount = balance * (riskPct / 100);

          // Difference between Entry and Stop Loss per share
          const riskPerShare = Math.abs(entry - sl);

          // Max shares user can buy without exceeding their Risk Amount
          const positionSize = Math.floor(riskAmount / riskPerShare);

          // Total capital required to take the trade
          const totalCapitalRequired = positionSize * entry;

          // Position type
          const tradeType = entry > sl ? "Long (Buy)" : "Short (Sell)";

          return {
               riskAmount,
               riskPerShare,
               positionSize,
               totalCapitalRequired,
               tradeType,
               leverageWarning: totalCapitalRequired > balance
          };
     }, [accountBalance, riskPercentage, entryPrice, stopLoss]);

     return (
          <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">

               {/* Header Section */}
               <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                         <Calculator size={24} />
                    </div>
                    <div>
                         <h2 className="text-2xl font-bold text-white">Position Sizing & Risk Calculator</h2>
                         <p className="text-sm text-gray-400">Calculate exact trade quantities based on your strict risk limits.</p>
                    </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Column: Input Form */}
                    <div className="lg:col-span-5 bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col gap-6 sticky top-24">
                         <h3 className="text-white font-bold text-lg border-b border-gray-800/60 pb-3 flex items-center gap-2">
                              <ShieldCheck size={18} className="text-emerald-400" /> Account & Trade Details
                         </h3>

                         <div className="space-y-5">
                              {/* Account Size */}
                              <div>
                                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5 flex items-center gap-1">
                                        Total Account Capital
                                   </label>
                                   <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                             <IndianRupee size={16} className="text-gray-500" />
                                        </div>
                                        <input
                                             type="number"
                                             value={accountBalance}
                                             onChange={(e) => setAccountBalance(e.target.value ? Number(e.target.value) : "")}
                                             className="w-full bg-gray-950 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white font-mono outline-none focus:border-emerald-500 transition-colors"
                                        />
                                   </div>
                              </div>

                              {/* Risk Percentage */}
                              <div>
                                   <div className="flex justify-between items-center mb-1.5">
                                        <label className="text-xs font-bold text-gray-400 uppercase">
                                             Risk Per Trade (%)
                                        </label>
                                        <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                                             Max Rec: 2%
                                        </span>
                                   </div>
                                   <div className="relative">
                                        <input
                                             type="number"
                                             value={riskPercentage}
                                             onChange={(e) => setRiskPercentage(e.target.value ? Number(e.target.value) : "")}
                                             step="0.5"
                                             className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white font-mono outline-none focus:border-emerald-500 transition-colors"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-500 font-bold">
                                             %
                                        </div>
                                   </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-800/60">
                                   {/* Entry Price */}
                                   <div>
                                        <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                                             Entry Price
                                        </label>
                                        <div className="relative">
                                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                  <IndianRupee size={14} className="text-gray-500" />
                                             </div>
                                             <input
                                                  type="number"
                                                  value={entryPrice}
                                                  onChange={(e) => setEntryPrice(e.target.value ? Number(e.target.value) : "")}
                                                  className="w-full bg-gray-950 border border-gray-700 rounded-xl pl-8 pr-3 py-2.5 text-sm text-white font-mono outline-none focus:border-emerald-500 transition-colors"
                                             />
                                        </div>
                                   </div>

                                   {/* Stop Loss Price */}
                                   <div>
                                        <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                                             Stop Loss Price
                                        </label>
                                        <div className="relative">
                                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                  <IndianRupee size={14} className="text-gray-500" />
                                             </div>
                                             <input
                                                  type="number"
                                                  value={stopLoss}
                                                  onChange={(e) => setStopLoss(e.target.value ? Number(e.target.value) : "")}
                                                  className="w-full bg-gray-950 border border-gray-700 rounded-xl pl-8 pr-3 py-2.5 text-sm text-white font-mono outline-none focus:border-emerald-500 transition-colors"
                                             />
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>

                    {/* Right Column: Output & Visuals */}
                    <div className="lg:col-span-7 flex flex-col gap-6">

                         <div className="bg-[#0c121e] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                              {/* Geometric Accent */}
                              <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

                              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                                   <Target size={18} className="text-emerald-400" /> Mathematical Trade Plan
                              </h3>

                              {!results ? (
                                   <div className="bg-gray-950 border border-gray-800 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[250px]">
                                        <PieChart size={48} className="text-gray-700 mb-4" />
                                        <p className="text-gray-400 font-medium">Enter your account balance, risk %, entry, and stop loss to generate your trade plan.</p>
                                   </div>
                              ) : (
                                   <div className="flex flex-col gap-6">

                                        {/* Hero Result: Position Size */}
                                        <div className="bg-gradient-to-br from-emerald-950/40 to-gray-900 border border-emerald-900/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg">
                                             <span className="text-xs text-emerald-400 font-bold uppercase tracking-widest mb-2">
                                                  Optimal Position Size ({results.tradeType})
                                             </span>
                                             <div className="flex items-baseline gap-2">
                                                  <span className="text-5xl md:text-6xl font-extrabold text-white font-mono">
                                                       {results.positionSize.toLocaleString('en-IN')}
                                                  </span>
                                                  <span className="text-gray-400 font-bold">Shares / Qty</span>
                                             </div>
                                        </div>

                                        {/* Secondary Metrics */}
                                        <div className="grid grid-cols-2 gap-4">
                                             <div className="bg-gray-950 border border-gray-800 rounded-2xl p-5 shadow-lg">
                                                  <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Max Capital at Risk</span>
                                                  <span className="text-2xl font-bold font-mono text-rose-400">
                                                       ₹{results.riskAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                                                  </span>
                                                  <p className="text-[10px] text-gray-500 mt-1">If stop loss is hit</p>
                                             </div>

                                             <div className="bg-gray-950 border border-gray-800 rounded-2xl p-5 shadow-lg">
                                                  <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Total Capital Required</span>
                                                  <span className="text-2xl font-bold font-mono text-blue-400">
                                                       ₹{results.totalCapitalRequired.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                                                  </span>
                                                  <p className="text-[10px] text-gray-500 mt-1">To execute this trade</p>
                                             </div>
                                        </div>

                                        {/* Leverage Warning (If capital required exceeds account balance) */}
                                        {results.leverageWarning && (
                                             <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-3 items-start mt-2">
                                                  <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                                                  <div>
                                                       <h4 className="text-amber-400 font-bold text-sm mb-1">Leverage Required</h4>
                                                       <p className="text-xs text-gray-400 leading-relaxed">
                                                            The total capital required (₹{results.totalCapitalRequired.toLocaleString('en-IN')}) exceeds your account balance (₹{Number(accountBalance).toLocaleString('en-IN')}). You will need margin/leverage from your broker to take this exact position size.
                                                       </p>
                                                  </div>
                                             </div>
                                        )}
                                   </div>
                              )}
                         </div>

                         <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex items-start gap-4">
                              <ShieldAlert size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                              <p className="text-xs text-gray-400 leading-relaxed">
                                   <strong className="text-gray-300">Pro Tip:</strong> Professional traders rarely risk more than 1% to 2% of their total account capital on a single trade. By strictly following the optimal position size calculated above, you ensure that a string of losses won't wipe out your account.
                              </p>
                         </div>

                    </div>
               </div>
          </div>
     );
}