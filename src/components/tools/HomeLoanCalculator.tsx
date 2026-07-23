"use client";

import { useState, useEffect } from "react";
import { Calculator, TrendingUp, IndianRupee, Home } from "lucide-react";

export default function HomeLoanCalculator() {
     const [propertyValue, setPropertyValue] = useState<number>(5000000);
     const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
     const [interestRate, setInterestRate] = useState<number>(8.5);
     const [tenureYears, setTenureYears] = useState<number>(20);

     const [downPaymentAmount, setDownPaymentAmount] = useState<number>(0);
     const [loanAmount, setLoanAmount] = useState<number>(0);
     const [monthlyEmi, setMonthlyEmi] = useState<number>(0);
     const [totalInterest, setTotalInterest] = useState<number>(0);
     const [totalPayment, setTotalPayment] = useState<number>(0);

     // Home Loan Calculation Logic
     useEffect(() => {
          const downPayment = (propertyValue * downPaymentPercent) / 100;
          const principal = propertyValue - downPayment;
          const r = interestRate / 12 / 100;
          const n = tenureYears * 12;

          setDownPaymentAmount(downPayment);
          setLoanAmount(principal);

          if (principal > 0 && interestRate > 0 && tenureYears > 0) {
               const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
               const payment = emi * n;
               const interest = payment - principal;

               setMonthlyEmi(emi);
               setTotalPayment(payment);
               setTotalInterest(interest);
          } else {
               setMonthlyEmi(0);
               setTotalPayment(0);
               setTotalInterest(0);
          }
     }, [propertyValue, downPaymentPercent, interestRate, tenureYears]);

     // Currency formatter
     const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat("en-IN", {
               style: "currency",
               currency: "INR",
               maximumFractionDigits: 0,
          }).format(amount);
     };

     const downPaymentShare = propertyValue > 0 ? (downPaymentAmount / propertyValue) * 100 : 0;
     const loanShare = propertyValue > 0 ? (loanAmount / propertyValue) * 100 : 0;

     return (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

               {/* Input Controls */}
               <div className="lg:col-span-7 bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl">
                    <div className="flex items-center gap-3 mb-8">
                         <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                              <Home size={20} />
                         </div>
                         <div>
                              <h2 className="text-2xl font-bold text-white">Property & Loan Parameters</h2>
                              <p className="text-sm text-gray-400">Plan your real estate financing.</p>
                         </div>
                    </div>

                    <div className="space-y-8">
                         {/* Property Value */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Property Value</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-gray-700">
                                        <IndianRupee size={16} className="text-gray-400 mr-2" />
                                        <input
                                             type="number"
                                             value={propertyValue}
                                             onChange={(e) => setPropertyValue(Number(e.target.value))}
                                             className="bg-transparent text-white font-mono outline-none w-32 text-right"
                                             min="500000"
                                        />
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="1000000" max="30000000" step="100000"
                                   value={propertyValue}
                                   onChange={(e) => setPropertyValue(Number(e.target.value))}
                                   className="w-full accent-indigo-500 cursor-pointer"
                              />
                         </div>

                         {/* Down Payment Percentage */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Down Payment ({downPaymentPercent}%)</label>
                                   <span className="text-emerald-400 font-mono font-bold text-sm">{formatCurrency(downPaymentAmount)}</span>
                              </div>
                              <input
                                   type="range"
                                   min="10" max="80" step="5"
                                   value={downPaymentPercent}
                                   onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                                   className="w-full accent-emerald-500 cursor-pointer"
                              />
                         </div>

                         {/* Interest Rate */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Interest Rate (p.a)</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-gray-700">
                                        <input
                                             type="number"
                                             value={interestRate}
                                             onChange={(e) => setInterestRate(Number(e.target.value))}
                                             className="bg-transparent text-white font-mono outline-none w-16 text-right"
                                             min="1" max="25"
                                             step="0.1"
                                        />
                                        <span className="text-gray-400 ml-2">%</span>
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="1" max="20" step="0.25"
                                   value={interestRate}
                                   onChange={(e) => setInterestRate(Number(e.target.value))}
                                   className="w-full accent-blue-500 cursor-pointer"
                              />
                         </div>

                         {/* Loan Tenure */}
                         <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                   <label className="text-gray-300 font-medium">Loan Tenure</label>
                                   <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 border border-gray-700">
                                        <input
                                             type="number"
                                             value={tenureYears}
                                             onChange={(e) => setTenureYears(Number(e.target.value))}
                                             className="bg-transparent text-white font-mono outline-none w-16 text-right"
                                             min="1" max="30"
                                        />
                                        <span className="text-gray-400 ml-2">Yr</span>
                                   </div>
                              </div>
                              <input
                                   type="range"
                                   min="1" max="30" step="1"
                                   value={tenureYears}
                                   onChange={(e) => setTenureYears(Number(e.target.value))}
                                   className="w-full accent-purple-500 cursor-pointer"
                              />
                         </div>
                    </div>
               </div>

               {/* Results Dashboard */}
               <div className="lg:col-span-5 bg-gradient-to-br from-gray-900 to-[#101026] border border-gray-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between backdrop-blur-md relative overflow-hidden">

                    {/* Decorative background glow */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div>
                         <h3 className="text-gray-400 font-medium mb-2 flex items-center gap-2">
                              <TrendingUp size={16} className="text-indigo-400" /> Monthly Home Loan EMI
                         </h3>
                         <div className="text-4xl md:text-5xl font-extrabold text-white mb-8 font-mono">
                              {formatCurrency(monthlyEmi)}
                         </div>

                         <div className="space-y-4 mb-8">
                              <div className="flex justify-between items-center pb-4 border-b border-gray-800/50">
                                   <span className="text-gray-400">Loan Amount</span>
                                   <span className="text-gray-300 font-mono font-medium">{formatCurrency(loanAmount)}</span>
                              </div>
                              <div className="flex justify-between items-center pb-4 border-b border-gray-800/50">
                                   <span className="text-gray-400">Total Interest</span>
                                   <span className="text-amber-400 font-mono font-medium">{formatCurrency(totalInterest)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                   <span className="text-gray-400">Total Cost (Principal + Interest)</span>
                                   <span className="text-white font-mono font-medium">{formatCurrency(loanAmount + totalInterest)}</span>
                              </div>
                         </div>
                    </div>

                    {/* Visual Composition Bar */}
                    <div>
                         <div className="flex items-center justify-between text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
                              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Down Payment ({downPaymentShare.toFixed(1)}%)</span>
                              <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> Loan ({loanShare.toFixed(1)}%)</span>
                         </div>
                         <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden flex">
                              <div
                                   className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                                   style={{ width: `${downPaymentShare}%` }}
                              ></div>
                              <div
                                   className="h-full bg-indigo-500 transition-all duration-500 ease-out"
                                   style={{ width: `${loanShare}%` }}
                              ></div>
                         </div>
                    </div>

               </div>
          </div>
     );
}