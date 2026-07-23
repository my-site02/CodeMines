"use client";

import { useState, useEffect } from "react";
import { Calculator, TrendingUp, IndianRupee, ArrowUpRight } from "lucide-react";

export default function StepUpSipCalculator() {
     const [initialMonthlyInvestment, setInitialMonthlyInvestment] = useState<number>(5000);
     const [annualStepUp, setAnnualStepUp] = useState<number>(10);
     const [expectedReturn, setExpectedReturn] = useState<number>(12);
     const [timePeriod, setTimePeriod] = useState<number>(10);

     const [investedAmount, setInvestedAmount] = useState<number>(0);
     const [estimatedReturns, setEstimatedReturns] = useState<number>(0);
     const [totalValue, setTotalValue] = useState<number>(0);

     // Iterative Step-Up Calculation Logic
     useEffect(() => {
          let currentTotalInvested = 0;
          let futureValue = 0;
          let currentSIP = initialMonthlyInvestment;
          const monthlyRate = expectedReturn / 12 / 100;

          if (initialMonthlyInvestment > 0 && expectedReturn > 0 && timePeriod > 0) {
               for (let year = 1; year <= timePeriod; year++) {
                    for (let month = 1; month <= 12; month++) {
                         currentTotalInvested += currentSIP;
                         // Compounding at the beginning of the month (Annuity Due)
                         futureValue = (futureValue + currentSIP) * (1 + monthlyRate);
                    }
                    // Apply the annual step-up percentage at the end of each year
                    currentSIP = currentSIP * (1 + (annualStepUp / 100));
               }

               setInvestedAmount(currentTotalInvested);
               setTotalValue(futureValue);
               setEstimatedReturns(futureValue - currentTotalInvested);
          } else {
               setInvestedAmount(0);
               setEstimatedReturns(0);
               setTotalValue(0);
          }
     }, [initialMonthlyInvestment, annualStepUp, expectedReturn, timePeriod]);

     // Currency formatter
     const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat("en-IN", {
               style: "currency",
               currency: "INR",
               maximumFractionDigits: 0,
          }).format(amount);
     };

     const returnPercentage = totalValue > 0 ? (estimatedReturns / totalValue) * 100 : 0;
     const investedPercentage = totalValue > 0 ? (investedAmount / totalValue) * 100 : 0;

     return (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

               {/* Input Controls */}
               <div className="lg:col-span-7 bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl">
                    <div className="flex items-center gap-3 mb-8">
                         <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                              <ArrowUpRight size={20} />
                         </div>
                         <div>
                              <h2 className="text-2xl font-bold text-white">Step-Up SIP Parameters</h2>
                              <p className="text-sm text-gray-400">Increase your investment annually.</p>
                         </div>
                    </div>

                    <div className="space-y-8">
                         {/* Initial Monthly Investment */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Initial Monthly Investment</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-gray-700">
                                        <IndianRupee size={16} className="text-gray-400 mr-2" />
                                        <input
                                             type="number"
                                             value={initialMonthlyInvestment}
                                             onChange={(e) => setInitialMonthlyInvestment(Number(e.target.value))}
                                             className="bg-transparent text-white font-mono outline-none w-24 text-right"
                                             min="500"
                                        />
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="500" max="100000" step="500"
                                   value={initialMonthlyInvestment}
                                   onChange={(e) => setInitialMonthlyInvestment(Number(e.target.value))}
                                   className="w-full accent-blue-500 cursor-pointer"
                              />
                         </div>

                         {/* Annual Step-Up Percentage */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Annual Step-Up</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-emerald-500/30 ring-1 ring-emerald-500/20">
                                        <input
                                             type="number"
                                             value={annualStepUp}
                                             onChange={(e) => setAnnualStepUp(Number(e.target.value))}
                                             className="bg-transparent text-emerald-400 font-bold font-mono outline-none w-16 text-right"
                                             min="0" max="50"
                                        />
                                        <span className="text-emerald-400 ml-2">%</span>
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="0" max="50" step="1"
                                   value={annualStepUp}
                                   onChange={(e) => setAnnualStepUp(Number(e.target.value))}
                                   className="w-full accent-emerald-500 cursor-pointer"
                              />
                         </div>

                         {/* Expected Return Rate */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Expected Return Rate (p.a)</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-gray-700">
                                        <input
                                             type="number"
                                             value={expectedReturn}
                                             onChange={(e) => setExpectedReturn(Number(e.target.value))}
                                             className="bg-transparent text-white font-mono outline-none w-16 text-right"
                                             min="1" max="30"
                                        />
                                        <span className="text-gray-400 ml-2">%</span>
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="1" max="30" step="0.5"
                                   value={expectedReturn}
                                   onChange={(e) => setExpectedReturn(Number(e.target.value))}
                                   className="w-full accent-purple-500 cursor-pointer"
                              />
                         </div>

                         {/* Time Period */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Time Period</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-gray-700">
                                        <input
                                             type="number"
                                             value={timePeriod}
                                             onChange={(e) => setTimePeriod(Number(e.target.value))}
                                             className="bg-transparent text-white font-mono outline-none w-16 text-right"
                                             min="1" max="40"
                                        />
                                        <span className="text-gray-400 ml-2">Yr</span>
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="1" max="40" step="1"
                                   value={timePeriod}
                                   onChange={(e) => setTimePeriod(Number(e.target.value))}
                                   className="w-full accent-amber-500 cursor-pointer"
                              />
                         </div>
                    </div>
               </div>

               {/* Results Dashboard */}
               <div className="lg:col-span-5 bg-gradient-to-br from-gray-900 to-[#0c121e] border border-gray-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between backdrop-blur-md relative overflow-hidden">

                    {/* Decorative background circle */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div>
                         <h3 className="text-gray-400 font-medium mb-2 flex items-center gap-2">
                              <TrendingUp size={16} className="text-emerald-400" /> Total Wealth Generated
                         </h3>
                         <div className="text-4xl md:text-5xl font-extrabold text-white mb-8 font-mono">
                              {formatCurrency(totalValue)}
                         </div>

                         <div className="space-y-4 mb-8">
                              <div className="flex justify-between items-center pb-4 border-b border-gray-800/50">
                                   <span className="text-gray-400">Total Invested</span>
                                   <span className="text-gray-300 font-mono font-medium">{formatCurrency(investedAmount)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                   <span className="text-gray-400">Est. Returns</span>
                                   <span className="text-emerald-400 font-mono font-medium">{formatCurrency(estimatedReturns)}</span>
                              </div>
                         </div>
                    </div>

                    {/* Visual Composition Bar */}
                    <div>
                         <div className="flex items-center justify-between text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
                              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Invested ({investedPercentage.toFixed(1)}%)</span>
                              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Returns ({returnPercentage.toFixed(1)}%)</span>
                         </div>
                         <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden flex">
                              <div
                                   className="h-full bg-blue-500 transition-all duration-500 ease-out"
                                   style={{ width: `${investedPercentage}%` }}
                              ></div>
                              <div
                                   className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                                   style={{ width: `${returnPercentage}%` }}
                              ></div>
                         </div>
                    </div>

               </div>
          </div>
     );
}