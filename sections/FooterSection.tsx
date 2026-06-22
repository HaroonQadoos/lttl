import Link from "next/link";

const LINKS = {
  company: [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Plans", href: "#" },
  ],
  weightLoss: [
    { label: "Semaglutide Injection", href: "#" },
    { label: "Tirzepatide Injection", href: "#" },
    { label: "Semaglutide Pill", href: "#" },
    { label: "Tirzepatide Pill", href: "#" },
  ],
  longevity: [
    { label: "NAD+", href: "#" },
    { label: "Sermorelin", href: "#" },
    { label: "B12", href: "#" },
    { label: "Glutathione", href: "#" },
  ],
  microdose: [
    { label: "Semaglutide - Compounded", href: "#" },
    { label: "Semaglutide - Pill", href: "#" },
    { label: "Tirzepatide - Compounded", href: "#" },
    { label: "Tirzepatide - Pill", href: "#" },
  ],
};

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[12px] md:text-[20px]"
        style={{
          fontFamily: "Outfit, sans-serif",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#F8FFA1",
          margin: 0,
        }}
      >
        {title}
      </p>
      <ul className="flex flex-col gap-2 list-none p-0 m-0">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 400,
                color: "rgba(250, 252, 242, 0.8)",
                textDecoration: "none",
                lineHeight: "150%",
              }}
              className="hover:text-white transition-colors text-[14px] md:text-[20px]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FooterSection() {
  return (
    <footer
      style={{
        backgroundColor: "#1C1E16",
        backgroundImage: "linear-gradient(135deg, rgba(248,255,161,0.25) 0%, transparent 50%, rgba(248,255,161,0.25) 110%)",
        paddingTop: 60,
        paddingBottom: 24,
      }}
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 xl:px-[100px]">
        {/* Top grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-40 pb-10">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-4">
            <span
              style={{
                fontFamily: "Fraunces, sans-serif",
                fontWeight: 700,
                fontSize: 40,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              Lttl
            </span>
            <p className="w-full md:w-[400px] text-[14px] md:text-[20px]"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 400,
                lineHeight: "160%",
                color: "rgba(250, 252, 242, 0.6)",
                margin: 0,
                
              }}
            >
              A lttl goes a long way. Evidence-based wellness, Lttl by Lttl.
            </p>
            {/* Social icons */}
            <div className="hidden md:flex items-center gap-3 mt-1">
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="hover:opacity-75 transition-opacity"
              >
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M21 11H19C18.6056 10.9984 18.2147 11.0748 17.85 11.225C17.4853 11.3752 17.1539 11.5961 16.875 11.875C16.5961 12.1539 16.3752 12.4853 16.225 12.85C16.0748 13.2147 15.9984 13.6056 16 14V28" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12 18H20" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

              </a>
              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                className="hover:opacity-75 transition-opacity"
              >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 20.25C18.3472 20.25 20.25 18.3472 20.25 16C20.25 13.6528 18.3472 11.75 16 11.75C13.6528 11.75 11.75 13.6528 11.75 16C11.75 18.3472 13.6528 20.25 16 20.25Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M22 4H10C6.68629 4 4 6.68629 4 10V22C4 25.3137 6.68629 28 10 28H22C25.3137 28 28 25.3137 28 22V10C28 6.68629 25.3137 4 22 4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M22.5 11.5C23.6046 11.5 24.5 10.6046 24.5 9.5C24.5 8.39543 23.6046 7.5 22.5 7.5C21.3954 7.5 20.5 8.39543 20.5 9.5C20.5 10.6046 21.3954 11.5 22.5 11.5Z" fill="white"/>
</svg>

              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:opacity-75 transition-opacity"
              >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M26.5 4.5H5.5C4.94772 4.5 4.5 4.94772 4.5 5.5V26.5C4.5 27.0523 4.94772 27.5 5.5 27.5H26.5C27.0523 27.5 27.5 27.0523 27.5 26.5V5.5C27.5 4.94772 27.0523 4.5 26.5 4.5Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15.5 15V22" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 15V22" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15.5 18.5C15.5 17.5717 15.8687 16.6815 16.5251 16.0251C17.1815 15.3687 18.0717 15 19 15C19.9283 15 20.8185 15.3687 21.4749 16.0251C22.1313 16.6815 22.5 17.5717 22.5 18.5V22" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 12C11.6046 12 12.5 11.1046 12.5 10C12.5 8.89543 11.6046 8 10.5 8C9.39543 8 8.5 8.89543 8.5 10C8.5 11.1046 9.39543 12 10.5 12Z" fill="white"/>
</svg>

              </a>
            </div>
          </div>

          <LinkColumn title="Company" links={LINKS.company} />
          <LinkColumn title="Weight Loss" links={LINKS.weightLoss} />
          <LinkColumn title="Longevity" links={LINKS.longevity} />
          <LinkColumn title="Microdose" links={LINKS.microdose} />
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginBottom: 20 }} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            {[
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "Contact", href: "#" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                }}
                className="hover:text-white transition-colors text-[14px] md:text-[20px]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className="text-[14px] md:text-[20px]"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 400,
              color: "rgba(255,255,255,0.5)",
              margin: 0,
            }}
          >
            © 2026 Lttl. All rights reserved.
          </p>
        </div>

        {/* Disclaimer */}
        <p
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 400,
            fontSize: 15,
            lineHeight: "160%",
            color: "rgba(255,255,255,0.25)",
            margin: "20px 0 0 0",
          }}
        >
          The assessment available on the Lttl website does not establish a doctor-patient relationship. Clinical services are provided by independent networks of U.S.-licensed healthcare providers who determine eligibility for treatment based on medical history and assessment responses. Providers retain full discretion to prescribe or decline medications, including compounded GLP-1 therapies. Compounded medications offered through Lttl are produced in FDA-registered facilities but are not FDA-approved and have not been evaluated by the FDA for safety, efficacy, or quality. Results may vary and depend on individual factors such as adherence, provider guidance, and lifestyle adjustments. Lttl does not manufacture medications. Product appearance may differ from images shown.
        </p>
      </div>
    </footer>
  );
}
