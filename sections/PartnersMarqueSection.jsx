import Image from "next/image";

const partners = [
  { name: "UnitedHealthcare", src: "/img7.png" },
  { name: "Optum",            src: "/img2.png" },
  { name: "Cigna",            src: "/img3.png" },
  { name: "Yahoo",            src: "/img4.png" },
  { name: "WebMD",            src: "/img5.png" },
  { name: "Merck",            src: "/img6.png" },
];

// Each item owns its trailing space via marginRight so -50% lands
// exactly at item 7, making the loop pixel-perfect seamless.
const GAP = 80;

export default function PartnersMarqueeSection() {
  const track = [...partners, ...partners];

  return (
    <section
      className="w-full overflow-hidden h-[100px] md:h-[164px] flex items-center"
      style={{
        paddingTop: "16px",
        paddingBottom: "16px",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
        backgroundColor: "#DFEEE2",
      }}
    >
      <div
        className="flex items-center w-max"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        {track.map((partner, i) => (
          <div
            key={i}
            className="shrink-0 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 flex items-center"
            style={{ marginRight: GAP }}
          >
            <Image
              src={partner.src}
              alt={partner.name}
              width={253}
              height={100}
              className="w-[120px] sm:w-[160px] md:w-[200px] lg:w-[253px] h-auto object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
