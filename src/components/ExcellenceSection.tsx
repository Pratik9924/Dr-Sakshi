const HIGHLIGHTS = [
  "Commitment to Patient-Centred Care",
  "Clinical Assessment & Treatment Planning",
  "Effective Patient Relations & Communication",
  "Patient Rounds & Status Updates",
  "M.D. – DVL Qualified Medical Professional",
];

export default function ExcellenceSection() {
  return (
    <section
      id="about"
      className="w-full bg-white pb-[65px]"
      data-node-id="232:357"
    >
      <div className="mx-auto w-full max-w-[1325px] px-5 sm:px-8 min-[1360px]:px-0">
        {/* Main Dark Brown Rounded Container (Figma node 232:358) */}
        <div className="relative overflow-hidden rounded-[30px] bg-[#71513D] lg:flex lg:min-h-[656px] lg:items-center">
          {/* Left Column: Portrait Photo (Figma node 232:391) */}
          <div className="relative h-[420px] w-full shrink-0 overflow-hidden rounded-[30px] sm:h-[520px] lg:h-[656px] lg:w-[47%] min-[1360px]:w-[622px]">
            <img
              src="/images/dr-sakshi-portrait.png"
              alt="Dr. Sakshi Khichar seated at her clinic desk"
              className="size-full object-cover object-center"
            />
          </div>

          {/* 15+ Years of Experience Circular Stamp Badge (Figma node 232:392) */}
          <div
            aria-label="15+ Years of Experience"
            className="pointer-events-none absolute right-4 top-4 z-20 h-[116px] w-[122px] select-none sm:right-6 sm:top-6 sm:h-[131px] sm:w-[138.42px] lg:left-[calc(47%-97px)] lg:right-auto lg:top-0 min-[1360px]:left-[525px]"
          >
            {/* Exact White Ellipse SVG from Figma */}
            <img
              src="/icons/experience-badge-bg.svg"
              alt=""
              className="absolute inset-0 size-full"
            />

            {/* Curved Circular Text Overlay */}
            <svg
              viewBox="0 0 138.417 131"
              className="absolute inset-0 size-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="experience-ring-path"
                  d="M 69.21, 18.5 A 50.5, 47 0 1, 1 69.19, 18.5"
                />
              </defs>
              <text
                fill="#000000"
                fontSize="13.8"
                fontWeight="500"
                letterSpacing="0.6"
                className="font-dm-sans"
              >
                <textPath
                  href="#experience-ring-path"
                  startOffset="2%"
                  textLength="294"
                >
                  Years of Experience &#160; Years of Experience
                </textPath>
              </text>
            </svg>

            {/* Center 15+ Label (Figma node 232:394) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-red-hat text-[27px] font-bold leading-[36.715px] text-black sm:text-[30.236px]">
                15+
              </span>
            </div>
          </div>

          {/* Right Column: Headline, Credentials List & CTA (Figma node 232:359) */}
          <div className="flex flex-1 flex-col items-start gap-[28px] px-6 py-10 sm:px-10 sm:py-12 lg:gap-[34.556px] lg:px-12 lg:py-[92px] min-[1360px]:pl-[113px] min-[1360px]:pr-[57px]">
            <h2 className="font-dm-sans max-w-[534px] text-[32px] font-bold leading-[1.18] tracking-[-0.5399px] text-white sm:text-[38px] lg:text-[44px] lg:leading-[52px]">
              Dedicated to Excellence in Patient Care
            </h2>

            <ul className="flex flex-col gap-[17.278px]">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[17.278px]"
                >
                  <img
                    src="/icons/bullet-icon.svg"
                    alt=""
                    className="shrink-0"
                  />
                  <span className="font-dm-sans text-[16px] font-normal leading-[1.5] text-white sm:text-[18px] min-[1360px]:text-[19.438px] min-[1360px]:leading-[30.236px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#journey"
              className="font-dm-sans inline-flex items-center justify-center rounded-full bg-white px-[34.556px] py-[17.278px] text-[16px] font-bold leading-[21.597px] text-[#081633] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF9F2] hover:shadow-md sm:text-[17.278px]"
            >
              Learn more about me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
