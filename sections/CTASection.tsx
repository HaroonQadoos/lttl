import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="w-full bg-white py-40 px-4 sm:px-8 xl:px-10 2xl:px-0">
      <div
        className="w-full max-w-[1426px] mx-auto flex flex-col lg:flex-row items-center overflow-hidden gap-[0px] md:gap-[40px]"
        style={{
          borderRadius: 40,
          border: "1px solid rgba(0,0,0,0.05)",
          background: "linear-gradient(130deg, #FFFDE0 0%, rgba(255,253,224,0) 50%, #FFFDE0 100%)",
          // padding: "80px 60px",
          minHeight: 601,
         
        }}
      >
        {/* Left column */}
        <div className="flex flex-col gap-6 flex-1 min-w-0 py-[40px] md:py-[80px] px-[40px] md:px-[60px]">
          <h2
            className="text-[36px] sm:text-[48px] xl:text-[60px]"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 700,
              lineHeight: "110%",
              color: "#171717",
              margin: 0,
            }}
          >
            Ready to Feel a{" "}
            <em
              style={{
                fontStyle: "italic",
                fontWeight: 400,
                fontFamily: "Georgia, serif",
              }}
            >
              Lttl Better?
            </em>
          </h2>

          <p
            className="text-[16px] sm:text-[18px] xl:text-[20px]"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 400,
              lineHeight: "150%",
              color: "#555555",
              margin: 0,
              maxWidth: 520,
            }}
          >
            It starts with one small step. Take the quiz, meet your clinician,
            and let us build your plan on your terms, at your pace.
          </p>

          <Link
            href="#"
            className="inline-flex items-center gap-2 self-start hover:bg-zinc-800 transition-colors"
            style={{
              backgroundColor: "#171717",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "16px 28px",
              fontFamily: "Outfit, sans-serif",
              fontWeight: 600,
              fontSize: 18,
              lineHeight: "100%",
              textDecoration: "none",
            }}
          >
            Start With Lttl
            <Image src="/arrow-right.svg" alt="" width={18} height={18} />
          </Link>
        </div>

        {/* Right column — image */}
        <div
          className="relative flex-shrink-0 w-full lg:w-auto"
          style={{ height: 647, width: 481 }}
        >
          <Image
            src="/women athlete.png"
            alt="Woman in workout clothes"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
