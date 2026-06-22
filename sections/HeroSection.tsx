import Link from "next/link";
import Image from "next/image";

const features = [
  "Unlimited 24/7 support",
  "No hidden fees",
  "No insurance required",
  "Same price, every dose",
];

export default function HeroSection() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="
        flex flex-col lg:flex-row items-center
        gap-8 sm:gap-10 lg:gap-12 xl:gap-16 2xl:gap-[163px]
        w-full max-w-[1720px] mx-auto
        px-4 sm:px-8 lg:px-10 xl:px-0 2xl:px-[0px]
        py-10 sm:py-12 lg:py-14 2xl:py-16
      ">

        {/* ── LEFT COLUMN ── */}
        <div className="flex flex-col gap-5 sm:gap-7 lg:gap-8 2xl:gap-10 w-full lg:flex-1 min-w-0">

          {/* Watermark letter */}
          <span className="
            text-[60px] sm:text-[80px] lg:text-[90px] 2xl:text-[120px]
            leading-none font-bold italic text-[#7C8268]/20 select-none
            -mb-3 sm:-mb-4 lg:-mb-5
          ">
            W
          </span>

          {/* Heading */}
          <h1 className="
            text-[32px] sm:text-[42px] lg:text-[44px] xl:text-[54px] 2xl:text-[64px]
            leading-[1.1] font-italic text-black font-serif
            border-b-[10px] sm:border-b-[13px] border-[#F8FFA1]
            w-max max-w-full
          ">
            Done a Lttl Differently
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-base lg:text-base xl:text-lg 2xl:text-[24px] leading-7 text-[#7C8268] max-w-[520px]">
            GLP-1 weight management. Longevity protocols. Microdosed therapy,
            tailored to you. All in one place, all built around your next small step.
          </p>

          {/* Social proof row */}
          <div className="flex items-center gap-2 sm:gap-3 bg-[#DFEEE2] rounded-full px-3 sm:px-5 py-2 w-max">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#d4c8b0] border-2 border-white overflow-hidden"
                />
              ))}
            </div>
            <span className="bg-[#F8FFA1] text-black text-xs font-bold px-2 sm:px-2.5 py-1 rounded-full">
              4444+
            </span>
            <span className="text-xs sm:text-sm text-[#7C8268] font-medium">
              Join thousands of happy clients
            </span>
          </div>

          {/* CTA button */}
          <div className="flex flex-col gap-2">
            <Link
              href="#"
              className="
                inline-flex items-center gap-2 self-start
                bg-black text-white font-bold rounded-full
                text-sm sm:text-base lg:text-base xl:text-[18px] 2xl:text-[20px]
                px-5 sm:px-7 2xl:px-8 py-3 sm:py-3.5 2xl:py-4
                hover:bg-zinc-800 transition-colors
              "
            >
              Take a Lttl Quiz
              <Image src="/arrow-right.svg" alt="" width={16} height={16} />
            </Link>
            <p className="text-xs sm:text-sm xl:text-base 2xl:text-[24px] text-[#7C8268]">
              Clinician-reviewed plans. No contracts. Cancel anytime.
            </p>
          </div>
        </div>

        {/* ── RIGHT COLUMN — video frame ── */}
        <div className="
          relative flex-shrink-0 overflow-hidden bg-zinc-100
          rounded-2xl sm:rounded-3xl 2xl:rounded-4xl
          w-full
          h-[510px]
          lg:h-[895px] lg:w-[812px]
        ">
          <video
            src="/hero video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Feature checkmarks — bottom overlay */}
          <div className=" h-[126px] lg:h-[144px]
            absolute
            bottom-3 left-3 right-3
            sm:bottom-6 sm:left-6 sm:right-6
            lg:bottom-4 lg:left-4 lg:right-4
            xl:bottom-6 xl:left-6 xl:right-6
            2xl:bottom-10 2xl:left-8 2xl:right-8
            rounded-xl sm:rounded-2xl 2xl:rounded-3xl
            bg-gradient-to-b from-[#F8FFA1]/20 to-[#F8FFA1]/0 backdrop-blur-lg
            px-3 py-2.5 sm:px-6 sm:py-4 lg:px-4 lg:py-3 xl:px-6 xl:py-5 2xl:px-8 2xl:py-6
            grid grid-cols-1 md:grid-cols-2
            gap-x-2 sm:gap-x-6 sm:gap-y-2 lg:gap-x-3 xl:gap-x-5 2xl:gap-x-8
          ">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-1.5 sm:gap-2 text-white font-medium text-[18px] lg:text-[24px]">
                <svg className="w-3 h-3 sm:w-5 sm:h-5 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {feature}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
