import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import Features from "@/components/sections/Features";
import FAQ from "@/components/sections/FAQ";
import PremiumPreview from "@/components/sections/PremiumPreview";
import Newsletter from "@/components/sections/Newsletter";
import ToolCard from "@/components/ui/ToolCard";
import { POPULAR_TOOLS, TRENDING_TOOLS } from "@/constants";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      <Hero />
      <Categories />

      <section className="w-full max-w-7xl px-4 py-20 border-t border-gray-800">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Most Popular Tools</h2>
          <p className="text-gray-400 text-lg">The calculators and generators our community uses daily.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <PremiumPreview />

      <section className="w-full max-w-7xl px-4 py-20">
        <div className="bg-gray-900/50 border border-gray-800 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Trending This Week</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRENDING_TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <Features />
      <FAQ />
      <Newsletter />
    </div>
  );
}