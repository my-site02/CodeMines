"use client";

import { useState } from "react";
import { Server, Plus, Trash2, Play, Copy, Check, Lock, Database, Globe } from "lucide-react";

type DataType = "uuid" | "name" | "email" | "boolean" | "number" | "date" | "avatar";

interface SchemaField {
     id: string;
     keyName: string;
     type: DataType;
}

export default function ApiMockServer() {
     const [fields, setFields] = useState<SchemaField[]>([
          { id: "1", keyName: "id", type: "uuid" },
          { id: "2", keyName: "fullName", type: "name" },
          { id: "3", keyName: "email", type: "email" },
          { id: "4", keyName: "isActive", type: "boolean" },
     ]);
     const [rowCount, setRowCount] = useState<number>(5);
     const [output, setOutput] = useState<string>("");
     const [isCopied, setIsCopied] = useState(false);
     const [showPremiumModal, setShowPremiumModal] = useState(false);

     // Zero-Dependency Synthetic Data Generators
     const firstNames = ["Alex", "Sarah", "Marcus", "Emily", "James", "Chen", "Priya", "Maria", "David", "Aisha"];
     const lastNames = ["Rivera", "Chen", "Vance", "Smith", "Johnson", "Patel", "Garcia", "Kim", "Okafor", "Silva"];
     const domains = ["codemines.com", "example.org", "demo.net", "test.io"];

     const getRandom = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];

     const generateSyntheticData = () => {
          const data = [];
          for (let i = 0; i < rowCount; i++) {
               const row: Record<string, any> = {};

               fields.forEach((field) => {
                    const key = field.keyName || "untitled_field";
                    switch (field.type) {
                         case "uuid":
                              row[key] = crypto.randomUUID ? crypto.randomUUID() : `id-${Math.random().toString(36).substr(2, 9)}`;
                              break;
                         case "name":
                              row[key] = `${getRandom(firstNames)} ${getRandom(lastNames)}`;
                              break;
                         case "email":
                              row[key] = `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@${getRandom(domains)}`;
                              break;
                         case "boolean":
                              row[key] = Math.random() > 0.3; // 70% chance of true
                              break;
                         case "number":
                              row[key] = Math.floor(Math.random() * 10000);
                              break;
                         case "date":
                              const date = new Date(Date.now() - Math.floor(Math.random() * 10000000000));
                              row[key] = date.toISOString();
                              break;
                         case "avatar":
                              row[key] = `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random().toString(36).substr(2, 9)}`;
                              break;
                    }
               });
               data.push(row);
          }
          setOutput(JSON.stringify(data, null, 2));
     };

     const handleAddField = () => {
          setFields([...fields, { id: Math.random().toString(), keyName: `field_${fields.length + 1}`, type: "name" }]);
     };

     const handleRemoveField = (id: string) => {
          setFields(fields.filter(f => f.id !== id));
     };

     const handleFieldChange = (id: string, key: "keyName" | "type", value: string) => {
          setFields(fields.map(f => f.id === id ? { ...f, [key]: value } : f));
     };

     const handleCopy = () => {
          if (!output) return;
          navigator.clipboard.writeText(output);
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000);
     };

     return (
          <div className="w-full max-w-6xl mx-auto flex flex-col gap-6">

               {/* Header Section */}
               <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 border border-amber-500/20">
                         <Server size={24} />
                    </div>
                    <div>
                         <div className="flex items-center gap-3">
                              <h2 className="text-2xl font-bold text-white">API Mock Server</h2>
                              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold px-2 py-0.5 rounded-full">
                                   🟡 Freemium
                              </span>
                         </div>
                         <p className="text-sm text-gray-400">Design schemas and generate synthetic JSON payloads.</p>
                    </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    {/* Schema Builder Pane */}
                    <div className="lg:col-span-5 bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col gap-6">
                         <div className="flex items-center justify-between border-b border-gray-800/60 pb-4">
                              <h3 className="text-white font-bold flex items-center gap-2">
                                   <Database size={18} className="text-blue-400" /> Schema Builder
                              </h3>
                              <button
                                   onClick={handleAddField}
                                   className="text-xs flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors"
                              >
                                   <Plus size={14} /> Add Field
                              </button>
                         </div>

                         {/* Fields List */}
                         <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                              {fields.map((field) => (
                                   <div key={field.id} className="flex items-center gap-3 bg-gray-900/50 border border-gray-800 p-3 rounded-xl">
                                        <input
                                             type="text"
                                             value={field.keyName}
                                             onChange={(e) => handleFieldChange(field.id, "keyName", e.target.value)}
                                             className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 font-mono"
                                             placeholder="Key name"
                                        />
                                        <select
                                             value={field.type}
                                             onChange={(e) => handleFieldChange(field.id, "type", e.target.value)}
                                             className="w-32 bg-gray-800 border border-gray-700 rounded-lg px-2 py-2 text-sm text-gray-300 outline-none focus:border-blue-500 appearance-none cursor-pointer"
                                        >
                                             <option value="uuid">UUID</option>
                                             <option value="name">Full Name</option>
                                             <option value="email">Email</option>
                                             <option value="number">Number</option>
                                             <option value="boolean">Boolean</option>
                                             <option value="date">Date</option>
                                             <option value="avatar">Avatar URL</option>
                                        </select>
                                        <button
                                             onClick={() => handleRemoveField(field.id)}
                                             className="text-gray-500 hover:text-rose-400 p-2 hover:bg-rose-500/10 rounded-lg transition-colors"
                                        >
                                             <Trash2 size={16} />
                                        </button>
                                   </div>
                              ))}
                         </div>

                         {/* Controls */}
                         <div className="flex items-center justify-between pt-4 border-t border-gray-800/60">
                              <div className="flex items-center gap-3">
                                   <label className="text-sm text-gray-400 font-medium">Rows:</label>
                                   <input
                                        type="number"
                                        value={rowCount}
                                        onChange={(e) => setRowCount(Number(e.target.value))}
                                        min="1" max="100"
                                        className="w-20 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
                                   />
                              </div>
                              <button
                                   onClick={generateSyntheticData}
                                   className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                              >
                                   <Play size={16} /> Generate
                              </button>
                         </div>
                    </div>

                    {/* Output & Deployment Pane */}
                    <div className="lg:col-span-7 flex flex-col gap-6 h-full">

                         {/* Freemium Banner */}
                         <div className="bg-gradient-to-r from-amber-500/10 to-rose-500/10 border border-amber-500/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                   <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400 shrink-0">
                                        <Globe size={20} />
                                   </div>
                                   <div>
                                        <h4 className="text-white font-bold text-sm">Need a live endpoint?</h4>
                                        <p className="text-xs text-gray-400">Host this JSON on a persistent cloud URL.</p>
                                   </div>
                              </div>
                              <button
                                   onClick={() => setShowPremiumModal(true)}
                                   className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/30 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                              >
                                   <Lock size={14} /> Deploy to Cloud
                              </button>
                         </div>

                         {/* JSON Output Viewer */}
                         <div className="flex flex-col bg-[#0c121e] border border-gray-800 rounded-3xl overflow-hidden shadow-xl flex-grow min-h-[400px] relative">
                              <div className="px-4 py-3 bg-gray-900/80 border-b border-gray-800 flex items-center justify-between">
                                   <span className="text-xs text-gray-500 font-mono uppercase tracking-widest">Synthetic_Payload.json</span>
                                   <button
                                        onClick={handleCopy}
                                        disabled={!output}
                                        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${output ? "bg-gray-800 hover:bg-gray-700 text-gray-300" : "bg-gray-900 text-gray-600 cursor-not-allowed"
                                             }`}
                                   >
                                        {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                                        {isCopied ? "Copied!" : "Copy JSON"}
                                   </button>
                              </div>
                              <textarea
                                   readOnly
                                   value={output}
                                   placeholder="Click Generate to build synthetic data..."
                                   className="flex-grow w-full bg-transparent text-emerald-400 font-mono text-sm p-4 outline-none resize-none placeholder:text-gray-700 leading-relaxed custom-scrollbar"
                                   spellCheck="false"
                              />
                         </div>

                    </div>
               </div>

               {/* Mock Premium Upgrade Modal */}
               {showPremiumModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                         <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center relative">
                              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-amber-500/20">
                                   <Globe size={32} />
                              </div>
                              <h2 className="text-2xl font-bold text-white mb-2">Cloud Endpoints</h2>
                              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                   Upgrade to Premium to instantly deploy your schemas to persistent, CORS-enabled REST endpoints hosted on our global CDN.
                              </p>
                              <div className="flex flex-col gap-3">
                                   <button className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white font-bold py-3 rounded-xl transition-all shadow-lg">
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