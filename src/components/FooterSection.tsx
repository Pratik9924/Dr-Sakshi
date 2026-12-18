const PAGES_LINKS = [
  { label: "Home", href: "#home", active: true },
  { label: "About the Doctor", href: "#about", active: false },
  { label: "Education", href: "#education", active: false },
  { label: "Experience", href: "#experience", active: false },
  { label: "Contact", href: "#contact", active: false },
];

const USEFUL_LINKS = [
  { label: "Professional Profile", href: "#journey" },
  { label: "Academic Qualifications", href: "#education" },
  { label: "Clinical Experience", href: "#services" },
  { label: "Medical Background", href: "#about" },
];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: "/icons/social-instagram.svg",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: "/icons/social-facebook.svg",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: "/icons/social-linkedin.svg",
  },
  {
    name: "X",
    href: "https://x.com",
    icon: "/icons/social-x.svg",
  },
];

export default function FooterSection() {
  return (
    <div className="relative w-full bg-white">
      {/* Section 8: Overlapping CTA Banner (Figma node 232:346) */}
      <div
        className="relative z-20 mx-auto -mb-[140px] w-full max-w-[1325px] px-5 sm:-mb-[170px] sm:px-8 lg:-mb-[192.5px] min-[1360px]:px-0"
        data-node-id="232:346"
      >
        <div
          className="flex min-h-[240px] w-full flex-col items-center justify-center rounded-[30px] px-6 py-12 text-center sm:min-h-[270px] lg:h-[290.548px] lg:py-0"
          style={{
            backgroundImage:
              "linear-gradient(183.03deg, rgb(113, 81, 61) 10.145%, rgb(84, 57, 39) 62.696%)",
          }}
        >
          <h2 className="font-dm-sans max-w-[781px] text-[28px] font-normal leading-[1.2] text-white sm:text-[38px] lg:text-[48px] lg:leading-[normal]">
            Take the next step toward better health
          </h2>

          <a
            href="#about"
            className="font-dm-sans mt-[20px] inline-flex items-center justify-center rounded-full bg-[#F8F1E8] px-[32px] py-[16px] text-[18px] font-medium leading-[24px] text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg sm:mt-[24px] sm:px-[45.825px] sm:py-[22.913px] sm:text-[22.913px] sm:leading-[28.641px]"
          >
            Learn more about me
          </a>
        </div>
      </div>

      {/* Section 9: Textured Footer (Figma node 232:271 / 232:272) */}
      <footer
        className="relative w-full overflow-hidden bg-white"
        data-node-id="232:271"
      >
        {/* Full-bleed Warm Gradient Footer Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/footer-bg.png"
            alt=""
            className="size-full object-cover object-center"
          />
        </div>

        {/* Footer Content Container — aligned identically to page max-w-[1325px] & padding */}
        <div className="relative z-10 mx-auto w-full max-w-[1325px] px-5 pb-[40.5px] pt-[196px] sm:px-8 sm:pt-[230px] lg:pt-[267px] min-[1360px]:px-0">
          {/* Balanced 3-Column Grid aligned flush with page padding */}
          <div className="grid grid-cols-1 gap-y-10 pb-[56px] md:grid-cols-3 md:gap-x-10 lg:pb-[63px]">
            {/* Brand & Contact Column (Optically flush with CTA box left edge) */}
            <div className="flex flex-col gap-[32px] md:-ml-[2px] md:justify-self-start lg:gap-[40.5px]">
              <a
                href="#home"
                className="font-jakarta w-fit text-[27.038px] font-bold leading-[27.038px] tracking-[-0.5407px] text-[#0F172A]"
              >
                Dr. Sakshi Khichar
              </a>

              <div className="flex flex-col gap-[28px] lg:gap-[31.5px]">
                {/* Phone */}
                <div className="flex items-start gap-[18px]">
                  <img
                    src="/icons/footer-phone.svg"
                    alt=""
                    className="mt-[2px] shrink-0"
                  />
                  <div className="flex flex-col gap-[4px]">
                    <span className="font-jakarta text-[15.772px] font-normal leading-[21.686px] text-[#525D6D]">
                      Feel free to call me
                    </span>
                    <a
                      href="tel:+919571769281"
                      className="font-jakarta text-[16.898px] font-semibold leading-[25.348px] text-[#0F172A] transition-colors hover:text-[#71513D]"
                    >
                      (91) 9571769281
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-[18px]">
                  <img
                    src="/icons/footer-email.svg"
                    alt=""
                    className="mt-[2px] shrink-0"
                  />
                  <div className="flex flex-col gap-[4px]">
                    <span className="font-jakarta text-[15.772px] font-normal leading-[21.686px] text-[#525D6D]">
                      Email me at
                    </span>
                    <a
                      href="mailto:sakshisinghal3932@gmail.com"
                      className="font-jakarta break-all text-[16.898px] font-semibold leading-[25.348px] text-[#0F172A] transition-colors hover:text-[#71513D] sm:break-normal"
                    >
                      sakshisinghal3932@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Pages Column (Centered) */}
            <div className="flex flex-col gap-[22px] md:justify-self-center lg:gap-[25.9px]">
              <h3 className="font-jakarta text-[19.152px] font-semibold leading-[28.727px] text-[#0F172A]">
                Pages
              </h3>
              <ul className="flex flex-col gap-[16.898px]">
                {PAGES_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`font-jakarta text-[16.898px] leading-[25.348px] transition-colors hover:text-[#71513D] ${
                        link.active
                          ? "font-medium text-[#71513D]"
                          : "font-normal text-[#4B5563]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links Column (Flush Right) */}
            <div className="flex flex-col gap-[22px] md:justify-self-end lg:gap-[27px]">
              <h3 className="font-jakarta text-[19.152px] font-semibold leading-[28.727px] text-[#0F172A]">
                Useful Links
              </h3>
              <ul className="flex flex-col gap-[16.898px]">
                {USEFUL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-jakarta text-[16.898px] font-normal leading-[25.348px] text-[#4B5563] transition-colors hover:text-[#71513D]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1.127px] w-full bg-[#C8B09E]" />

          {/* Bottom Bar (Social Icons) */}
          <div className="flex flex-wrap items-center justify-end gap-4 pt-[31.544px]">
            {/* Social Icons (Figma node 232:333) */}
            <div className="flex items-center gap-[11.266px]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex size-[36.05px] items-center justify-center rounded-[5.633px] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF9F2] hover:shadow-sm"
                >
                  <img src={social.icon} alt="" className="shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
