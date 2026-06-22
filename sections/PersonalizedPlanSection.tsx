"use client";

import { useState } from "react";
import Image from "next/image";

const features = [
  {
    id: "treatment",
    title: "Personalized treatment plans",
    desc: "Build around your goals, lifestyle, and body",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="16" height="16" rx="4" stroke="#7C8268" strokeWidth="1.5" />
        <path d="M5 9h8M9 5v8" stroke="#7C8268" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "prescriptions",
    title: "Same day prescriptions",
    desc: "Get the care you need, when you need it.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1v4M9 13v4M1 9h4M13 9h4" stroke="#7C8268" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="9" r="4" stroke="#7C8268" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "fsa",
    title: "FAS & HSA eligible",
    desc: "Use your benefits with any plan.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1L2 5v4c0 4 3.5 7 7 8 3.5-1 7-4 7-8V5L9 1z" stroke="#7C8268" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M6 9l2 2 4-4" stroke="#7C8268" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const cardStyle = {
  gap: "10px",
  borderRadius: "24px",
  border: "1px solid rgba(0,0,0,0.10)",
  padding: "20px 24px",
  background: "linear-gradient(135deg, transparent 0%, transparent 100%)",
  backdropFilter: "blur(64px)",
  WebkitBackdropFilter: "blur(64px)",
  boxShadow: "-14px 13px 14.5px 0px rgba(74,92,130,0.07)",
} as React.CSSProperties;

export default function PersonalizedPlanSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="w-full overflow-hidden" style={{ background: "#FDFDF2" }}>

      {/* ════════════════════════════════
          MOBILE  (< xl)
      ════════════════════════════════ */}
      <div className="xl:hidden flex flex-col px-4 sm:px-6 pt-10 pb-8 gap-6">

        {/* Heading + subtext */}
        <div className="flex flex-col gap-3">
          <h2 className="text-[32px] sm:text-[40px] font-bold text-black leading-[1.15]">
            <em className="font-serif font-normal italic">Lose Weight</em>{" "}
            With a Plan Made Just For You
          </h2>
          <p className="text-[16px] text-[#7C8268] leading-7">
            GLP-1 weight management. Longevity protocols. Microdosed therapy,
            tailored to you. All in one place, all built around your next small step.
          </p>
        </div>

        {/* Stars + HIPAA */}
        <div className="flex items-center gap-5">
          <div className="flex flex-col gap-1">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="#F8B800">
                  <path d="M9 1.5l2.09 4.24 4.67.68-3.38 3.29.8 4.65L9 12.02l-4.18 2.2.8-4.65L2.24 6.42l4.67-.68z" />
                </svg>
              ))}
            </div>
            <span className="text-[16px] text-[#7C8268]">Trusted by 50,000+ members</span>
          </div>
          <span className="w-px h-8 bg-[#7C8268] flex-shrink-0" />
          <div className="flex items-center gap-1.5 text-[16px] text-[#7C8268]">
            <svg width="20" height="25" viewBox="0 0 14 16" fill="none" className="flex-shrink-0">
              <path d="M7 1L1 4v4c0 3.31 2.58 6.41 6 7.16C10.42 14.41 13 11.31 13 8V4L7 1z" stroke="#7C8268" strokeWidth="1.25" strokeLinejoin="round" />
              <path d="M4.5 8l2 2 3-3" stroke="#7C8268" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            HIPAA compliant &amp; Your Data is Safe
          </div>
        </div>

        {/* Feature cards */}
        <div className="flex flex-col gap-3">
          {features.map((f) => (
            <div key={f.id} className="flex items-start w-full" style={cardStyle}>
              <div className="w-9 h-9 rounded-full bg-[#F8FFA1] flex items-center justify-center flex-shrink-0 border border-black/10">
                {f.icon}
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <p className="font-bold text-black text-[20px] leading-snug">{f.title}</p>
                <p className="text-[16] text-[#7C8268]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Woman image + Input overlaid at bottom */}
        <div className="relative w-full h-[480px] sm:h-[520px]">
        <div className="absolute top-[0px] bottom-0 z-0 left-[-80px] right-0">
            <Image
              src="/women color.png"
              alt="Personalized weight loss plan"
              fill
              className="object-cover object-top"
              priority
            />
          </div>

          {/* Input card — overlaid on bottom of image */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 bg-white border border-[#C6C6C6] rounded-[20px] px-3 py-3">
            {/* Email input row */}
            <div className="flex items-center gap-2 w-full border border-black/10 rounded-[12px] px-3 py-2 h-[52px]">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none" className="flex-shrink-0 text-[#C6C6C6]">
                <rect x="1" y="1" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.4" />
                <path d="M1 4l9 6 9-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                className="flex-1 min-w-0 bg-transparent outline-none text-sm text-black placeholder:text-[#C6C6C6]"
              />
            </div>

            {/* Full-width button */}
            <button
              type="button"
              className="w-full bg-black text-white font-bold rounded-full py-3.5 text-sm hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
            >
              Get Your Personalized Plan
              <Image src="/arrow-right.svg" alt="" width={14} height={14} />
            </button>

            {/* Note */}
            <p className="flex items-center justify-center gap-1.5 text-xs text-[#7C8268] text-center w-full pb-1">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none" className="flex-shrink-0">
                <path d="M6 1C4.34 1 3 2.34 3 4v2H2v7h8V6H9V4c0-1.66-1.34-3-3-3zm0 1.5c.83 0 1.5.67 1.5 1.5v2h-3V4c0-.83.67-1.5 1.5-1.5z" fill="currentColor" />
              </svg>
              Takes 60 Seconds. No Commitment.
            </p>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          DESKTOP  (xl+)
      ════════════════════════════════ */}
      <div className="hidden xl:block">
        <div
          className="
            relative w-full max-w-[1920px] mx-auto overflow-hidden
            min-h-[1018px]
          "
        >
          {/* Woman image — absolute, center-right */}
          <div className="absolute top-[-100px] bottom-0 z-0 left-[10%] right-0">
            <Image
              src="/women color.png"
              alt="Personalized weight loss plan"
              fill
              className="object-cover object-top"
              priority
            />
          </div>

          {/* Left column */}
          <div
            className="
              relative z-10
              flex flex-col gap-5 xl:gap-6
              w-full max-w-[653px]
              mx-[75px]
              pt-[169px]
              pb-[180px]
            "
          >
            <div className="flex flex-col gap-4 xl:gap-6">
              <h2 className="text-[60px] font-bold text-black leading-[1.15]">
                <em className="font-serif font-normal italic">Lose Weight</em>{" "}
                With a Plan Made Just For You
              </h2>
              <p className="text-[24px] font-medium text-[#7C8268] leading-7 max-w-[458px]">
                GLP-1 weight management. Longevity protocols. Microdosed therapy,
                tailored to you. All in one place, all built around your next small step.
              </p>
            </div>

            {/* Stars + HIPAA */}
            <div className="flex items-center gap-6">
              <div className="flex flex-col gap-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="20" height="20" viewBox="0 0 18 18" fill="#F8B800">
                      <path d="M9 1.5l2.09 4.24 4.67.68-3.38 3.29.8 4.65L9 12.02l-4.18 2.2.8-4.65L2.24 6.42l4.67-.68z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[24px] text-[#7C8268]">Trusted by 50,000+ members</span>
              </div>
              <span className="w-[2px] h-15 bg-[#7C8268] flex-shrink-0" />
              <div className="flex items-center gap-3 text-[24px] text-[#7C8268]">
                <svg width="30" height="40" viewBox="0 0 14 16" fill="none" className="flex-shrink-0">
                  <path d="M7 1L1 4v4c0 3.31 2.58 6.41 6 7.16C10.42 14.41 13 11.31 13 8V4L7 1z" stroke="#7C8268" strokeWidth="1.25" strokeLinejoin="round" />
                  <path d="M4.5 8l2 2 3-3" stroke="#7C8268" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                HIPAA compliant &amp; Your Data is Safe
              </div>
            </div>
          </div>

          {/* Feature cards */}
          <div
            className="
              flex flex-col gap-8 2xl:gap-10
              absolute right-[60px] 2xl:right-[100px]
              top-[430px] -translate-y-1/2
              w-[300px] 2xl:w-[347px]
              z-20
            "
          >
            {features.map((f) => (
              <div key={f.id} className="flex items-start w-full" style={cardStyle}>
                <div className="w-9 h-9 rounded-full bg-[#F8FFA1] flex items-center justify-center flex-shrink-0 border border-black/10">
                  {f.icon}
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="font-bold text-black text-[20px] md:text-[24px] leading-snug">{f.title}</p>
                  <p className="text-[16px] md:text-[20px] text-[#1C1E16]">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            className="
              absolute bottom-[60px] 2xl:bottom-[80px]
              left-1/2 -translate-x-1/2
              w-[92%] max-w-[1100px] 2xl:max-w-[1189px]
              z-10 flex flex-col items-center gap-3
              bg-white border border-[#C6C6C6] rounded-[20px]
            "
          >
            <div className="w-full flex items-center gap-3 px-3 py-3 xl:py-4">
              <div className="flex items-center gap-2.5 flex-1 min-w-0 pl-1 border border-black/10 rounded-[12px] px-3 py-2 h-[62px]">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.16667 14C3.5 14 3.5 16.0883 3.5 18.6667V19.8333C3.5 23.0533 3.5 25.6667 9.33333 25.6667H18.6667C23.3333 25.6667 24.5 23.0533 24.5 19.8333V18.6667C24.5 16.0883 24.5 14 19.8333 14C18.6667 14 18.34 14.245 17.7333 14.7L16.5433 15.96C15.1667 17.43 12.8333 17.43 11.445 15.96L10.2667 14.7C9.66 14.245 9.33333 14 8.16667 14Z" stroke="#292D32" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22.1668 14.0007V7.00065C22.1668 4.42232 22.1668 2.33398 17.5002 2.33398H10.5002C5.8335 2.33398 5.8335 4.42232 5.8335 7.00065V14.0007" stroke="#292D32" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12.3086 10.7676H16.1936" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  className="flex-1 min-w-0 bg-transparent outline-none text-base text-black placeholder:text-[#C6C6C6]"
                />
              </div>
              <button
                type="button"
                className="flex-shrink-0 bg-black text-white font-bold rounded-full px-6 py-3 text-base 2xl:text-[18px] hover:bg-zinc-800 transition-colors whitespace-nowrap flex items-center gap-2"
              >
                Get Your Personalized Plan
                <Image src="/arrow-right.svg" alt="" width={16} height={16} />
              </button>
            </div>
            <p className="flex items-center justify-center gap-1.5 text-sm text-[#7C8268] pb-4 w-full text-center">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none" className="flex-shrink-0">
                <path d="M6 1C4.34 1 3 2.34 3 4v2H2v7h8V6H9V4c0-1.66-1.34-3-3-3zm0 1.5c.83 0 1.5.67 1.5 1.5v2h-3V4c0-.83.67-1.5 1.5-1.5z" fill="currentColor" />
              </svg>
              Takes 60 Seconds. No Commitment.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}
