"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const plans = [
  {
    id: "semaglutide",
    name: "Compounded Semaglutide",
    image: "/semaglutide.jpg",
    bg: "linear-gradient(135deg, #7aab8a 0%, #a8c9a0 40%, #cfe0c4 100%)",
    bullets: [
      "Clinically backed GLP-1 treatment",
      "Steady, consistent weight loss",
      "Ideal for first-time users",
    ],
  },
  {
    id: "tirzepatide",
    name: "Compounded Tirzepatide",
    image: "/tirzepatide.png",
    bg: "linear-gradient(135deg, #93b860 0%, #bdd48a 40%, #deedb8 100%)",
    bullets: [
      "Dual-action GLP-1 + GIP support",
      "Enhanced appetite & metabolic control",
      "Designed for accelerated results",
    ],
  },
  {
    id: "oral",
    name: "Oral Weight Support",
    image: "/oral-weight.jpg",
    bg: "linear-gradient(135deg, #b89ac8 0%, #d0b8dc 40%, #e8d4f0 100%)",
    bullets: [
      "Daily support for appetite & cravings",
      "Non-injectable, easy to follow option",
      "Designed to complement your plan",
    ],
  },
];

export default function TreatmentPlanSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [prevHovered, setPrevHovered] = useState(false);
  const [nextHovered, setNextHovered] = useState(false);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    isDragging.current = true;
    dragStartX.current = e.pageX - sliderRef.current.offsetLeft;
    dragScrollLeft.current = sliderRef.current.scrollLeft;
    setIsGrabbing(true);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.5;
    sliderRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const stopDrag = () => {
    isDragging.current = false;
    setIsGrabbing(false);
  };

  const scroll = (dir: "prev" | "next") => {
    if (!sliderRef.current) return;
    const card = sliderRef.current.querySelector("[data-card]") as HTMLElement | null;
    const cardWidth = card?.offsetWidth ?? 420;
    const gap = 20;
    sliderRef.current.scrollBy({
      left: dir === "next" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white py-14 sm:py-16 xl:py-20 2xl:py-24">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 xl:px-[0px]">

        {/* Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-10 xl:mb-12">
          <h2 className="text-2xl sm:text-3xl xl:text-[40px] 2xl:text-[60px] font-bold text-black leading-tight">
            Choose Your{" "}
            <em className="font-serif font-normal italic">Treatment Plan</em>
          </h2>

          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => scroll("prev")}
              onMouseEnter={() => setPrevHovered(true)}
              onMouseLeave={() => setPrevHovered(false)}
              className="cursor-pointer w-10 h-10 xl:w-15 xl:h-15 rounded-full border-2 border-black flex items-center justify-center transition-all duration-200"
              style={{ background: prevHovered ? "#000" : "transparent" }}
              aria-label="Previous"
            >
              <svg style={{ transform: "rotate(180deg)" }} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.4299 5.92969L20.4999 11.9997L14.4299 18.0697" stroke={prevHovered ? "#fff" : "#000"} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3.5 12H20.33" stroke={prevHovered ? "#fff" : "#000"} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => scroll("next")}
              onMouseEnter={() => setNextHovered(true)}
              onMouseLeave={() => setNextHovered(false)}
              className="cursor-pointer w-10 h-10 xl:w-15 xl:h-15 rounded-full border-2 border-black flex items-center justify-center transition-all duration-200"
              style={{ background: nextHovered ? "#000" : "transparent" }}
              aria-label="Next"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.4299 5.92969L20.4999 11.9997L14.4299 18.0697" stroke={nextHovered ? "#fff" : "#000"} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3.5 12H20.33" stroke={nextHovered ? "#fff" : "#000"} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-9 overflow-x-auto pb-2 select-none scrollbar-hide"
          style={{
            cursor: isGrabbing ? "grabbing" : "grab",
            scrollSnapType: "x mandatory",
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          {plans.map((plan) => (
            <div
              key={plan.id}
              data-card
              className="
                flex flex-col flex-shrink-0 rounded-2xl xl:rounded-3xl overflow-hidden
                border border-black/10
                w-full md:w-[350px] lg:w-[547px] 
              "
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Image / gradient area */}
              <div
                className="relative flex items-center justify-center"
                style={{
                  background: plan.bg,
                  height: "clamp(200px, 20vw, 420px)",
                }}
              >
                <Image
                  src={plan.image}
                  alt={plan.name}
                  fill
                  className="object-cover pointer-events-none"
                  draggable={false}
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4 bg-white p-3 xl:p-4 2xl:p-4 flex-1">
                <h3 className="text-lg xl:text-xl 2xl:text-[28px] font-bold text-black">
                  {plan.name}
                </h3>

                <ul className="flex flex-col gap-2 itmes-center">
                  {plan.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-sm xl:text-[24px] text-[#7C8268]"
                    >
                      <span className="text-[#7C8268] mt-px leading-none text-base"><Image src="/arrow-right.svg" alt="" width={25} height={20} className="invert" /></span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="bg-black/10 h-[0.5] w-full mt-4"></div>

                <div className="flex flex-col gap-3 mt-auto pt-3">
                  <Link
                    href="#"
                    className="w-full text-center bg-black text-white font-bold rounded-full py-3 text-sm xl:text-[24px] hover:bg-zinc-800 transition-colors"
                  >
                    Get Started <span><Image src="/arrow-right.svg" alt="" width={25} height={20} className="inline-block" /></span>
                  </Link>
                  <Link
                    href="#"
                    className="w-full text-center text-black font-bold rounded-full py-2.5 text-sm xl:text-[24px] border border-black/20 hover:bg-zinc-50 transition-colors"
                  >
                    Important Info <span><Image src="/arrow-right.svg" alt="" width={25} height={20} className="inline-block invert" /></span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
