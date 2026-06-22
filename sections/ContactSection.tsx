import Image from "next/image";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section
      className="w-full px-8 xl:px-[100px] py-[40px] md:py-[80px]"
      style={{
        background: "linear-gradient(135deg, #FAEEEA 0%, #FFFFFF 50%, #FAEEEA 110%)",
        borderTop: "1px solid rgba(0,0,0,0.05)",
        
      }}
    >
      <div className="w-full max-w-[1720px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left column */}
        <div className="flex flex-col gap-6 flex-1 min-w-0">
          <h2
            className="text-[36px] sm:text-[48px] xl:text-[60px]"
            style={{
              fontFamily: " Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              lineHeight: "110%",
              color: "#171717",
              margin: 0,
            }}
          >
            Contact{" "}
            <em
              style={{
                fontStyle: "",
                fontWeight: 700,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              Us
            </em>
          </h2>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
             <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.16667 14C3.5 14 3.5 16.0883 3.5 18.6667V19.8333C3.5 23.0533 3.5 25.6667 9.33333 25.6667H18.6667C23.3333 25.6667 24.5 23.0533 24.5 19.8333V18.6667C24.5 16.0883 24.5 14 19.8333 14C18.6667 14 18.34 14.245 17.7333 14.7L16.5433 15.96C15.1667 17.43 12.8333 17.43 11.445 15.96L10.2667 14.7C9.66 14.245 9.33333 14 8.16667 14Z" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M22.1668 14.0007V7.00065C22.1668 4.42232 22.1668 2.33398 17.5002 2.33398H10.5002C5.8335 2.33398 5.8335 4.42232 5.8335 7.00065V14.0007" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.3086 10.7676H16.1936" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M11.3398 7.26758H17.1732" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

              <span className="text-[22px] md:text-[32px]"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 600,
                  
                  color: "#171717",
                }}
              >
                hello@lttl.com
              </span>
            </div>

            <p className="text-[18px] md:text-[24px]"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 400,
                lineHeight: "150%",
                color: "#555555",
                margin: 0,
              }}
            >
              Access your patient portal for 24/7 support
            </p>
          </div>

          <Link
            href="#"
            className="w-full md:w-auto inline-flex items-center gap-2 justify-center md:self-start hover:bg-zinc-800 transition-colors"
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
            Go to Your Portal
            <Image src="/arrow-right.svg" alt="" width={18} height={18} />
          </Link>
        </div>

        {/* Right column — trust badges */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-6 flex-shrink-0">
          {/* LegitScript badge */}
          <div
            className="w-[163px] h-[176px] flex flex-col items-center justify-center gap-1"
          >
               <img src={"/Legit.png"}></img>
          </div>

          <div className="flex items-center gap-4">
            {/* Made in USA badge */}
            <div
              className="w-[149px] h-[57.1px] flex items-center gap-2 px-4 py-2"
         
            >
                 <img src={"/Usa.png"}></img>
            </div>

            {/* HIPAA badge */}
            <div
              className="w-[119px] h-[68px] flex items-center gap-2 px-4 py-2"
            >
            <img src={"/Hippa.png"} className=""></img>
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
