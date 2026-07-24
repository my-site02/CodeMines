"use client";

import { useState, useMemo } from "react";
import { BookOpen, TrendingUp, TrendingDown, Plus, Trash2, Activity, PieChart, IndianRupee, Target } from "lucide-react";

type TradeType = "Long" | "Short";

interface Trade {
     id: string;
     date: string;
     ticker: string;
     type: TradeType;
     entryPrice: number;
     exitPrice: number;
     quantity: number;
     setup: string;
}

export default function TradeJournalAnalyzer() {
     // Pre-filled with some mock data to show the equity curve immediately
     const [trades, setTrades] = useState<Trade[]>([
          { id: "1", date: "2026-07-20", ticker: "NIFTY", type: "Long", entryPrice: 24000, exitPrice: 24150, quantity: 50, setup: "Breakout" },
          { id: "2", date: "2026-07-21", ticker: "BANKNIFTY", type: "Short", entryPrice: 52000, exitPrice: 52100, quantity: 15, setup: "Rejection" },
          { id: "3", date: "2026-07-22", ticker: "RELIANCE", type: "Long", entryPrice: 3100, exitPrice: 3180, quantity: 100, setup: "Moving Average" },
          { id: "4", date: "2026-07-23", ticker: "NIFTY", type: "Long", entryPrice: 24200, exitPrice: 24150, quantity: 50, setup: "Pullback" },
          { id: "5", date: "2026-07-24", ticker: "HDFCBANK", type: "Short", entryPrice: 1650, exitPrice: 1610, quantity: 200, setup: "Support Breakdown" },
     ]);

     // Form State
     const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);
     const [ticker, setTicker] = useState<string>("NIFTY");
     const [type, setType] = useState<TradeType>("Long");
     const [entryPrice, setEntryPrice] = useState<number | "">("");
     const [exitPrice, setExitPrice] = useState<number | "">("");
     const [quantity, setQuantity] = useState<number | "">(50);
     const [setup, setSetup] = useState<string>("Breakout");

     const addTrade = () => {
          if (entryPrice === "" || exitPrice === "" || quantity === "") return;

          const newTrade: Trade = {
               id: Math.random().toString(),
               date,
               ticker: ticker.toUpperCase(),
               type,
               entryPrice: Number(entryPrice),
               exitPrice: Number(exitPrice),
               quantity: Number(quantity),
               setup
          };

          // Sort by date ascending
          const updatedTrades = [...trades, newTrade].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
          setTrades(updatedTrades);

          // Reset basic form fields
          setEntryPrice("");
          setExitPrice("");
     };

     const removeTrade = (id: string) => {
          setTrades(trades.filter(t => t.id !== id));
     };

     // Complex Analytics Engine
     const stats = useMemo(() => {
          let totalPnL = 0;
          let winningTrades = 0;
          let losingTrades = 0;
          let grossProfit = 0;
          let grossLoss = 0;

          const equityCurveData = [{ tradeNum: 0, cumulativePnL: 0 }];

          trades.forEach((trade, index) => {
               const pnlPerShare = trade.type === "Long"
                    ? trade.exitPrice - trade.entryPrice
                    : trade.entryPrice - trade.exitPrice;

               const tradePnL = pnlPerShare * trade.quantity;
               totalPnL += tradePnL;

               equityCurveData.push({ tradeNum: index + 1, cumulativePnL: totalPnL });

               if (tradePnL > 0) {
                    winningTrades++;
                    grossProfit += tradePnL;
               } else if (tradePnL < 0) {
                    losingTrades++;
                    grossLoss += Math.abs(tradePnL);
               }
          });

          const totalTrades = winningTrades + losingTrades;
          const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
          const avgWin = winningTrades > 0 ? grossProfit / winningTrades : 0;
          const avgLoss = losingTrades > 0 ? grossLoss / losingTrades : 0;
          const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : (grossProfit > 0 ? 99 : 0);
          const riskReward = avgLoss > 0 ? avgWin / avgLoss : 0;

          return { totalPnL, winRate, avgWin, avgLoss, profitFactor, riskReward, totalTrades, equityCurveData };
     }, [trades]);

     // SVG Equity Curve Calculation
     const chartHeight = 250;
     const chartWidth = 800;

     const equityPathD = useMemo(() => {
          if (stats.equityCurveData.length <= 1) return "";

          const maxPnL = Math.max(...stats.equityCurveData.map(d => d.cumulativePnL), 1000);
          const minPnL = Math.min(...stats.equityCurveData.map(d => d.cumulativePnL), -1000);
          const rangeY = (maxPnL - minPnL) || 1;
          const rangeX = stats.equityCurveData.length - 1;

          return stats.equityCurveData.map((pt, i) => {
               const x = (i / rangeX) * chartWidth;
               const y = chartHeight - (((pt.cumulativePnL - minPnL) / rangeY) * chartHeight);
               return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
          }).join(" ");
     }, [stats.equityCurveData]);

     const zeroLineY = useMemo(() => {
          if (stats.equityCurveData.length <= 1) return chartHeight / 2;
          const maxPnL = Math.max(...stats.equityCurveData.map(d => d.cumulativePnL), 1000);
          const minPnL = Math.min(...stats.equityCurveData.map(d => d.cumulativePnL), -1000);
          const rangeY = (maxPnL - minPnL) || 1;
          return chartHeight - (((0 - minPnL) / rangeY) * chartHeight);
     }, [stats.equityCurveData]);

     return (
          <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">

               {/* Header Section */}
               <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                         <BookOpen size={24} />
                    </div>
                    <div>
                         <h2 className="text-2xl font-bold text-white">Trade Journal & Analyzer</h2>
                         <p className="text-sm text-gray-400">Log trades, analyze your win rate, and visualize your equity curve.</p>
                    </div>
               </div>

               {/* Top Stat Cards */}
               <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
                         <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Net P&L</span>
                         <span className={`text-2xl font-bold font-mono ${stats.totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {stats.totalPnL >= 0 ? '+' : ''}₹{stats.totalPnL.toLocaleString('en-IN')}
                         </span>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
                         <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2 flex items-center gap-1"><PieChart size={12} /> Win Rate</span>
                         <span className="text-2xl font-bold text-white">{stats.winRate.toFixed(1)}%</span>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
                         <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2 flex items-center gap-1"><Target size={12} /> Profit Factor</span>
                         <span className={`text-2xl font-bold ${stats.profitFactor >= 1.5 ? 'text-emerald-400' : stats.profitFactor >= 1 ? 'text-blue-400' : 'text-rose-400'}`}>
                              {stats.profitFactor.toFixed(2)}
                         </span>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
                         <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Risk/Reward</span>
                         <span className="text-2xl font-bold text-white">
                              1 : {stats.riskReward.toFixed(2)}
                         </span>
                    </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    {/* Left Column: Trade Entry Form */}
                    <div className="lg:col-span-4 bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col gap-5 sticky top-24">
                         <h3 className="text-white font-bold text-lg border-b border-gray-800/60 pb-3 flex items-center gap-2">
                              <Plus size={18} className="text-blue-400" /> Log New Trade
                         </h3>

                         <div className="grid grid-cols-2 gap-4">
                              <div className="col-span-2">
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Date</label>
                                   <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500" />
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Ticker / Asset</label>
                                   <input type="text" value={ticker} onChange={(e) => setTicker(e.target.value)} placeholder="e.g. NIFTY" className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500 uppercase" />
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Direction</label>
                                   <select value={type} onChange={(e) => setType(e.target.value as TradeType)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500 appearance-none font-bold">
                                        <option value="Long" className="text-emerald-400">Long (Buy)</option>
                                        <option value="Short" className="text-rose-400">Short (Sell)</option>
                                   </select>
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Entry Price (₹)</label>
                                   <input type="number" value={entryPrice} onChange={(e) => setEntryPrice(e.target.value ? Number(e.target.value) : "")} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500 font-mono" />
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Exit Price (₹)</label>
                                   <input type="number" value={exitPrice} onChange={(e) => setExitPrice(e.target.value ? Number(e.target.value) : "")} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500 font-mono" />
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Quantity</label>
                                   <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : "")} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500 font-mono" />
                              </div>

                              <div>
                                   <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Setup</label>
                                   <select value={setup} onChange={(e) => setSetup(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-blue-500 appearance-none">
                                        <option value="Breakout">Breakout</option>
                                        <option value="Pullback">Pullback</option>
                                        <option value="Reversal">Reversal</option>
                                        <option value="Moving Average">Moving Average</option>
                                        <option value="Other">Other</option>
                                   </select>
                              </div>
                         </div>

                         <button
                              onClick={addTrade}
                              disabled={entryPrice === "" || exitPrice === "" || quantity === ""}
                              className="w-full mt-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:bg-gray-800 disabled:text-gray-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                         >
                              Save Trade
                         </button>
                    </div>

                    {/* Right Column: Chart & Log Table */}
                    <div className="lg:col-span-8 flex flex-col gap-6">

                         {/* Equity Curve Chart */}
                         <div className="bg-[#0c121e] border border-gray-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                              <h3 className="text-white font-bold text-sm mb-6 flex items-center gap-2">
                                   <Activity size={16} className="text-blue-400" /> Cumulative Equity Curve
                              </h3>

                              {stats.equityCurveData.length > 1 ? (
                                   <div className="relative w-full aspect-[21/9] bg-gray-950 border border-gray-800 rounded-xl overflow-hidden">
                                        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">

                                             {/* Grid */}
                                             <line x1="0" y1="25%" x2="100%" y2="25%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                                             <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                                             <line x1="0" y1="75%" x2="100%" y2="75%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />

                                             {/* Zero Line */}
                                             <line x1="0" y1={zeroLineY} x2={chartWidth} y2={zeroLineY} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="4 4" />

                                             {/* Equity Line */}
                                             <path d={equityPathD} fill="none" stroke="#3b82f6" strokeWidth="3" vectorEffect="non-scaling-stroke" />

                                             {/* Fill Under Line */}
                                             <path d={`${equityPathD} L ${chartWidth},${chartHeight} L 0,${chartHeight} Z`} fill="rgba(59, 130, 246, 0.05)" />
                                        </svg>
                                   </div>
                              ) : (
                                   <div className="w-full aspect-[21/9] bg-gray-950/50 border border-gray-800 rounded-xl flex items-center justify-center">
                                        <span className="text-gray-500 text-sm">Log at least two trades to generate equity curve.</span>
                                   </div>
                              )}
                         </div>

                         {/* Trade Log Table */}
                         <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl flex-grow">
                              <div className="px-6 py-4 border-b border-gray-800/60 bg-gray-900">
                                   <h3 className="text-white font-bold text-sm">Trade History ({stats.totalTrades})</h3>
                              </div>

                              <div className="overflow-x-auto">
                                   <table className="w-full text-left border-collapse min-w-[600px]">
                                        <thead>
                                             <tr className="bg-gray-950/50 border-b border-gray-800">
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Asset</th>
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Type</th>
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Entry</th>
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Exit</th>
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Net P&L</th>
                                                  <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                                             </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800/60">
                                             {trades.length === 0 ? (
                                                  <tr>
                                                       <td colSpan={7} className="px-4 py-12 text-center text-gray-500 text-sm">
                                                            No trades logged yet. Fill out the form to start tracking.
                                                       </td>
                                                  </tr>
                                             ) : (
                                                  [...trades].reverse().map((trade) => { // Reverse to show newest on top in table
                                                       const pnlPerShare = trade.type === "Long" ? trade.exitPrice - trade.entryPrice : trade.entryPrice - trade.exitPrice;
                                                       const tradePnL = pnlPerShare * trade.quantity;
                                                       const isWin = tradePnL >= 0;

                                                       return (
                                                            <tr key={trade.id} className="hover:bg-gray-800/20 transition-colors">
                                                                 <td className="px-4 py-3 text-xs text-gray-400">{trade.date}</td>
                                                                 <td className="px-4 py-3 text-sm font-bold text-white">{trade.ticker}</td>
                                                                 <td className="px-4 py-3">
                                                                      <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${trade.type === 'Long' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                                           {trade.type === 'Long' ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {trade.type}
                                                                      </span>
                                                                 </td>
                                                                 <td className="px-4 py-3 font-mono text-sm text-gray-300">₹{trade.entryPrice}</td>
                                                                 <td className="px-4 py-3 font-mono text-sm text-gray-300">₹{trade.exitPrice}</td>
                                                                 <td className={`px-4 py-3 font-mono text-sm font-bold ${isWin ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                                      {isWin ? '+' : ''}₹{tradePnL.toLocaleString('en-IN')}
                                                                 </td>
                                                                 <td className="px-4 py-3 text-right">
                                                                      <button onClick={() => removeTrade(trade.id)} className="text-gray-600 hover:text-rose-400 transition-colors p-1">
                                                                           <Trash2 size={16} />
                                                                      </button>
                                                                 </td>
                                                            </tr>
                                                       );
                                                  })
                                             )}
                                        </tbody>
                                   </table>
                              </div>
                         </div>

                    </div>
               </div>
          </div>
     );
}