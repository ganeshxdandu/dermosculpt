"use client";

import React from "react";
import { Sparkles } from "lucide-react";

const row1Concerns = [
  "Acne & Breakouts",
  "Acne Scars",
  "Hyperpigmentation",
  "Melasma",
  "Dull & Dehydrated Skin",
  "Open Pores & Texture",
  "Fine Lines & Wrinkles",
  "Hydrafacial Rejuvenation",
  "Sun Damage & Tanning",
  "Dark Circles",
  "Photofacial Care",
  "Uneven Complexion",
];

const row2Concerns = [
  "Excessive Hair Fall",
  "Receding Hairline",
  "Male Pattern Baldness",
  "Female Pattern Thinning",
  "Patchy Beard",
  "Alopecia Areata",
  "FUE Hair Transplant",
  "Dandruff & Scalp Itch",
  "Crown Thinning",
  "PRP Hair Regrowth",
  "Early Greying",
  "Hair Density Loss",
];

const row3Concerns = [
  "Stubborn Abdominal Fat",
  "Double Chin Contouring",
  "Love Handles & Flanks",
  "Facial Volume Loss",
  "HIFU Skin Tightening",
  "Jawline Definition",
  "Body Remodeling",
  "Post-Weight Skin Laxity",
  "Cellulite Smoothing",
  "Anti-Aging Therapy",
  "Cryolipolysis Shaping",
  "Targeted Fat Reduction",
];

export default function Concerns() {
  return (
    <section
      id="concerns"
      className="relative w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 overflow-hidden text-[#212D5F]"
    >
      {/* ===================== SECTION HEADER ===================== */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-10 sm:mb-12">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-wide mb-3 sm:mb-4">
          <Sparkles size={13} className="text-[#FDD700]" />
          <span className="tracking-tight font-medium">Your Concerns, Considered</span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.025em] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-normal leading-tight mb-3 sm:whitespace-nowrap">
          Every Concern Deserves A{" "}
          <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Specialist’s Look.</span>
        </h2>

        {/* Subtitle */}
        <p className="font-body text-[#212D5F]/75 tracking-tight md:tracking-[-0.025em] text-[13.5px] sm:text-[14.5px] font-light max-w-xl mx-auto leading-relaxed">
          From acute skin conditions and progressive hair thinning to non-invasive body contouring.
        </p>
      </div>

      {/* ===================== MARQUEE PILL ROWS ===================== */}
      <div className="relative w-full py-3 space-y-3 sm:space-y-3.5 [mask-image:linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)]">
        {/* Left & Right Edge Overlays with extended height and solid edge */}
        <div className="pointer-events-none absolute -top-8 -bottom-8 left-0 w-36 sm:w-56 md:w-72 lg:w-96 bg-gradient-to-r from-[#F8FAFC] from-20% via-[#F8FAFC] via-40% to-transparent z-20" />
        <div className="pointer-events-none absolute -top-8 -bottom-8 right-0 w-36 sm:w-56 md:w-72 lg:w-96 bg-gradient-to-l from-[#F8FAFC] from-20% via-[#F8FAFC] via-40% to-transparent z-20" />

        {/* Row 1: Flowing Left (Skin) */}
        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-left flex items-center gap-2.5 sm:gap-3">
            {[...row1Concerns, ...row1Concerns].map((item, idx) => (
              <div
                key={`row1-${idx}`}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-[#212D5F] hover:text-white border border-[#212D5F]/15 hover:border-[#FDD700] text-[#212D5F] text-[13px] sm:text-[13.5px] font-normal whitespace-nowrap shadow-[0_2px_6px_rgba(33,45,95,0.03)] transition-colors duration-200 cursor-default select-none"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Flowing Right (Hair Restoration) */}
        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-right flex items-center gap-2.5 sm:gap-3">
            {[...row2Concerns, ...row2Concerns].map((item, idx) => (
              <div
                key={`row2-${idx}`}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#212D5F] hover:bg-[#182147] border border-[#FDD700]/50 text-white text-[13px] sm:text-[13.5px] font-normal whitespace-nowrap shadow-[0_2px_6px_rgba(33,45,95,0.08)] transition-colors duration-200 cursor-default select-none"
              >
                <span className="text-[#FDD700] mr-1">•</span> {item}
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Flowing Left (Body Slimming & Aesthetics) */}
        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-left flex items-center gap-2.5 sm:gap-3">
            {[...row3Concerns, ...row3Concerns].map((item, idx) => (
              <div
                key={`row3-${idx}`}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-[#212D5F] hover:text-white border border-[#212D5F]/15 hover:border-[#FDD700] text-[#212D5F] text-[13px] sm:text-[13.5px] font-normal whitespace-nowrap shadow-[0_2px_6px_rgba(33,45,95,0.03)] transition-colors duration-200 cursor-default select-none"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

