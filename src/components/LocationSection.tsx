export default function LocationSection() {
  return (
    <section
      id="location"
      className="w-full bg-white pb-[80px] pt-[47px]"
      data-node-id="232:128"
    >
      <div className="mx-auto w-full max-w-[1325px] px-5 sm:px-8 min-[1360px]:px-0">
        {/* Rounded Map Stage (Figma node 232:129) */}
        <div className="relative overflow-hidden rounded-[30px] bg-[#E8EEF5] lg:min-h-[652px]">
          {/* Live Interactive Google Map (Sikar, Rajasthan – 332001) */}
          <iframe
            title="Dr. Sakshi Khichar Clinic Location — Sikar, Rajasthan 332001"
            src="https://maps.google.com/maps?q=Sikar,+Rajasthan+332001&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-[360px] w-full border-0 sm:h-[420px] lg:absolute lg:inset-0 lg:h-full"
          />

          {/* Floating Dark Brown Contact Info Card (Figma nodes 232:130 - 232:157) */}
          <div className="relative z-10 m-4 rounded-[30px] bg-[#71513D] px-6 py-10 sm:m-6 sm:px-[48px] sm:py-[56px] lg:absolute lg:right-[86px] lg:top-[55px] lg:m-0 lg:min-h-[539px] lg:w-[477px] lg:px-[47.5px] lg:pb-[52px] lg:pt-[62px]">
            <div className="flex w-full flex-col gap-[36px] lg:gap-[43px]">
              <h2 className="font-dm-sans text-[30px] font-bold leading-[1.22] tracking-[-0.5399px] text-white sm:text-[36px] sm:leading-[45px]">
                Excellence Through Expert Skin Care
              </h2>

              {/* Location Row (Figma node 232:134) */}
              <div className="flex items-center gap-[20px] sm:gap-[23px]">
                <img
                  src="/icons/contact-location.svg"
                  alt=""
                  className="shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-instrument text-[16px] font-normal leading-[24px] text-[#D6DFEE]">
                    Location
                  </span>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Sikar,+Rajasthan+332001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-instrument text-[18px] font-bold leading-[28px] text-[#D6DFEE] transition-opacity hover:text-white hover:underline sm:text-[20px]"
                  >
                    Sikar, Rajasthan – 332001
                  </a>
                </div>
              </div>

              {/* Contact No. Row (Figma node 232:142) */}
              <div className="flex items-center gap-[20px] sm:gap-[23px]">
                <img
                  src="/icons/contact-phone.svg"
                  alt=""
                  className="shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-instrument text-[16px] font-normal leading-[24px] text-[#D6DFEE]">
                    Contact No.
                  </span>
                  <a
                    href="tel:+919571769281"
                    className="font-instrument text-[18px] font-semibold leading-[26px] text-white transition-opacity hover:underline sm:text-[19.438px]"
                  >
                    (91) 9571769281
                  </a>
                </div>
              </div>

              {/* Email Address Row (Figma node 232:150) */}
              <div className="flex items-center gap-[20px] sm:gap-[23px]">
                <img
                  src="/icons/contact-email.svg"
                  alt=""
                  className="shrink-0"
                />
                <div className="flex min-w-0 flex-col">
                  <span className="font-instrument text-[16px] font-normal leading-[24px] text-[#D6DFEE]">
                    Email Address
                  </span>
                  <a
                    href="mailto:sakshisinghal3932@gmail.com"
                    className="font-instrument break-all text-[17px] font-bold leading-[28px] text-[#D6DFEE] transition-opacity hover:text-white hover:underline sm:break-normal sm:text-[20px]"
                  >
                    sakshisinghal3932@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
