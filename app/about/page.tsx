"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBFAF6] text-[#141413] selection:bg-[#172554]/15 selection:text-[#172554] antialiased flex flex-col justify-between">
        {/* Real Site Navbar */}
        <Navbar />

        {/* Main Content: Tactile River Stationery Sheet */}
        <main className="flex-1 pt-28 sm:pt-36 pb-20 px-4 sm:px-6 flex flex-col items-center">
          
          {/* Stationery Paper Canvas */}
          <article className="w-full max-w-[760px] bg-[#FFFEFA] border border-[#141413]/10 shadow-[0_16px_50px_rgba(20,20,19,0.05),0_1px_0_rgba(255,255,255,1)_inset] rounded-2xl sm:rounded-3xl p-7 sm:p-12 md:p-14 relative select-text">
            <div>
              
              {/* Top Stationery Header Bar with Top Back to Home */}
              <div className="pb-4 border-b border-[#141413]/10 flex items-center justify-between font-mono text-xs text-[#8C8885] select-none">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#141413] transition-colors group"
                >
                  <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
                  <span className="underline underline-offset-4 decoration-[#141413]/20 font-medium">BACK TO HOME</span>
                </Link>

                <span className="font-bold text-[#141413] tracking-widest uppercase">
                  ABOUT
                </span>
              </div>

              {/* Story Narrative: Typewriter / Clean Editorial Cadence */}
              <div className="pt-8 sm:pt-10 space-y-6 sm:space-y-7 font-sans text-base sm:text-lg text-[#141413] leading-[1.8] text-left">

                <p className="font-medium text-lg sm:text-xl text-[#141413] leading-snug">
                  I have spent a lot of time watching how businesses actually run.
                </p>

                <p>
                  The work itself is rarely the problem. A service gets delivered, a customer pays, money moves. Then another job begins: someone records what happened, remembers who owes what, chases the payment, matches it against the invoice, works out the tax. Next month, all of it again. The business ran once in the real world. Now a person runs it again inside software.
                </p>

                <p>
                  That repetition is drudgery. Memory, arithmetic, follow-up. Skilled people do it, but it is not skilled work. Software was supposed to remove it. Instead, software became one more thing that needs a human sitting in front of it, translating reality into forms. Making the forms easier only made the translation faster.
                </p>

                <p>
                  Asynarch exists to create the alternative: machines that take a job off a person entirely. We are building systems that understand what happened, work out what follows, and finish it — asking a human only when a real decision is involved. A few years ago this could not be done. Now it can, and we are the ones doing it.
                </p>

                <p>
                  River is the first of these systems, for accounting. You say what happened, and the invoice is raised, the payment recorded, the amount owed tracked, the GST and TDS worked out. The books are current because nothing waits until the end of the month to be reconstructed.
                </p>

                <p>
                  Accounting is where we begin. Every other function of a business has the same pattern — a person in the middle, doing work that no longer needs a person. Some of it is on screens. Much of it is in the physical world. We will build for those too, as we reach them.
                </p>

                <p>
                  We are three people: Naveen, Nantha, and me. We are optimistic for a plain reason. The waste is visible everywhere, the means to remove it are in our hands, and people given their time back will use it for better things.
                </p>

                {/* Sign-off */}
                <div className="pt-2">
                  <p className="font-mono text-base sm:text-lg text-[#141413] font-bold tracking-tight">
                    — Asrul
                  </p>
                </div>
              </div>

              {/* Stationery Bottom: Retro River Computer Mascot & Back to Home */}
              <div className="mt-12 sm:mt-16 pt-6 border-t border-[#141413]/10 flex flex-col items-center justify-center gap-4 text-center select-none">
                <div className="w-12 h-12 relative flex items-center justify-center">
                  <Image
                    src="/river-logo.png"
                    alt="River Mascot"
                    width={1192}
                    height={1063}
                    className="w-full h-full object-contain"
                  />
                </div>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#8C8885] hover:text-[#141413] transition-colors group"
                >
                  <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
                  <span className="underline underline-offset-4 decoration-[#141413]/20">BACK TO HOME</span>
                </Link>
              </div>

            </div>

          </article>

        </main>

        {/* Real Site Footer (With brand vision, directory, converging mascots & RIVER monument) */}
        <Footer />
      </div>
  );
}
