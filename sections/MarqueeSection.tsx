const items = [
  {
    label: "Board Certified Physicians",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "FDA Registered Pharmacy Partners",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9h6M12 6v6" />
        <path d="M9 15l6 0M9 15l3 3 3-3" />
      </svg>
    ),
  },
  {
    label: "HIPAA Compliant & Fully Confidential",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    label: "Shipped to Your Door",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: "4.9★ from 2,000+ Reviews",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

const Separator = () => (
  <span className="mx-6 text-[#7C8268]/40 text-lg select-none">|</span>
);

export default function MarqueeSection() {
  const track = [...items, ...items];

  return (
    <section className="w-full overflow-hidden py-5" style={{ backgroundColor: "rgba(255, 208, 188, 0.56)" }}>
      <div
        className="flex w-max"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        {track.map((item, i) => (
          <span key={i} className="flex items-center shrink-0 text-sm font-medium text-[#3a3a3a]">
            <span className="flex items-center gap-2 px-6">
              <span className="text-[#7C8268]">{item.icon}</span>
              {item.label}
            </span>
            {/* {i !== track.length - 1 && <Separator />} */}
          </span>
        ))}
      </div>
    </section>
  );
}
