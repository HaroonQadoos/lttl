
"use client";
const testimonials = [
  {
    name: "Marcus T., Denver CO",
    avatar: "/avatar1.png",
    text: "I lost 24 lbs in 12 weeks with my GLP-1 program. The process was seamless and the care team was incredibly supportive every step of the way.",
  },
  {
    name: "Sarah L., Austin TX",
    avatar: "/avatar2.png",
    text: "Finally a program that actually works. The personalized care made all the difference. I feel sharper, healthier and more confident than ever.",
  },
  {
    name: "James R., New York NY",
    avatar: "/avatar3.png",
    text: "Switching was so simple. They handled all the details for me so I could continue my treatment without any interruption whatsoever.",
  },
  {
    name: "Priya M., San Diego CA",
    avatar: "/avatar4.png",
    text: "Big wellness doesn't have to feel complicated. Lttl proved that to me. Results in weeks, not months. Highly recommend to everyone.",
  },
  {
    name: "David K., Chicago IL",
    avatar: "/avatar5.png",
    text: "The compounded GLP-1 delivered straight to my door changed everything. Zero hassle, maximum results. Genuinely life-changing experience.",
  },
  {
    name: "Olivia W., Miami FL",
    avatar: "/avatar6.png",
    text: "I was skeptical at first but the longevity protocols work. I recover faster, feel sharper and have more energy than I did a decade ago.",
  },
];

const GAP = 24;

const AVATAR_COLORS = [
  "#C8D8CC", "#D8C8CC", "#C8CCD8", "#D8D0C8", "#CCD8C8", "#D0C8D8",
];

function Avatar({ name, src, size = 60 }) {
  const initials = name
    .split(",")[0]
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  const color = AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
  return (
    <div
      className="shrink-0 rounded-full overflow-hidden flex items-center justify-center"
      style={{ width: size, height: size, background: color }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = "none";
          e.currentTarget.parentElement.querySelector("span").style.display =
            "flex";
        }}
      />
      <span
        className="hidden items-center justify-center text-white font-semibold select-none"
        style={{ fontSize: size * 0.35, width: size, height: size }}
      >
        {initials}
      </span>
    </div>
  );
}

function StarRating({ count = 5 }) {
  return (
    <div className="flex items-center gap-[3.5px] md:gap-[2px]">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 20 20" fill="#1C1E16">
          <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ name, avatar, text }) {
  return (
    <div
      className="shrink-0 flex flex-col p-5 md:py-8 md:px-6 w-[400px] md:w-[555px]"
      style={{
        borderRadius: 32,
        border: "1px solid rgba(0,0,0,0.08)",
        gap: 10,
        background: "rgba(255,255,255,0.20)",
        marginRight: GAP,
        boxSizing: "border-box",
      }}
    >
      {/* Header: [avatar + name] on left, stars on right */}
      <div
        className="flex items-center justify-between shrink-0"
        style={{ height: 60 }}
      >
        <div className="flex items-center" style={{ gap: 12 }}>
          <Avatar name={name} src={avatar} size={48} />
          <span
            className="text-base md:text-lg"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 400,
              color: "#7C8268",
              whiteSpace: "nowrap",
            }}
          >
            — {name}
          </span>
        </div>
        <StarRating />
      </div>

      {/* Body text */}
      <p
        className="text-base md:text-2xl leading-[140%] "
        style={{
          fontFamily: "Outfit, sans-serif",
          fontWeight: 400,
          color: "#7C8268",
          margin: 0,
        }}
      >
        {text}
      </p>
    </div>
  );
}

function MarqueeRow({ items, reverse = false }) {
  const track = [...items, ...items];
  return (
    <div className="w-full overflow-hidden">
      <div
        className="flex items-stretch w-max"
        style={{
          animation: `${reverse ? "marquee-reverse" : "marquee"} 36s linear infinite`,
        }}
      >
        {track.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsMarqueeSection() {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundColor: "#FFFFFF",
        paddingTop: 80,
        paddingBottom: 80,
        display: "flex",
        flexDirection: "column",
        gap: 40,
      }}
    >
      <div className="text-center mb-8 px-4">
        <h2 className="text-[32px] md:text-[60px]"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 600,
          
            color: "#1A1A1A",
          }}
        >
          Big Results.{" "}
          <em style={{ fontStyle: "italic", fontWeight: 400 }}>Lttl</em> Effort.
        </h2>
      </div>

      <MarqueeRow items={testimonials} reverse={false} />
      <MarqueeRow items={testimonials} reverse={true} />
    </section>
  );
}
