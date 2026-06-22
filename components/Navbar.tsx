"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Weight Loss", href: "#", hasDropdown: true },
  { label: "Microdose", href: "#", hasDropdown: true },
  { label: "Longevity", href: "#", hasDropdown: true },
  { label: "Plans", href: "#", hasDropdown: false },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Announcement bar */}
      <div className="w-full bg-[#F8FFA1] py-2 text-center text-sm font-semibold text-black">
        Free Expedited Shipping On All Orders
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-black/10">
        <div className="flex items-center justify-between px-5 md:px-[100px] py-4 mx-auto">
          {/* Logo */}
          <Link href="/">
            <img src="/Lttl logo.svg" alt="Lttl Logo" className="w-full" />
          </Link>

          {/* Nav links — desktop only */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.label} className="relative">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-[#7C8268] hover:opacity-70 transition-opacity cursor-pointer"
                  onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onClick={() => link.hasDropdown && setOpenDropdown(openDropdown === link.label ? null : link.label)}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <svg
                      className={`w-3.5 h-3.5 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>

                {link.hasDropdown && openDropdown === link.label && (
                  <div
                    className="absolute top-full left-0 mt-2 w-48 bg-white border border-black/10 rounded-lg shadow-lg py-2"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link href="#" className="block px-4 py-2 text-sm text-black hover:bg-black/5">Overview</Link>
                    <Link href="#" className="block px-4 py-2 text-sm text-black hover:bg-black/5">How it works</Link>
                    <Link href="#" className="block px-4 py-2 text-sm text-black hover:bg-black/5">Pricing</Link>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA buttons — desktop only */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="#"
              className="px-5 py-2.5 text-sm font-bold text-black border-[2px] border-[#1C1E16] rounded-full hover:bg-black/5 transition-colors"
            >
              Log In
            </Link>
            <Link
              href="#"
              className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-white bg-black rounded-full hover:bg-zinc-800 transition-colors"
            >
              Start With Lttl
              <span><Image src="/arrow-right.svg" alt="" width={16} height={16} /></span>
            </Link>
          </div>

          {/* Hamburger button — mobile only */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-black text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2l12 12M14 2L2 14" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                <path d="M0 1h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 7h13" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 13h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-black/10 bg-white px-5 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <div key={link.label}>
                <button
                  className="flex items-center gap-1 text-base font-medium text-black w-full text-left"
                  onClick={() => link.hasDropdown && setOpenDropdown(openDropdown === link.label ? null : link.label)}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <svg
                      className={`w-3.5 h-3.5 ml-1 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                {link.hasDropdown && openDropdown === link.label && (
                  <div className="mt-2 pl-4 flex flex-col gap-2">
                    <Link href="#" className="text-sm text-[#7C8268]" onClick={() => setMobileMenuOpen(false)}>Overview</Link>
                    <Link href="#" className="text-sm text-[#7C8268]" onClick={() => setMobileMenuOpen(false)}>How it works</Link>
                    <Link href="#" className="text-sm text-[#7C8268]" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
                  </div>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-3 pt-2 border-t border-black/10">
              <Link
                href="#"
                className="w-full text-center px-5 py-3 text-sm font-bold text-black border-[2px] border-[#1C1E16] rounded-full hover:bg-black/5 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Log In
              </Link>
              <Link
                href="#"
                className="w-full flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-bold text-white bg-black rounded-full hover:bg-zinc-800 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start With Lttl
                <Image src="/arrow-right.svg" alt="" width={16} height={16} />
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
