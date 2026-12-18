"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [timeString, setTimeString] = useState("");
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Live local clock updating every second
    const updateClock = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        // Scrolling down -> hide navbar smoothly
        setVisible(false);
      } else {
        // Scrolling up -> show navbar
        setVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      // Off the homepage (e.g. /writing): go to the section on the homepage
      router.push(`/#${id}`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none transition-transform duration-300 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Lockup & Direct Navigation (Left) */}
        <nav className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FBFAF6]/90 backdrop-blur-xl border border-[#141413]/10 shadow-[0_8px_30px_rgba(20,20,19,0.06)] select-none shrink-0">
          <button
            onClick={() =>
              pathname === "/"
                ? window.scrollTo({ top: 0, behavior: "smooth" })
                : router.push("/")
            }
            className="flex items-center gap-1.5 sm:gap-2 group cursor-pointer bg-transparent border-0 p-0 outline-none select-none"
            aria-label="Asynarch River Home"
          >
            {/* Slim Natural Asynarch Wave Mark */}
            <div className="flex items-center justify-center group-hover:scale-105 transition-transform">
              <Image
                src="/asynarch-logo.png"
                alt="Asynarch"
                width={644}
                height={610}
                className="h-3.5 sm:h-4 md:h-4.5 w-auto object-contain"
                priority
              />
            </div>

            <span className="hidden sm:inline text-[11px] sm:text-xs md:text-sm font-mono text-[#8C8885] font-semibold tracking-tight">
              Asynarch
            </span>

            <span className="hidden sm:inline text-[#8C8885]/30 font-mono text-xs px-0.5">/</span>

            {/* River Computer Mascot */}
            <div className="flex items-center justify-center group-hover:scale-105 transition-transform">
              <Image
                src="/river-logo.png"
                alt="River"
                width={754}
                height={649}
                className="h-3.5 sm:h-4 md:h-4.5 w-auto object-contain"
                priority
              />
            </div>

            <span className="font-medium text-xs sm:text-sm md:text-base tracking-tight text-[#141413]">
              River
            </span>
          </button>
        </nav>

        {/* Mobile Action Buttons (< 768px) */}
        <div className="pointer-events-auto flex md:hidden items-center gap-1.5">
          <Link
            href="/writing"
            className="hidden min-[480px]:block px-2.5 py-1.5 rounded-full bg-[#FBFAF6]/90 backdrop-blur-md border border-[#141413]/10 text-xs font-mono text-[#57534E] hover:text-[#141413] shadow-xs transition-colors"
          >
            Writing
          </Link>
          <Link
            href="/about"
            className="hidden min-[380px]:block px-2.5 py-1.5 rounded-full bg-[#FBFAF6]/90 backdrop-blur-md border border-[#141413]/10 text-xs font-mono text-[#57534E] hover:text-[#141413] shadow-xs transition-colors"
          >
            About
          </Link>
          <a
            href="https://calendly.com/asynarch-team/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1.5 rounded-full bg-[#FBFAF6]/90 backdrop-blur-md border border-[#141413]/10 text-xs font-mono text-[#57534E] hover:text-[#141413] shadow-xs transition-colors whitespace-nowrap"
          >
            Book a call
          </a>
          <a
            href="https://river.asynarch.com/register"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-indigo px-3 py-2 text-xs font-sans font-medium rounded-full cursor-pointer shadow-sm whitespace-nowrap"
          >
            Open River ↗
          </a>
        </div>

        {/* Desktop Navigation Anchors, River Status Tray & CTA (>= 768px) */}
        <div className="pointer-events-auto hidden md:flex items-center gap-4 lg:gap-6 px-4 lg:px-5 py-2 rounded-full bg-[#FBFAF6]/90 backdrop-blur-xl border border-[#141413]/10 shadow-[0_8px_30px_rgba(20,20,19,0.06)]">
          
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-4 lg:gap-5">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection("problem")}
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              Problem
            </button>
            <button
              onClick={() => scrollToSection("assurance")}
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              Assurance
            </button>
            <button
              onClick={() => scrollToSection("benefits")}
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              Benefits
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <Link
              href="/writing"
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              Writing
            </Link>
            <Link
              href="/about"
              className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              About
            </Link>
          </div>

          <div className="hidden lg:block w-[1px] h-3.5 bg-[#141413]/10"></div>

          {/* BESPOKE RIVER SYSTEM STATUS TRAY */}
          <div className="hidden xl:flex items-center gap-2.5 lg:gap-3 font-mono text-[11px] text-[#57534E] select-none">
            {/* Live Micro-Soundwave Audio Ready */}
            <span className="sound-bars !gap-0.5 !h-3">
              <i className="!w-0.5 !bg-[#172554]"></i>
              <i className="!w-0.5 !bg-[#172554]"></i>
              <i className="!w-0.5 !bg-[#172554]"></i>
              <i className="!w-0.5 !bg-[#172554]"></i>
            </span>

            {/* Dual Sync Node: River / WhatsApp */}
            <span className="text-[10px] text-[#8C8885] hidden sm:inline">sync active</span>

            {/* Operational Emerald Pulse Dot */}
            <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-pulse"></span>

            {/* Live Local Clock */}
            {timeString && (
              <span className="text-[#141413] font-medium tracking-tight text-xs">
                {timeString}
              </span>
            )}
          </div>

          <div className="w-[1px] h-3.5 bg-[#141413]/10"></div>

          <a
            href="https://calendly.com/asynarch-team/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-sans text-[#57534E] hover:text-[#141413] transition-colors whitespace-nowrap"
          >
            Book a call
          </a>
          <a
            href="https://river.asynarch.com/register"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-indigo px-4 py-1.5 text-xs font-sans font-medium cursor-pointer shadow-sm hover:scale-105 transition-transform whitespace-nowrap"
          >
            Open River ↗
          </a>
        </div>

      </div>
    </header>
  );
}
