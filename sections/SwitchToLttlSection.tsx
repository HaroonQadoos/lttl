const CARDS = [
  {
    bgColor: "#FCF8F0",
    title: "Guaranteed Pricing",
    description:
      "What you see is what you pay. No hidden fees, no sudden increases, just transparent pricing you can rely on every month.",
  },
  {
    bgColor: "#FDF7F5",
    title: "Personalized Care",
    description:
      "Your treatment is tailored to your body, goals, and progress guided by licensed providers every step of the way.",
  },
  {
    bgColor: "#F9F4F0",
    title: "Hassle-Free Transition",
    description:
      "Switching is simple. We handle all the details for you, so you can continue your treatment seamlessly without interruption.",
  },
];

export default function SwitchToLttlSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 xl:py-20 2xl:py-24">
      <div
        className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 xl:px-0 flex flex-col items-center"
        style={{ gap: "40px" }}
      >
        {/* Heading block */}
        <div className="flex flex-col items-center gap-4 text-center w-full">
          <h2 className="text-3xl sm:text-4xl xl:text-[60px] font-bold text-black leading-tight">
            <em className="font-serif font-normal italic">Switch to Lttl</em>{" "}
            and Keep Your Current Dose
          </h2>
          <p className="text-base sm:text-xl xl:text-[24px] text-[#555555] leading-snug">
            No surprises. No price hikes. Just consistent care tailored for you
          </p>
        </div>

        {/* Cards grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 xl:gap-[32px]">
          {CARDS.map((card, i) => (
            <div
              key={i}
              className="flex flex-col"
              style={{
                borderRadius: "32px",
                padding: "24px",
                border: "1px solid rgba(0,0,0,0.05)",
                backgroundColor: card.bgColor,
                gap: "40px",
              }}
            >
              {/* Checkmark icon */}
              <div className="flex justify-center">
                <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="70" height="70" rx="35" fill="#FEE291"/>
                  <path d="M26.6665 36.6667L31.6665 41.6667L43.3332 30" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              {/* Text content */}
              <div className="flex flex-col text-center" style={{ gap: "12px" }}>
                <h3
                  className="font-bold text-black leading-snug"
                  style={{ fontSize: "28px", margin: 0 }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-[#555555] leading-relaxed"
                  style={{ fontSize: "20px", margin: 0 }}
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
