"use client";

import { useEffect, useRef, useState } from "react";

const PAGE_LINKS = [
  { label: "About the Doctor", href: "#about" },
  { label: "Why Choose Me", href: "#why-choose-me" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function HeroSection() {
  const [pagesOpen, setPagesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("Home");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setPagesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-white"
      data-node-id="232:5-hero"
    >
      {/* Full-bleed Hero Background Texture (matches Figma node 232:868) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full w-full overflow-hidden"
      >
        <img
          src="/images/hero-bg.png"
          alt=""
          className="h-[102.98%] w-full -translate-y-[2.95%] object-cover object-center"
        />
      </div>

      {/* Main 1440px-aligned Hero Stage */}
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 lg:px-10 xl:px-12 min-[1360px]:min-h-[797px] min-[1360px]:px-0 min-[1360px]:pb-0 min-[1360px]:pt-0">
        {/* Top Centered Navigation Bar (Figma node 232:14) */}
        <header className="relative z-30 flex items-center justify-center min-[1360px]:pt-[48px]">
          <nav
            aria-label="Primary Navigation"
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 lg:gap-[45px]"
          >
            <a
              href="#home"
              onClick={() => setActiveNav("Home")}
              className={`font-jakarta inline-flex items-center justify-center rounded-full px-[24px] py-[8px] text-[16px] font-semibold leading-[20px] transition-all ${
                activeNav === "Home"
                  ? "bg-white text-[#71513D] shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                  : "text-[#191B24] hover:text-[#71513D]"
              }`}
            >
              Home
            </a>

            <a
              href="#about"
              onClick={() => setActiveNav("About me")}
              className={`font-jakarta text-[16px] font-semibold leading-[20px] transition-colors ${
                activeNav === "About me"
                  ? "rounded-full bg-white px-[24px] py-[8px] text-[#71513D] shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                  : "text-[#191B24] hover:text-[#71513D]"
              }`}
            >
              About me
            </a>

            {/* Pages Dropdown (Figma node 232:20) */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={pagesOpen}
                aria-haspopup="menu"
                onClick={() => setPagesOpen((prev) => !prev)}
                className="font-jakarta inline-flex cursor-pointer items-center gap-[8px] text-[16px] font-semibold leading-[20px] text-[#191B24] transition-colors hover:text-[#71513D]"
              >
                <span>Pages</span>
                <img
                  src="/icons/chevron-down.svg"
                  alt=""
                  className={`mt-[2px] shrink-0 transition-transform duration-200 ${
                    pagesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {pagesOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 top-full z-50 mt-3 w-48 -translate-x-1/2 rounded-2xl border border-[#71513D]/15 bg-white/95 p-2 shadow-lg backdrop-blur-md"
                >
                  {PAGE_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setPagesOpen(false)}
                      className="font-jakarta block rounded-xl px-3.5 py-2 text-[14px] font-medium text-[#191B24] transition-colors hover:bg-[#FFF9F2] hover:text-[#71513D]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#services"
              onClick={() => setActiveNav("Service")}
              className={`font-jakarta text-[16px] font-semibold leading-[20px] transition-colors ${
                activeNav === "Service"
                  ? "rounded-full bg-white px-[24px] py-[8px] text-[#71513D] shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
                  : "text-[#191B24] hover:text-[#71513D]"
              }`}
            >
              Service
            </a>
          </nav>
        </header>

        {/* Hero Main Display Heading (Figma node 232:42) */}
        <h1 className="font-rubik relative z-20 mt-8 text-center text-[42px] font-medium leading-[1.08] tracking-[-1.2px] text-[#191B24] sm:text-[64px] md:text-[78px] lg:mt-12 lg:text-[84px] min-[1360px]:mt-[66px] min-[1360px]:text-[96px] min-[1360px]:leading-[100px] min-[1360px]:tracking-[-2.5px]">
          Dr. Sakshi Khichar
        </h1>

        {/* Responsive Mobile/Laptop Grid + Pixel-Exact 1440px Figma Composition */}
        <div className="relative mt-6 flex flex-col items-center gap-10 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-8 min-[1360px]:mt-0 min-[1360px]:block min-[1360px]:h-[547px]">
          {/* Left Column: Credential Pill & Title (Figma nodes 232:355 & 232:30) */}
          <div className="order-2 relative z-20 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left min-[1360px]:absolute min-[1360px]:left-[64px] min-[1360px]:top-[96px] min-[1360px]:w-[398px]">
            <div className="inline-flex h-[36px] w-[114px] items-center justify-center rounded-full border border-[#71513D] bg-white shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
              <span className="font-dm-sans text-[15px] font-bold leading-[30px] tracking-[-0.2px] text-[#71513D]">
                MD – DVL
              </span>
            </div>

            <div className="font-dm-sans mt-[13px] tracking-[-0.2px]">
              <p className="text-[28px] font-bold leading-[1.2] text-[#71513D] sm:text-[32px] lg:text-[28px] xl:text-[32px] min-[1360px]:text-[36px]">
                Junior Resident
              </p>
              <p className="text-[28px] font-normal leading-[1.2] text-[#191B24] sm:text-[32px] lg:text-[28px] xl:text-[32px] min-[1360px]:text-[36px]">
                Your Dedicated Medical Care Professional
              </p>
            </div>
          </div>

          {/* Center Column: Circular Portrait (Figma nodes 232:33 - 232:36) */}
          <div className="order-1 relative z-10 flex justify-center lg:order-2 min-[1360px]:absolute min-[1360px]:left-1/2 min-[1360px]:top-[-23px] min-[1360px]:-translate-x-1/2">
            <div className="relative flex size-[290px] items-center justify-center overflow-hidden rounded-full border-[5px] border-white bg-white shadow-[0px_31.17px_62.34px_-14.96px_rgba(0,0,0,0.25)] sm:size-[360px] lg:size-[360px] xl:size-[420px] min-[1360px]:size-[478.79px]">
              <div className="relative size-full overflow-hidden rounded-full">
                <img
                  src="/images/dr-sakshi-portrait.png"
                  alt="Dr. Sakshi Khichar, MD – DVL"
                  className="pointer-events-none absolute left-[-16.75%] top-[-5.32%] h-[122.03%] w-[133.55%] max-w-none object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Bio Paragraph & Primary CTA (Figma nodes 232:37 & 232:38) */}
          <div className="order-3 relative z-20 flex max-w-[361px] flex-col items-center text-center lg:ml-auto lg:items-end lg:text-right min-[1360px]:absolute min-[1360px]:right-[92px] min-[1360px]:top-[115px] min-[1360px]:ml-0">
            <p className="font-dm-sans text-[16px] font-normal leading-[24px] text-[#424655]">
              A dedicated medical professional with clinical experience at AIIMS
              New Delhi, committed to providing quality patient care through
              effective clinical assessment, diagnosis and patient management.
            </p>

            <a
              href="#contact"
              className="font-jakarta mt-[33px] inline-flex h-[52px] items-center justify-center rounded-full bg-white px-[32px] py-[14px] text-[15px] font-semibold leading-[20px] text-[#71513D] shadow-[0px_1px_2px_rgba(0,0,0,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#71513D] hover:text-white hover:shadow-[0px_8px_16px_-4px_rgba(113,81,61,0.25)]"
            >
              Book an appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
