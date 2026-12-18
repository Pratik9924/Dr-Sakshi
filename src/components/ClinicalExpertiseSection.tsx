interface ExpertiseCard {
  id: string;
  image: string;
  alt: string;
  imageClass: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

const EXPERTISE_CARDS: ExpertiseCard[] = [
  {
    id: "patient-assessment",
    image: "/images/expertise-assessment.png",
    alt: "Dermatologist examining a patient's skin with a dermatoscope",
    imageClass: "left-[-12.47%] top-[-10.67%] h-[124.69%] w-[118.57%]",
    title: "Patient Assessment & Care",
    description:
      "Focused on patient assessment, clinical evaluation and supporting effective patient care and treatment planning.",
    linkLabel: "Explore Clinical Skills →",
    href: "#education",
  },
  {
    id: "patient-relations",
    image: "/images/expertise-relations.png",
    alt: "Doctor smiling and interacting warmly with a young patient",
    imageClass: "left-[-38.11%] top-[-6.64%] h-[135.53%] w-[163.93%]",
    title: "Patient Relations & Rounds",
    description:
      "Experienced in patient rounds, maintaining patient relations and providing regular updates on patient status.",
    linkLabel: "View Experience →",
    href: "#experience",
  },
  {
    id: "clinical-communication",
    image: "/images/expertise-communication.png",
    alt: "Doctor consulting with a patient in a bright clinical room",
    imageClass: "left-[-15.74%] top-[-12.13%] h-[128.45%] w-[118.57%]",
    title: "Clinical Communication",
    description:
      "Strong communication and problem-solving skills, with a commitment to effective patient interaction and professional care.",
    linkLabel: "Learn More →",
    href: "#contact",
  },
];

export default function ClinicalExpertiseSection() {
  return (
    <section
      id="services"
      className="w-full bg-white pb-[48px]"
      data-node-id="232:81"
    >
      <div className="mx-auto w-full max-w-[1325px] px-5 sm:px-8 min-[1360px]:px-0">
        {/* Section Header Row (Figma node 232:82) */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-dm-sans text-[32px] font-bold leading-[1.12] tracking-[-0.5px] text-[#71513D] sm:text-[38px] lg:text-[44px] lg:leading-[48px]">
            Clinical Experience &amp; Expertise
          </h2>

          <a
            href="#education"
            className="font-dm-sans inline-flex shrink-0 items-center justify-center rounded-full border border-[#71513D] bg-[#FFF9F2] px-[25px] py-[17px] text-[14px] font-semibold leading-[20px] text-[#71513D] transition-all duration-200 hover:bg-[#71513D] hover:text-[#FFF9F2]"
          >
            View all services
          </a>
        </div>

        {/* 3-Column Action Cards Grid (Figma node 232:88) */}
        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {EXPERTISE_CARDS.map((card) => (
            <article
              key={card.id}
              className="group flex flex-col justify-between gap-[20px] rounded-[30px] bg-gradient-to-b from-[#FFF9F2] to-white p-[24px] lg:min-h-[413px]"
            >
              <div className="flex flex-col items-start gap-[24px]">
                {/* Rounded Photo Container (Figma 377x213, radius 20px) */}
                <div className="relative h-[213px] w-full overflow-hidden rounded-[20px] bg-[#ECEDF8]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className={`pointer-events-none absolute max-w-none object-cover transition-transform duration-300 group-hover:scale-[1.03] ${card.imageClass}`}
                  />
                </div>

                {/* Title & Description */}
                <div className="flex w-full flex-col items-start gap-[8px]">
                  <h3 className="font-wix text-[20px] font-semibold leading-[26px] tracking-[-0.1px] text-[#191B23]">
                    {card.title}
                  </h3>
                  <p className="font-instrument text-[15px] font-normal leading-[22px] text-[#424754]">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Underlined Action Link */}
              <div className="pb-[3px] pt-[9px]">
                <a
                  href={card.href}
                  className="font-instrument inline-flex items-center text-[14px] font-semibold leading-[20px] text-[#71513D] underline decoration-1 underline-offset-2 transition-colors hover:text-[#543927]"
                >
                  {card.linkLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
