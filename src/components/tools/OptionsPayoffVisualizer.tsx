"use client";

import { useState, useMemo } from "react";
import { LineChart, Plus, Trash2, TrendingUp, Lock, ShieldAlert, Activity, IndianRupee } from "lucide-react";

type OptionType = "Call" | "Put";
type PositionType = "Long" | "Short";

interface OptionLeg {
     id: string;
     type: OptionType;
     position: PositionType;
     strike: number;
     premium: number;
     quantity: number; // Number of lots
}

export default function OptionsPayoffVisualizer() {
     // Defaulted to realistic Indian market figures
     const [underlyingPrice, setUnderlyingPrice] = useState<number>(24000);
     const [lotSize, setLotSize] = useState<number>(50); // Default Nifty lot size

     const [legs, setLegs] = useState<OptionLeg[]>([
          { id: "1", position: "Long", type: "Call", strike: 24000, premium: 150, quantity: 1 }
     ]);

     const [showPremiumModal, setShowPremiumModal] = useState(false);

     const addLeg = () => {
          if (legs.length >= 4) return;
          setLegs([...legs, {
               id: Math.random().toString(),
               position: "Long",
               type: "Call",
               strike: underlyingPrice,
               premium: 100,
               quantity: 1
          }]);
     };

     const removeLeg = (id: string) => {
          setLegs(legs.filter(leg => leg.id !== id));
     };

     const updateLeg = (id: string, field: keyof OptionLeg, value: any) => {
          setLegs(legs.map(leg => leg.id === id ? { ...leg, [field]: value } : leg));
     };

     // Core Financial Math
     const calculatePnL = (priceAtExpiry: number) => {
          return legs.reduce((totalPnL, leg) => {
               let intrinsicValue = 0;

               if (leg.type === "Call") {
                    intrinsicValue = Math.max(0, priceAtExpiry - leg.strike);
               } else if (leg.type === "Put") {
                    intrinsicValue = Math.max(0, leg.strike - priceAtExpiry);
               }

               const legPnL = leg.position === "Long"
                    ? intrinsicValue - leg.premium
                    : leg.premium - intrinsicValue;

               // Multiply by number of lots AND the dynamic lot size (e.g., 15, 25, 50)
               return totalPnL + (legPnL * leg.quantity * lotSize);
          }, 0);
     };

     // Generate Data Points for the SVG Chart
     const chartData = useMemo(() => {
          const minStrike = Math.min(...legs.map(l => l.strike), underlyingPrice) * 0.95;
          const maxStrike = Math.max(...legs.map(l => l.strike), underlyingPrice) * 1.05;
          const range = maxStrike - minStrike;
          const step = range / 100;

          const points = [];
          let minPnL = 0;
          let maxPnL = 0;

          for (let p = minStrike; p <= maxStrike; p += step) {
               const pnl = calculatePnL(p);
               if (pnl < minPnL) minPnL = pnl;
               if (pnl > maxPnL) maxPnL = pnl;
               points.push({ price: p, pnl });
          }

          return { points, minPnL, maxPnL, minStrike, maxStrike };
     }, [legs, underlyingPrice, lotSize]);

     // Dynamic Chart Dimensions
     const chartHeight = 300;
     const chartWidth = 800;

     // SVG Coordinate Mapper
     const getX = (price: number) => ((price - chartData.minStrike) / (chartData.maxStrike - chartData.minStrike)) * chartWidth;
     const getY = (pnl: number) => {
          const range = (chartData.maxPnL === chartData.minPnL) ? 1 : chartData.maxPnL - chartData.minPnL;
          return chartHeight - (((pnl - chartData.minPnL) / range) * chartHeight);
     };

     const zeroLineY = getY(0);

     const pathD = chartData.points.map((pt, i) =>
          `${i === 0 ? 'M' : 'L'} ${getX(pt.price)},${getY(pt.pnl)}`
     ).join(" ");

     return (
          <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">

               {/* Header Section */}
               <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                         <TrendingUp size={24} />
                    </div>
                    <div>
                         <div className="flex items-center gap-3">
                              <h2 className="text-2xl font-bold text-white">Options Payoff Visualizer</h2>
                              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold px-2 py-0.5 rounded-full">
                                   🟡 Freemium
                              </span>
                         </div>
                         <p className="text-sm text-gray-400">Map out complex derivatives strategies and calculate max risk/reward.</p>
                    </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Column: Strategy Builder */}
                    <div className="lg:col-span-5 flex flex-col gap-6">

                         <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl">
                              <div className="flex flex-wrap items-center justify-between border-b border-gray-800/60 pb-4 mb-4 gap-4">
                                   <h3 className="text-white font-bold flex items-center gap-2">
                                        <LineChart size={18} className="text-emerald-400" /> Strategy Builder
                                   </h3>

                                   <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                             <label className="text-[10px] text-gray-500 font-bold uppercase">Spot Price</label>
                                             <div className="flex items-center bg-gray-950 border border-gray-700 rounded-lg px-2 py-1">
                                                  <IndianRupee size={12} className="text-gray-500" />
                                                  <input
                                                       type="number"
                                                       value={underlyingPrice}
                                                       onChange={(e) => setUnderlyingPrice(Number(e.target.value) || 0)}
                                                       className="w-14 bg-transparent text-white font-mono text-sm outline-none text-right"
                                                  />
                                             </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                             <label className="text-[10px] text-gray-500 font-bold uppercase">Lot Size</label>
                                             <div className="flex items-center bg-gray-950 border border-gray-700 rounded-lg px-2 py-1">
                                                  <input
                                                       type="number"
                                                       value={lotSize}
                                                       onChange={(e) => setLotSize(Number(e.target.value) || 0)}
                                                       className="w-10 bg-transparent text-white font-mono text-sm outline-none text-right"
                                                  />
                                             </div>
                                        </div>
                                   </div>

                              </div>

                              <div className="space-y-4">
                                   {legs.map((leg, index) => (
                                        <div key={leg.id} className="bg-gray-950 border border-gray-800 rounded-2xl p-4 relative group">
                                             <div className="flex items-center justify-between mb-3">
                                                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Leg {index + 1}</span>
                                                  <button
                                                       onClick={() => removeLeg(leg.id)}
                                                       disabled={legs.length === 1}
                                                       className="text-gray-600 hover:text-rose-400 disabled:opacity-30 transition-colors"
                                                  >
                                                       <Trash2 size={16} />
                                                  </button>
                                             </div>

                                             <div className="grid grid-cols-2 gap-3 mb-3">
                                                  <select
                                                       value={leg.position}
                                                       onChange={(e) => updateLeg(leg.id, "position", e.target.value)}
                                                       className={`bg-gray-900 border rounded-xl px-3 py-2 text-sm font-bold outline-none appearance-none ${leg.position === 'Long' ? 'border-emerald-500/50 text-emerald-400' : 'border-rose-500/50 text-rose-400'}`}
                                                  >
                                                       <option value="Long">Long (Buy)</option>
                                                       <option value="Short">Short (Sell)</option>
                                                  </select>

                                                  <select
                                                       value={leg.type}
                                                       onChange={(e) => updateLeg(leg.id, "type", e.target.value)}
                                                       className="bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none appearance-none"
                                                  >
                                                       <option value="Call">Call Option</option>
                                                       <option value="Put">Put Option</option>
                                                  </select>
                                             </div>

                                             <div className="grid grid-cols-3 gap-3">
                                                  <div>
                                                       <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Strike (₹)</label>
                                                       <input
                                                            type="number"
                                                            value={leg.strike}
                                                            onChange={(e) => updateLeg(leg.id, "strike", Number(e.target.value))}
                                                            className="w-full bg-gray-900 border border-gray-800 rounded-lg px-2 py-1.5 text-sm font-mono text-white outline-none focus:border-emerald-500"
                                                       />
                                                  </div>
                                                  <div>
                                                       <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Premium (₹)</label>
                                                       <input
                                                            type="number"
                                                            value={leg.premium}
                                                            onChange={(e) => updateLeg(leg.id, "premium", Number(e.target.value))}
                                                            className="w-full bg-gray-900 border border-gray-800 rounded-lg px-2 py-1.5 text-sm font-mono text-white outline-none focus:border-emerald-500"
                                                       />
                                                  </div>
                                                  <div>
                                                       <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Lots</label>
                                                       <input
                                                            type="number"
                                                            value={leg.quantity}
                                                            onChange={(e) => updateLeg(leg.id, "quantity", Number(e.target.value))}
                                                            min="1"
                                                            className="w-full bg-gray-900 border border-gray-800 rounded-lg px-2 py-1.5 text-sm font-mono text-white outline-none focus:border-emerald-500"
                                                       />
                                                  </div>
                                             </div>
                                        </div>
                                   ))}
                              </div>

                              <button
                                   onClick={addLeg}
                                   disabled={legs.length >= 4}
                                   className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all text-sm border border-gray-700"
                              >
                                   <Plus size={16} /> Add Strategy Leg
                              </button>
                         </div>

                         {/* Premium Upsell for Live Data */}
                         <div className="bg-gradient-to-br from-emerald-950/40 to-gray-900 border border-emerald-900/50 rounded-3xl p-6 relative overflow-hidden">
                              <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                                   <Lock size={16} className="text-emerald-400" /> Real-Time Greeks API
                              </h4>
                              <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                                   Connect to live market data feeds to automatically pull spot prices, IV crush models, and real-time Delta/Gamma calculations.
                              </p>
                              <button
                                   onClick={() => setShowPremiumModal(true)}
                                   className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 py-2.5 rounded-xl text-sm font-bold transition-all"
                              >
                                   Connect Broker API
                              </button>
                         </div>

                    </div>

                    {/* Right Column: Chart & Analytics */}
                    <div className="lg:col-span-7 flex flex-col gap-6">

                         <div className="bg-[#0c121e] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl">
                              <div className="flex items-center justify-between mb-8">
                                   <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                        <Activity size={18} className="text-gray-400" /> P&L at Expiration
                                   </h3>
                                   <div className="flex gap-4">
                                        <div className="text-right">
                                             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Max Profit</p>
                                             <p className="text-emerald-400 font-mono font-bold text-sm">
                                                  {chartData.maxPnL > 10000000 ? "Unlimited" : `₹${chartData.maxPnL.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
                                             </p>
                                        </div>
                                        <div className="w-px bg-gray-800 h-8"></div>
                                        <div className="text-right">
                                             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Max Risk</p>
                                             <p className="text-rose-400 font-mono font-bold text-sm">
                                                  {chartData.minPnL < -10000000 ? "Unlimited" : `₹${Math.abs(chartData.minPnL).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
                                             </p>
                                        </div>
                                   </div>
                              </div>

                              {/* Custom SVG Chart */}
                              <div className="relative w-full aspect-[2/1] bg-gray-950 border border-gray-800 rounded-xl overflow-hidden">
                                   <svg
                                        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                                        className="w-full h-full overflow-visible"
                                        preserveAspectRatio="none"
                                   >
                                        {/* Background Grid Lines */}
                                        <line x1="0" y1="25%" x2="100%" y2="25%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                                        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                                        <line x1="0" y1="75%" x2="100%" y2="75%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />

                                        <line x1="25%" y1="0" x2="25%" y2="100%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                                        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                                        <line x1="75%" y1="0" x2="75%" y2="100%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />

                                        {/* Zero Line (Breakeven) */}
                                        <line
                                             x1="0" y1={zeroLineY}
                                             x2={chartWidth} y2={zeroLineY}
                                             stroke="rgba(255,255,255,0.2)"
                                             strokeWidth="2"
                                             strokeDasharray="4 4"
                                        />

                                        {/* Current Price Marker */}
                                        <line
                                             x1={getX(underlyingPrice)} y1="0"
                                             x2={getX(underlyingPrice)} y2={chartHeight}
                                             stroke="rgba(59, 130, 246, 0.4)"
                                             strokeWidth="2"
                                        />

                                        {/* P&L Path */}
                                        <path
                                             d={pathD}
                                             fill="none"
                                             stroke="#10b981"
                                             strokeWidth="3"
                                             vectorEffect="non-scaling-stroke"
                                        />

                                        <clipPath id="profit-clip">
                                             <rect x="0" y="0" width={chartWidth} height={zeroLineY} />
                                        </clipPath>
                                        <path
                                             d={`${pathD} L ${chartWidth},${zeroLineY} L 0,${zeroLineY} Z`}
                                             fill="rgba(16, 185, 129, 0.1)"
                                             clipPath="url(#profit-clip)"
                                        />

                                        <clipPath id="loss-clip">
                                             <rect x="0" y={zeroLineY} width={chartWidth} height={chartHeight - zeroLineY} />
                                        </clipPath>
                                        <path
                                             d={`${pathD} L ${chartWidth},${zeroLineY} L 0,${zeroLineY} Z`}
                                             fill="rgba(244, 63, 94, 0.1)"
                                             clipPath="url(#loss-clip)"
                                        />
                                   </svg>

                                   {/* Chart Overlay Labels */}
                                   <div className="absolute top-3 right-4 flex items-center gap-2">
                                        <span className="flex items-center gap-1 text-[10px] text-gray-500 uppercase font-bold">
                                             <span className="w-2 h-2 rounded-full bg-blue-500/50"></span> Spot
                                        </span>
                                        <span className="flex items-center gap-1 text-[10px] text-gray-500 uppercase font-bold">
                                             <span className="w-2 h-2 rounded-full bg-emerald-500/50"></span> P&L
                                        </span>
                                   </div>
                              </div>

                              {/* X-Axis Labels */}
                              <div className="flex justify-between mt-3 text-[10px] font-mono text-gray-500 px-1">
                                   <span>₹{chartData.minStrike.toFixed(0)}</span>
                                   <span>₹{underlyingPrice.toFixed(0)} (Spot)</span>
                                   <span>₹{chartData.maxStrike.toFixed(0)}</span>
                              </div>
                         </div>

                         <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex items-start gap-4">
                              <ShieldAlert size={20} className="text-amber-500 shrink-0 mt-0.5" />
                              <p className="text-xs text-gray-400 leading-relaxed">
                                   <strong className="text-gray-300">Disclaimer:</strong> This payoff visualizer calculates hypothetical profit and loss strictly at expiration. It does not account for early assignment risks, liquidity constraints, dynamic implied volatility (IV crush), or brokerage commissions.
                              </p>
                         </div>

                    </div>
               </div>

               {/* Mock Premium Upgrade Modal */}
               {showPremiumModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                         <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center relative">
                              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-emerald-500/20">
                                   <Activity size={32} />
                              </div>
                              <h2 className="text-2xl font-bold text-white mb-2">Live Market Data API</h2>
                              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                   Upgrade to Premium to instantly connect standard broker APIs for real-time options chain data, IV metrics, and automated leg construction.
                              </p>
                              <div className="flex flex-col gap-3">
                                   <button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg">
                                        View Premium Plans
                                   </button>
                                   <button
                                        onClick={() => setShowPremiumModal(false)}
                                        className="text-gray-500 hover:text-white text-sm font-medium py-2 transition-colors"
                                   >
                                        Cancel
                                   </button>
                              </div>
                         </div>
                    </div>
               )}

          </div>
     );
}