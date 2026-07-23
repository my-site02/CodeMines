"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { FAQS } from "@/constants";

export default function FAQ() {
     const [openIndex, setOpenIndex] = useState<number | null>(0);

     const toggleFAQ = (index: number) => {
          setOpenIndex(openIndex === index ? null : index);
     };

     return (
          <section className="w-full py-24 px-4">
               <div className="max-w-3xl mx-auto">

                    <div className="flex flex-col items-center text-center mb-12">
                         <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4 text-blue-400 border border-blue-500/20">
                              <MessageCircleQuestion size={24} />
                         </div>
                         <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
                         <p className="text-gray-400 text-lg">Everything you need to know about the platform.</p>
                    </div>

                    <div className="space-y-4">
                         {FAQS.map((faq, index) => (
                              <div
                                   key={index}
                                   className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-700 transition-colors"
                              >
                                   <button
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full flex items-center justify-between p-6 text-left outline-none"
                                   >
                                        <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                                        <ChevronDown
                                             className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? "rotate-180" : ""}`}
                                             size={20}
                                        />
                                   </button>

                                   <AnimatePresence initial={false}>
                                        {openIndex === index && (
                                             <motion.div
                                                  initial={{ height: 0, opacity: 0 }}
                                                  animate={{ height: "auto", opacity: 1 }}
                                                  exit={{ height: 0, opacity: 0 }}
                                                  transition={{ duration: 0.3, ease: "easeInOut" }}
                                             >
                                                  <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-gray-800/50 pt-4 mt-2">
                                                       {faq.answer}
                                                  </div>
                                             </motion.div>
                                        )}
                                   </AnimatePresence>
                              </div>
                         ))}
                    </div>

               </div>
          </section>
     );
}