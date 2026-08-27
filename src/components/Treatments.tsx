"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";

const treatmentsData = [
  {
    title: "SKIN CARE",
    subtitle: "Hydrafacial • Photofacial • Peels • Acne Scars",
    image: "https://res.cloudinary.com/wbv9wciq/image/upload/v1787629393/skinV2.png",
    alt: "Dermosculpt Skin Care and Hydrafacial Treatments Hyderabad",
    href: "#contact-cta",
  },
  {
    title: "HAIR RESTORATION",
    subtitle: "FUE / FUT Hair Transplant • PRP Regrowth",
    image: "https://res.cloudinary.com/wbv9wciq/image/upload/v1787629451/hair.png",
    alt: "Dermosculpt Hair Transplants and PRP Therapy",
    href: "#contact-cta",
  },
  {
    title: "BODY SLIMMING",
    subtitle: "Fat Reduction • Cryolipolysis • Body Contouring",
    image: "https://res.cloudinary.com/wbv9wciq/image/upload/v1787629475/aesthetics.png",
    alt: "Dermosculpt Body Slimming and Fat Reduction",
    href: "#contact-cta",
  },
  {
    title: "AESTHETICS & DENTAL",
    subtitle: "HIFU • Anti-Aging • Smile & Craniofacial Care",
    image: "/dental.png",
    alt: "Dermosculpt Facial Aesthetics and Dental Smile Designing Treatments",
    href: "#contact-cta",
  },
];

export default function Treatments() {
  return (
    <section
      id="treatments"
      className="relative w-full bg-white py-16 sm:py-20 md:py-24 lg:py-28 px-6 sm:px-10 md:px-14 lg:px-20 text-[#212D5F]"
    >
      <div className="max-w-[1300px] mx-auto">
        {/* ===================== HEADER ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          {/* Left: Eyebrow + Heading */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-tight mb-3 sm:mb-4">
              <Sparkles size={13} className="text-[#FDD700]" />
              <span className="tracking-tight font-medium">Core Clinical Verticals</span>
            </div>

            <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.035em] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] font-normal leading-[1.24]">
              Specialist Treatments.
              <br />
              Sculpted <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Possibilities.</span>
            </h2>
          </div>

          {/* Right: Subtitle Copy */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <p className="font-body text-[#212D5F]/75 tracking-tight md:tracking-[-0.025em] text-[14.5px] sm:text-[15.5px] lg:text-[16px] font-light leading-[1.68] max-w-[440px]">
              From advanced laser dermatology and high-density FUE hair transplants to non-surgical body slimming, Dermosculpt delivers doctor-led precision for Hyderabad.
            </p>
          </div>
        </div>

        {/* ===================== 4-COLUMN TREATMENT CARDS ===================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 lg:gap-6">
          {treatmentsData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group relative w-full aspect-[3/4.2] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#0C1222] shadow-[0_8px_30px_rgba(33,45,95,0.08)] cursor-pointer block border border-[#212D5F]/10"
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={item.alt}
                fill
                unoptimized
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />

              {/* Bottom Gradient for Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1020]/95 via-[#0C1020]/40 to-transparent pointer-events-none" />

              {/* Bottom Label & Arrow */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col justify-end z-10">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-heading text-white text-[19px] sm:text-[21px] font-normal tracking-tight uppercase">
                    {item.title}
                  </span>

                  <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#FDD700] group-hover:text-[#212D5F] group-hover:scale-110">
                    <ArrowUpRight size={18} strokeWidth={1.75} />
                  </div>
                </div>

                <p className="font-body text-white/70 text-[11.5px] sm:text-[12px] font-light leading-snug tracking-tight">
                  {item.subtitle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
