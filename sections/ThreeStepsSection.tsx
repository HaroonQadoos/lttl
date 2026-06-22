import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: 1,
    image: "/step1.png",
    bg: "#FCF8F0",
    title: "Take a Free 2-Minute Assessment",
    description:
      "Answer a few quick questions to help us understand your goals and medical background. No cost, no obligation.",
  },
  {
    number: 2,
    image: "/step2.png",
    bg: "#FDF7F5",
    title: "Get Prescribed Easily",
    description:
      "A qualified doctor will review your answers and create a personalized plan for your weight loss journey.",
  },
  {
    number: 3,
    image: "/step3.png",
    bg: "#F9F4F0",
    title: "Begin Your Journey",
    description:
      "Get your prescription delivered straight to your door with free shipping, and start your wellness journey now.",
  },
];

export default function ThreeStepsSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 xl:py-20 2xl:py-24">
      <div
        className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 xl:px-0 flex flex-col items-center"
        style={{ gap: "40px" }}
      >
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl xl:text-[60px] font-bold text-black text-center leading-tight">
          Three{" "}
          <em className="font-serif font-normal italic">Lttl Steps</em>{" "}
          to a Lot Better
        </h2>

        {/* Cards row */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-[32px]">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col overflow-hidden"
              style={{
                borderRadius: "16px",
                border: "1px solid rgba(0,0,0,0.05)",
                backgroundColor: step.bg,
                height: "clamp(360px, 30vw, 460px)",
              }}
            >
              {/* Number badge + image area */}
              <div className="relative flex-1 flex items-center justify-center p-4">
                {/* Badge */}
                <span
                  className="absolute top-4 left-4 z-10 flex items-center justify-center rounded-full text-black font-bold text-md xl:text-[32px]"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "#FEE291",
                  }}
                >
                  {step.number}
                </span>

                {/* Image */}
                <div className="relative w-full h-full">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2 px-6 pb-6">
                <h3 className="text-base xl:text-[28px] font-bold text-black">
                  {step.title}
                </h3>
                <p className="text-sm xl:text-[18px] text-[#7C8268] leading-snug">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="#"
          className="inline-flex items-center gap-2 bg-black text-white font-bold rounded-full px-8 py-3.5 text-sm xl:text-[24px] hover:bg-zinc-800 transition-colors"
        >
          Get Started{" "}
          <Image src="/arrow-right.svg" alt="" width={25} height={20} />
        </Link>
      </div>
    </section>
  );
}
