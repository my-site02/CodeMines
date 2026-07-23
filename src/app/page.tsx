"use client";

import { useState } from "react";
import Hero from "@/components/sections/Hero";
import ToolCard from "@/components/ui/ToolCard";
import SearchModal from "@/components/ui/SearchModal";
import {
  CATEGORIES,
  POPULAR_TOOLS,
  TRENDING_TOOLS,
  RECENT_TOOLS,
  PREMIUM_TOOLS,
  FAQS,
  TESTIMONIALS
} from "@/constants";
import Link from "next/link";
import {
  ArrowRight, Sparkles, Shield, Zap, Lock, Smartphone, CheckCircle, HelpCircle,
  Mail, LayoutGrid, Star, Layers
} from "lucide-react";

export default function HomePage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="w-full min-h-screen bg-[#090d16] text-white selection:bg-blue-500 selection:text-white relative overflow-x-hidden">

      {/* Search Modal Activation */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* 1. HERO SECTION */}
      <Hero onOpenSearch={() => setIsSearchOpen(true)} />

      {/* 2. FEATURED CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-gray-800/40">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
              <LayoutGrid size={14} /> Ecosystem Map
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Explore Tool Categories
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md mt-2 md:mt-0">
            Categorized utilities designed for client-side privacy, sub-millisecond execution, and high developer productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group bg-gray-900/40 hover:bg-gray-800/50 border border-gray-800 hover:border-gray-700 rounded-2xl p-6 transition-all duration-300 backdrop-blur-md flex flex-col justify-between"
            >
              <div>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${cat.colorTheme} flex items-center justify-center text-white font-bold mb-4 shadow-md`}>
                  {cat.name.charAt(0)}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mb-4">
                  {cat.description}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                <span>{cat.toolCount} Tools</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-blue-400" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. POPULAR TOOLS GRID */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">
              <Star size={14} /> User Favorites
            </div>
            <h2 className="text-3xl font-extrabold text-white">Most Popular Tools</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 4. TRENDING TOOLS GRID */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-gray-800/40">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
              <Zap size={14} /> Rapid Growth
            </div>
            <h2 className="text-3xl font-extrabold text-white">Trending This Week</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRENDING_TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 5. RECENTLY ADDED */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-gray-800/40">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2">
              <Sparkles size={14} /> Fresh Releases
            </div>
            <h2 className="text-3xl font-extrabold text-white">Recently Published</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RECENT_TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 6. PREMIUM TOOLS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-br from-rose-950/30 via-gray-900 to-gray-950 border border-rose-500/20 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold uppercase tracking-widest mb-4">
              🔴 Enterprise Tier
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              Unlock Advanced AI & Cloud Automation
            </h2>
            <p className="text-gray-400 text-base md:text-lg">
              Unlock server-side LLM agents, local WebGPU processing, Wasm code refactoring, and automated B2B lead scraping.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {PREMIUM_TOOLS.slice(0, 3).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-rose-600/25 transition-all text-center">
              Upgrade to Premium Pass
            </button>
            <span className="text-xs text-gray-500">30-day money-back guarantee • Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-gray-800/40">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white mb-4">Engineered for Privacy & Speed</h2>
          <p className="text-gray-400">Why thousands of engineers and creators trust CodeMines Tools every day.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "Sub-Millisecond Speed", desc: "Powered by WebAssembly for instant client-side computation." },
            { icon: Lock, title: "Zero Data Retention", desc: "Your code and sensitive inputs never leave your local browser." },
            { icon: Smartphone, title: "100% Mobile Ready", desc: "Fully responsive layouts optimized for touch devices and tablets." }
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-900/30 border border-gray-800 rounded-2xl p-8 text-center">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center mx-auto mb-6">
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION */}
      <section className="max-w-4xl mx-auto px-4 py-20 border-t border-gray-800/40">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">
            <HelpCircle size={14} /> Clear Answers
          </div>
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900/40 border border-gray-800 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full text-left p-6 flex justify-between items-center font-bold text-white hover:text-blue-400 transition-colors"
              >
                <span>{faq.question}</span>
                <span className="text-xl text-gray-500">{activeFaq === index ? "−" : "+"}</span>
              </button>
              {activeFaq === index && (
                <div className="px-6 pb-6 text-sm text-gray-400 leading-relaxed border-t border-gray-800/50 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-gray-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Stay Updated on New Tools</h3>
            <p className="text-gray-400 text-sm">Get notified when new utilities, Wasm modules, and AI tools go live.</p>
          </div>
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500 w-full sm:w-72"
            />
            <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm whitespace-nowrap">
              Subscribe Free
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}