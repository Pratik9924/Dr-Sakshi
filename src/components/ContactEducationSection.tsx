"use client";

import { FormEvent, useState } from "react";

interface ScheduleRow {
  day: string;
  times: string[];
  locations: string[];
  multiline?: boolean;
  wrapLocation?: boolean;
}

const SCHEDULE_ROWS: ScheduleRow[] = [
  {
    day: "Mon-Wed",
    times: ["8 AM - 7 PM"],
    locations: ["Junior Resident – AIIMS New Delhi"],
    wrapLocation: true,
  },
  {
    day: "Thursday",
    times: ["9 AM - 11 AM", "12 PM - 7 PM"],
    locations: ["Apple hospital", "Personal clinic"],
    multiline: true,
  },
  {
    day: "Friday",
    times: ["8 AM - 7 PM"],
    locations: ["Personal clinic"],
  },
  {
    day: "Saturday",
    times: ["9 AM - 11 AM", "12 PM - 7 PM"],
    locations: ["Apple hospital", "Personal clinic"],
    multiline: true,
  },
  {
    day: "Sunday",
    times: ["Close"],
    locations: [],
  },
];

export default function ContactEducationSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    enquiryType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      enquiryType: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#FFF9F2] py-[68px]"
      data-node-id="232:158"
    >
      <div
        id="education"
        className="mx-auto flex w-full max-w-[1325px] flex-col items-stretch justify-between gap-12 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-[64px] min-[1360px]:gap-[96px] min-[1360px]:px-0"
      >
        {/* Left Column: Appointment Booking Form Card (Figma node 232:159) */}
        <div className="w-full shrink-0 rounded-[16px] bg-[#71513D] px-6 pb-[48px] pt-[29px] sm:px-[48px] lg:w-[56%] min-[1360px]:min-h-[606px] min-[1360px]:w-[667px]">
          <div className="flex w-full flex-col gap-[24px]">
            <h2 className="font-dm-sans text-[28px] font-medium leading-[36px] tracking-[-0.2px] text-white">
              Get in Touch
            </h2>

            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-[16px]"
            >
              {/* 2x2 Input Grid (Figma node 232:164) */}
              <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[20px] text-white">
                    Full name
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData({ ...formData, fullName: e.target.value });
                    }}
                    className="font-dm-sans h-[48px] w-full rounded-[8px] bg-[#88644E] px-4 text-[14px] text-white outline-none transition-shadow focus:ring-2 focus:ring-[#F7E9D8]/70"
                  />
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[20px] text-white">
                    Email address
                  </span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData({ ...formData, email: e.target.value });
                    }}
                    className="font-dm-sans h-[48px] w-full rounded-[8px] bg-[#88644E] px-4 text-[14px] text-white outline-none transition-shadow focus:ring-2 focus:ring-[#F7E9D8]/70"
                  />
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[20px] text-white">
                    Phone number
                  </span>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData({ ...formData, phone: e.target.value });
                    }}
                    className="font-dm-sans h-[48px] w-full rounded-[8px] bg-[#88644E] px-4 text-[14px] text-white outline-none transition-shadow focus:ring-2 focus:ring-[#F7E9D8]/70"
                  />
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[20px] text-white">
                    Subject
                  </span>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData({ ...formData, subject: e.target.value });
                    }}
                    className="font-dm-sans h-[48px] w-full rounded-[8px] bg-[#88644E] px-4 text-[14px] text-white outline-none transition-shadow focus:ring-2 focus:ring-[#F7E9D8]/70"
                  />
                </label>
              </div>

              {/* Select Enquiry Type (Figma node 232:181) */}
              <label className="flex flex-col gap-[8px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[20px] text-white">
                  Select Enquiry Type
                </span>
                <select
                  aria-label="Select Enquiry Type"
                  value={formData.enquiryType}
                  onChange={(e) => {
                    setSubmitted(false);
                    setFormData({ ...formData, enquiryType: e.target.value });
                  }}
                  className="font-dm-sans h-[48px] w-full cursor-pointer appearance-none rounded-[8px] bg-[#88644E] px-[16px] text-[14px] text-white outline-none transition-shadow focus:ring-2 focus:ring-[#F7E9D8]/70"
                >
                  <option value="" className="bg-[#71513D] text-white" />
                  <option
                    value="consultation"
                    className="bg-[#71513D] text-white"
                  >
                    Dermatology Consultation
                  </option>
                  <option
                    value="appointment"
                    className="bg-[#71513D] text-white"
                  >
                    Clinic Appointment
                  </option>
                  <option value="followup" className="bg-[#71513D] text-white">
                    Patient Follow-up
                  </option>
                  <option value="other" className="bg-[#71513D] text-white">
                    General Enquiry
                  </option>
                </select>
              </label>

              {/* Message Textarea (Figma node 232:188) */}
              <label className="flex flex-col gap-[8px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[20px] text-white">
                  Message
                </span>
                <textarea
                  value={formData.message}
                  onChange={(e) => {
                    setSubmitted(false);
                    setFormData({ ...formData, message: e.target.value });
                  }}
                  className="font-dm-sans h-[114px] w-full resize-none rounded-[8px] bg-[#88644E] p-4 text-[14px] text-white outline-none transition-shadow focus:ring-2 focus:ring-[#F7E9D8]/70"
                />
              </label>

              {/* Submit Button Row (Figma node 232:192) */}
              <div className="flex flex-wrap items-center gap-4 pt-[8px]">
                <button
                  type="submit"
                  className="font-instrument inline-flex cursor-pointer items-center justify-center rounded-[68px] bg-[#F7E9D8] px-[24px] py-[12px] text-[15px] font-semibold leading-[20px] text-[#71513D] transition-all duration-200 hover:bg-white active:scale-[0.99]"
                >
                  Submit Enquiry
                </button>

                {submitted && (
                  <p className="font-dm-sans text-[14px] font-medium text-[#F7E9D8]">
                    Thank you! Your enquiry has been received.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Education & Clinical Experience Schedule (Figma node 232:196) */}
        <div className="flex w-full flex-col lg:flex-1 min-[1360px]:w-[562px] min-[1360px]:flex-none">
          <h2 className="font-dm-sans text-[32px] font-bold leading-[1.18] tracking-[-0.5px] text-[#191B23] sm:text-[38px] lg:text-[44px] lg:leading-[52px]">
            Education &amp; Clinical Experience
          </h2>

          {/* Schedule Table (Figma nodes 232:199 - 232:243) */}
          <div className="mt-[30px] w-full">
            {SCHEDULE_ROWS.map((row, idx) => (
              <div
                key={row.day}
                className={`grid grid-cols-[1fr_1fr_1.1fr] items-center gap-3 sm:grid-cols-[196px_152px_1fr] sm:gap-[16px] ${
                  idx > 0 ? "border-t border-[#C3C6D7]/50" : ""
                } ${row.multiline ? "py-[17px]" : "py-[16px]"}`}
              >
                {/* Day Column */}
                <div className="font-dm-sans text-[14px] font-normal leading-[22px] text-[#191B23] sm:text-[15px]">
                  {row.day}
                </div>

                {/* Hours Column */}
                <div className="font-dm-sans flex flex-col gap-[4px] text-[14px] font-normal leading-[22px] text-[#191B23] sm:text-[15px]">
                  {row.times.map((time) => (
                    <span key={time}>{time}</span>
                  ))}
                </div>

                {/* Location / Role Column */}
                <div className="font-dm-sans flex flex-col items-end gap-[4px] text-right text-[14px] font-normal leading-[22px] text-[#191B23] sm:text-[15px]">
                  {row.locations.map((loc) => (
                    <span
                      key={loc}
                      className={row.wrapLocation ? "max-w-[136px]" : ""}
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer Flexibility Note (Figma node 232:244) */}
          <div className="mt-[28px] flex flex-col gap-[8px] pt-[8px]">
            <h3 className="font-dm-sans text-[20px] font-semibold leading-[26px]">
              <span className="text-[#71513D]">*</span>
              <span className="text-[#191B23]"> Time’s not flexible?</span>
            </h3>
            <p className="font-dm-sans text-[16px] font-normal leading-[22px] text-[#434655]">
              I offer high quality, patient centered healthcare for personalized
              care and excellent results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
