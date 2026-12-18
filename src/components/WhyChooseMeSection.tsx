"use client";

import { useState } from "react";

interface ReasonCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  descMaxWidth: string;
}

const REASONS: ReasonCard[] = [
  {
    id: "patient-relations",
    icon: "volunteer_activism",
    title: "Patient Relations",
    description:
      "Skilled in maintaining effective patient communication and building positive patient relationships.",
    descMaxWidth: "max-w-[250px]",
  },
  {
    id: "clinical-assessment",
    icon: "verified_user",
    title: "Clinical Assessment",
    description:
      "Focused on patient assessment, clinical understanding and supporting diagnosis and treatment planning.",
    descMaxWidth: "max-w-[279px]",
  },
  {
    id: "patient-centred-care",
    icon: "verified",
    title: "Patient-Centred Care",
    description:
      "Committed to attentive patient care with strong problem-solving and communication skills.",
    descMaxWidth: "max-w-[290px]",
  },
];

export default function WhyChooseMeSection() {
  const [startIndex, setStartIndex] = useState(0);

  const orderedCards = [
    REASONS[startIndex % REASONS.length],
    REASONS[(startIndex + 1) % REASONS.length],
    REASONS[(startIndex + 2) % REASONS.length],
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + REASONS.length) % REASONS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % REASONS.length);
  };

  return (
    <section
      id="why-choose-me"
      className="w-full bg-white pt-[42px] pb-[60px]"
      data-node-id="232:43"
    >
      <div className="mx-auto w-full max-w-[1325px] px-5 sm:px-8 min-[1360px]:px-0">
        {/* Section Header Row (Figma nodes 232:44 & 232:74) */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-dm-sans text-[32px] font-bold leading-[1.1] tracking-[-0.5289px] text-[#191B23] sm:text-[38px] lg:text-[44px] lg:leading-[46.544px]">
            Why choose me?
          </h2>

          {/* Carousel Controls (Figma nodes 232:74 - 232:80) */}
          <div className="flex shrink-0 items-center gap-[5px]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous highlight"
              className="inline-flex size-[45px] cursor-pointer items-center justify-center rounded-full border border-[#71513D] bg-[#FFF9F2] text-[#71513D] transition-all duration-200 hover:bg-[#71513D] hover:text-[#FFF9F2] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined material-icon-arrow text-[21.156px] leading-none"
              >
                west
              </span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next highlight"
              className="inline-flex size-[45px] cursor-pointer items-center justify-center rounded-full border border-[#71513D] bg-[#FFF9F2] text-[#71513D] transition-all duration-200 hover:bg-[#71513D] hover:text-[#FFF9F2] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined material-icon-arrow text-[21.156px] leading-none"
              >
                east
              </span>
            </button>
          </div>
        </div>

        {/* 3-Column Feature Cards Grid (Figma nodes 232:46 - 232:73) */}
        <div className="mt-[34px] grid grid-cols-1 gap-[25.388px] md:grid-cols-3">
          {orderedCards.map((card) => (
            <article
              key={card.id}
              className="flex min-h-[300px] flex-col items-start gap-[52px] rounded-[16.925px] bg-[#FFF9F2] p-[32px] transition-transform duration-200 hover:-translate-y-0.5 lg:min-h-[335.87px] lg:gap-[67.7px] lg:p-[38.081px]"
            >
              {/* Filled Material Icon (Figma 38.081px #71513D) */}
              <div className="flex size-[38.081px] shrink-0 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined material-icon-filled text-[38.081px] leading-[38.081px] text-[#71513D]"
                >
                  {card.icon}
                </span>
              </div>

              {/* Card Text Content */}
              <div className="flex w-full flex-col items-start gap-[16.925px]">
                <h3 className="font-dm-sans text-[21.156px] font-semibold leading-[29.619px] tracking-[-0.1587px] text-[#191B23]">
                  {card.title}
                </h3>
                <p
                  className={`font-dm-sans text-[15.867px] font-normal leading-[25.388px] text-[#434655] ${card.descMaxWidth}`}
                >
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
