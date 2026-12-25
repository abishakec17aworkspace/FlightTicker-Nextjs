"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plane,
  Globe2,
  Compass,
  Sparkles,
  Menu,
  X,
  ArrowUpRight,
  CircleDot,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Destinations", href: "#destinations" },
  { name: "Our Approach", href: "#workflow" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-5 md:px-8">

      {/* DESKTOP DYNAMIC ISLAND */}
      <div className="relative mx-auto hidden max-w-[1100px] md:block">

        <div className="flex h-[76px] items-center justify-between rounded-full border border-white/[0.12] bg-[#090C12]/85 px-5 shadow-[0_12px_50px_rgba(0,0,0,0.4)] backdrop-blur-2xl">

          {/* BRAND */}
          <Link href="/" className="flex items-center gap-3 pl-2">

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/20 bg-blue-400/[0.08] text-blue-300">
              <Plane size={19} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-[17px] font-semibold tracking-tight text-white">
                Sky<span className="text-blue-400">-lane</span>
              </p>
              <p className="text-[8px] tracking-[0.3em] text-white/35">
                PRIVATE TRAVEL
              </p>
            </div>

          </Link>


          {/* CENTER NAVIGATION */}
          <nav className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1.5">

            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-full px-5 py-2.5 text-[11px] tracking-wide transition-all duration-300 ${
                  index === 0
                    ? "bg-white/[0.09] text-white"
                    : "text-white/45 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

          </nav>


          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-4 pr-2">

            <div className="hidden items-center gap-2 xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>

              <span className="text-[9px] tracking-[0.15em] text-white/45">
                AI TRAVEL INTELLIGENCE
              </span>
            </div>

            <Link
              href="/login"
              className="text-[11px] text-white/65 transition hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="group flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/[0.12] px-5 py-3 text-[10px] font-medium tracking-wider text-blue-100 transition hover:border-blue-300/40 hover:bg-blue-400/20"
            >
              GET STARTED
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

          </div>

        </div>


        {/* FLOATING PROJECT IDENTITY */}
        <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-[1px] items-center gap-2 rounded-b-2xl border-x border-b border-white/[0.08] bg-[#05070B] px-5 pb-2 pt-1">
          <Sparkles size={10} className="text-blue-300" />
          <span className="text-[8px] font-medium tracking-[0.3em] text-white/45">
            INTELLIGENCE MEETS ELEGANCE
          </span>
        </div>

      </div>


      {/* MOBILE NAVIGATION */}
      <div className="relative mx-auto max-w-[600px] md:hidden">

        <div className="flex h-[66px] items-center justify-between rounded-full border border-white/10 bg-[#090C12]/90 px-5 shadow-xl backdrop-blur-2xl">

          <Link href="/" className="flex items-center gap-2.5">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-400/10 text-blue-300">
              <Plane size={17} />
            </div>

            <span className="text-lg font-semibold tracking-tight">
              Sky<span className="text-blue-400">-lane</span>
            </span>

          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

        </div>


        {/* MOBILE DROPDOWN */}
        {menuOpen && (
          <div className="absolute left-0 right-0 top-[76px] overflow-hidden rounded-3xl border border-white/10 bg-[#0B0F16]/95 p-4 shadow-2xl backdrop-blur-2xl">

            <div className="mb-4 border-b border-white/[0.08] px-3 pb-4">
              <p className="text-[9px] tracking-[0.3em] text-blue-300">
                SKY-LANE NAVIGATION
              </p>
              <p className="mt-2 text-xs text-white/40">
                Discover a more intelligent way to travel.
              </p>
            </div>

            <nav className="space-y-1">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {link.name}
                  <ArrowUpRight size={15} className="text-white/30" />
                </Link>
              ))}

            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4">

              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-white/10 py-3 text-center text-xs text-white/70"
              >
                Login
              </Link>

              <Link
                href="/signup"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-blue-500 py-3 text-center text-xs font-medium text-white"
              >
                Get Started
              </Link>

            </div>

          </div>
        )}

      </div>

    </header>
  );
};

export default Navbar;
