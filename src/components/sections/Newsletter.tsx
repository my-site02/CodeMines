"use client";

import { Mail } from "lucide-react";

export default function Newsletter() {
     return (
          <section className="w-full py-20 px-4">
               <div className="max-w-4xl mx-auto bg-blue-900/10 border border-blue-500/20 rounded-3xl p-10 md:p-16 text-center">
                    <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-400">
                         <Mail size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Join the CodeMines Community</h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                         Get notified when we drop new video tutorials, trading calculators, and developer utilities. No spam, ever.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                         <input
                              type="email"
                              placeholder="Enter your email address"
                              required
                              className="flex-grow bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                         />
                         <button
                              type="submit"
                              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-xl transition-colors whitespace-nowrap"
                         >
                              Subscribe
                         </button>
                    </form>
               </div>
          </section>
     );
}