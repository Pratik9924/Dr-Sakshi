export default function ProfessionalJourneySection() {
  return (
    <section
      id="journey"
      className="w-full bg-white pb-[80px]"
      data-node-id="232:249"
    >
      <div
        id="experience"
        className="mx-auto w-full max-w-[1325px] px-5 sm:px-8 min-[1360px]:px-0"
      >
        {/* Section Header Row (Figma node 232:250) */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-dm-sans text-[30px] font-semibold leading-[1.16] tracking-[-1.125px] text-[#0B1120] sm:text-[38px] lg:text-[44px] lg:leading-[51.75px]">
            Professional Journey. Clinical Experience.
          </h2>

          <a
            href="#about"
            className="font-jakarta inline-flex shrink-0 items-center justify-center rounded-full border-[1.125px] border-[#71513D] bg-[#FFF9F2] px-[32.625px] py-[16.875px] text-[15.75px] font-medium leading-[23.625px] text-[#71513D] transition-all duration-200 hover:bg-[#71513D] hover:text-[#FFF9F2]"
          >
            View My Profile
          </a>
        </div>

        {/* 3-Column Story Grid (Figma node 232:255) */}
        <div className="mt-[40.5px] grid grid-cols-1 gap-[27px] md:grid-cols-3">
          {/* Left Card: Patient Portrait (Figma node 232:256) */}
          <div className="relative h-[380px] overflow-hidden rounded-[20.25px] bg-[#F1F5F9] sm:h-[420px] lg:h-[438.75px]">
            <img
              src="/images/journey-left.png"
              alt="Patient skincare wellness portrait"
              className="pointer-events-none absolute left-[-29.03%] top-[-5.07%] h-[110.31%] w-[171.36%] max-w-none object-cover"
            />
          </div>

          {/* Middle Card: A Journey in Medicine (Figma node 232:259) */}
          <article className="flex min-h-[380px] flex-col justify-between rounded-[20.25px] bg-[#FFF9F2] px-7 pb-[40.5px] pt-[44px] sm:px-[40.5px] sm:pt-[53px] lg:h-[438.75px]">
            <div className="flex flex-col items-start gap-[17.15px]">
              <h3 className="font-jakarta text-[24.75px] font-bold leading-[32.625px] tracking-[-0.3713px] text-[#71513D]">
                A Journey in Medicine
              </h3>
              <p className="font-jakarta text-[16.875px] font-normal leading-[27.337px] text-[#1E293B]">
                Dr. Sakshi Khichar is a medical professional with an M.B.B.S.
                and M.D. in DVL. She has also completed six months of experience
                as a Junior Resident at AIIMS New Delhi, developing her clinical
                and patient-care skills.
              </p>
            </div>

            <div className="pt-[24px]">
              <a
                href="#education"
                className="font-jakarta inline-flex items-center text-[16.875px] font-medium leading-[25.313px] text-[#71513D] underline decoration-1 underline-offset-2 transition-colors hover:text-[#543927]"
              >
                View Experience →
              </a>
            </div>
          </article>

          {/* Right Card: Clinical Practice (Figma node 232:268) */}
          <div className="relative h-[380px] overflow-hidden rounded-[20.25px] bg-[#F1F5F9] sm:h-[420px] lg:h-[438.75px]">
            <img
              src="/images/journey-right.png"
              alt="Doctor reviewing clinical notes on a laptop"
              className="pointer-events-none absolute left-[-39.65%] top-[-3.02%] h-[106.21%] w-[165.22%] max-w-none object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
