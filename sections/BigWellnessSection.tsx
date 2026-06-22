"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const CARDS = [
  {
    id: "steps",
    image: "/simple step.png",
    bg: "",
  },
  {
    id: "weight-loss",
    image: "/semiglu.png",
    title: "Weight Loss",
    description: "Clinician-prescribed GLP-1s, compounded and delivered to your door.",
    bg: "linear-gradient(130deg, #FFFDE0 0%, rgba(255,253,224,0) 50%, #FFFDE0 100%)",
  },
  {
    id: "longevity",
    image: "/trep.png",
    title: "Longevity",
    description: "Peptide protocols designed to help you recover faster, age slower, and feel sharper.",
    bg: "linear-gradient(130deg, #FEF0EC 0%, rgba(254,240,236,0) 50%, #FEF0EC 100%)",
  },
  {
    id: "hormone-health",
    image: "/glutha.png",
    title: "Hormone Health",
    description: "Personalized hormone support to restore balance, energy, and vitality.",
    bg: "linear-gradient(130deg, #F0FAEE 0%, rgba(240,250,238,0) 50%, #F0FAEE 100%)",
  },
];

export default function BigWellnessSection() {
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
          <h2 className="text-[32px] sm:text-3xl xl:text-[40px] 2xl:text-[60px] font-bold text-black leading-tight">
            <em className="font-serif font-normal italic">Big Wellness</em>{" "}
            Doesn&apos;t Have to Feel Complicated
          </h2>

          <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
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
          className="flex gap-5 overflow-x-auto pb-2 select-none scrollbar-hide"
          style={{
            cursor: isGrabbing ? "grabbing" : "grab",
            scrollSnapType: "x mandatory",
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          {CARDS.map((card, index) => (
            <div
              key={card.id}
              data-card
              className="relative flex-shrink-0 rounded-2xl md:rounded-[40px] overflow-hidden w-[80vw] md:w-[350px] lg:w-[546px] border border-black/5"
              style={{
                height: "clamp(380px, 50vw, 779px)",
                scrollSnapAlign: "start",
              }}
            >
              {index === 0 ? (
                /* First card: full bg image with text overlay */
                <>
                  <Image
                    src={card.image}
                    alt={card.title ?? ""}
                    fill
                    className="object-cover pointer-events-none"
                    draggable={false}
                  />
                  {card.title && (
                    <div className="absolute top-0 left-0 right-0 p-6 xl:p-8 flex flex-col items-center text-center gap-1 md:gap-3">
                      <h3 className="text-white font-bold leading-tight text-[20px] xl:text-[28px] 2xl:text-[40px]">
                        {card.title}
                      </h3>
                      {card.description && (
                        <p className="text-white/80 text-[12px] md:text-[32px] leading-relaxed">
                          {card.description}
                        </p>
                      )}
                    </div>
                  )}
                </>
              ) : (
                /* Other cards: light bg, text on top, image below */
                <div className="flex flex-col h-full" style={{ background: card.bg || "#F9F9F4" }}>
                  {/* Text */}
                  <div className="flex flex-col items-center text-center gap-2 md:gap-3 p-6 xl:p-8">
                    {card.title && (
                      <h3 className="text-black font-bold leading-tight text-[20px] xl:text-[28px] 2xl:text-[40px]">
                        {card.title}
                      </h3>
                    )}
                    {card.description && (
                      <p className="text-[#7C8268] text-[12px] md:text-[32px] leading-relaxed">
                        {card.description}
                      </p>
                    )}
                  </div>

                  {/* Image */}
                  <div className="relative flex-1 w-full">
                    <Image
                      src={card.image}
                      alt={card.title ?? ""}
                      fill
                      className="object-contain pointer-events-none"
                      draggable={false}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile-only centered buttons below slider */}
        <div className="flex sm:hidden justify-center items-center gap-4 mt-6">
          <button
            onClick={() => scroll("prev")}
            onMouseEnter={() => setPrevHovered(true)}
            onMouseLeave={() => setPrevHovered(false)}
            className="cursor-pointer w-11 h-11 rounded-full border-2 border-black flex items-center justify-center transition-all duration-200"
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
            className="cursor-pointer w-11 h-11 rounded-full border-2 border-black flex items-center justify-center transition-all duration-200"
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
    </section>
  );
}
