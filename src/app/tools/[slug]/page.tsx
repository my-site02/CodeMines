import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MASTER_TOOLS_LIST } from "@/constants";
import Link from "next/link";
import { ChevronRight, Settings } from "lucide-react";
import SipCalculator from "@/components/tools/SipCalculator";
import StepUpSipCalculator from "@/components/tools/StepUpSipCalculator";
import LumpsumCalculator from "@/components/tools/LumpsumCalculator";
import EmiCalculator from "@/components/tools/EmiCalculator";
import HomeLoanCalculator from "@/components/tools/HomeLoanCalculator";

// 1. In the newest Next.js, params is a Promise
interface Props {
     params: Promise<{
          slug: string;
     }>;
}

// 2. Dynamically Generate SEO Metadata based on the URL slug
export async function generateMetadata({ params }: Props): Promise<Metadata> {
     // AWAIT the params before destructuring
     const { slug } = await params;

     // Find the tool in our database based on the URL
     const tool = MASTER_TOOLS_LIST.find((t) => t.slug === slug);

     // If we haven't built the tool yet, provide fallback SEO
     if (!tool) {
          const fallbackTitle = slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
          return {
               title: `${fallbackTitle} | CodeMines Tools`,
               description: `Free online ${fallbackTitle} utility on CodeMines.`,
          };
     }

     // Return the exact SEO for the specific tool
     return {
          title: `${tool.name} | CodeMines`,
          description: tool.description,
          alternates: {
               canonical: `https://codemines.com/tools/${slug}`,
          }
     };
}

// 3. The Main Page Component must be an async function
export default async function DynamicToolPage({ params }: Props) {
     // AWAIT the params here as well
     const { slug } = await params;

     // Format the slug for display purposes
     const formattedName = slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

     return (
          <div className="w-full min-h-screen py-12 px-4 flex flex-col items-center relative overflow-hidden">

               {/* Subtle Background Glow */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

               <div className="max-w-5xl w-full">

                    {/* Breadcrumb Navigation */}
                    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-10 font-medium">
                         <Link href="/" className="hover:text-white transition-colors">Home</Link>
                         <ChevronRight size={14} />
                         <Link href="/tools" className="hover:text-white transition-colors">Tools</Link>
                         <ChevronRight size={14} />
                         <span className="text-blue-400 capitalize">{formattedName}</span>
                    </nav>

                    {/* Master Tool Header */}
                    <div className="mb-10 border-b border-gray-800/50 pb-10">
                         <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6 uppercase tracking-widest">
                              <Settings size={14} /> CodeMines Utility
                         </div>
                         <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight capitalize">
                              {formattedName}
                         </h1>
                         <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
                              Financial Tools – Smart Calculators for Better Money Management                         </p>
                    </div>

                    {/* The Injection Zone */}
                    <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-3xl p-6 md:p-10 shadow-2xl min-h-[400px] flex items-center justify-center">
                         <div className="w-full">
                              {slug === "sip-calculator" && <SipCalculator />}
                              {slug === "step-up-sip-calculator" && <StepUpSipCalculator />}
                              {slug === "lumpsum-calculator" && <LumpsumCalculator />}
                              {slug === "emi-calculator" && <EmiCalculator />}
                              {slug === "home-loan-calculator" && <HomeLoanCalculator />}

                              {/* Fallback if a tool slug doesn't exist yet */}
                              {!["sip-calculator", "step-up-sip-calculator"].includes(slug) && (
                                   <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-3xl p-10 text-center">
                                        <h2 className="text-xl text-gray-500 font-mono">
                                             Tool in development: <span className="text-blue-400">{slug}</span>
                                        </h2>
                                   </div>
                              )}
                         </div>
                    </div>

                    {/* Dynamic SEO Article / FAQ Section */}
                    <div className="mt-20 border-t border-gray-800/50 pt-16">
                         <h3 className="text-2xl font-bold text-white mb-6">About this Tool</h3>
                         <div className="bg-gray-900/20 border border-gray-800/50 rounded-2xl p-8 h-48 flex items-center justify-center">
                              <span className="text-gray-600 font-mono">
                                   Plan, calculate, and manage your finances with our free online financial tools. From SIP, EMI, loans, taxes, and investments to budgeting, retirement, and currency conversion, get fast, accurate results to make smarter financial decisions.                              </span>
                         </div>
                    </div>

               </div>
          </div >
     );
}