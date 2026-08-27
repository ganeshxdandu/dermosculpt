"use client";

import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

const spaces = [
  {
    id: "01",
    title: "Reception & Patient Care Desk",
    category: "Arrival Experience & Front Office",
    image: "/receptionv2.jpg",
    aspect: "lg:col-span-7 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[420px]",
    alt: "Dermosculpt Aesthetics Clinic Reception Desk Hyderabad",
  },
  {
    id: "02",
    title: "Executive Waiting Lounge",
    category: "Patient Comfort & Serenity",
    image: "/waiting_lounge.jpg",
    aspect: "lg:col-span-5 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[420px]",
    alt: "Dermosculpt Clinic Executive Waiting Lounge",
  },
  {
    id: "03",
    title: "Glass Entrance & Foyer",
    category: "Aesthetics & Dental Welcome Suite",
    image: "/clinic4.jpg",
    aspect: "lg:col-span-4 aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[360px]",
    alt: "Dermosculpt and Dentozen Glass Entrance Foyer Hyderabad",
  },
  {
    id: "04",
    title: "Hair Diagnostic & Consultation Suite",
    category: "Surgical & Hair Follicle Assessment",
    image: "/reception.jpg",
    aspect: "lg:col-span-4 aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[360px]",
    alt: "Dermosculpt Hair Transplant and Diagnostic Center",
  },
  {
    id: "05",
    title: "Clinic Facade & Landmark",
    category: "Shivaji Towers, Wipro Circle Rd, Gowlidoddy",
    image: "/clinic1.jpg",
    aspect: "lg:col-span-4 aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[360px]",
    alt: "Dermosculpt Aesthetics Clinic Exterior Facade Hyderabad",
  },
];

export default function ClinicSpace() {
  return (
    <section
      id="clinic"
      className="relative w-full bg-white py-16 sm:py-20 md:py-24 lg:py-28 px-6 sm:px-10 md:px-14 lg:px-20 text-[#212D5F]"
    >
      <div className="max-w-[1300px] mx-auto">
        {/* ===================== HEADER ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          {/* Left: Eyebrow + Heading */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-tight mb-3 sm:mb-4">
              <Sparkles size={13} className="text-[#FDD700]" />
              <span className="tracking-tight font-medium">The Clinic Space</span>
            </div>

            <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.03em] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] font-normal leading-[1.2]">
              A Calming Space Designed For{" "}
              <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Your Transformation.</span>
            </h2>
          </div>

          {/* Right: Subtitle Copy */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <p className="font-body text-[#212D5F]/75 tracking-tight md:tracking-[-0.02em] text-[14.5px] sm:text-[15.5px] lg:text-[16px] font-light leading-[1.68] max-w-[460px]">
              Every zone of Dermosculpt is designed to ensure sterile medical hygiene, absolute patient privacy, and cutting-edge aesthetic precision in Hyderabad.
            </p>
          </div>
        </div>

        {/* ===================== EDITORIAL BENTO GRID ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7">
          {spaces.map((item) => (
            <div
              key={item.id}
              className={`group relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#0C1020] shadow-[0_8px_30px_rgba(33,45,95,0.08)] cursor-pointer ${item.aspect}`}
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Vignette for Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1020]/90 via-[#0C1020]/30 to-transparent pointer-events-none" />

              {/* Floating Glassmorphic Pill Caption (Bottom) */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between z-10">
                <div className="flex items-center gap-2.5">
                  <span className="font-heading text-white/60 text-[12px] sm:text-[13px] tracking-wider">
                    {item.id}
                  </span>
                  <div className="h-3 w-[1px] bg-white/20" />
                  <div>
                    <h3 className="font-body font-medium text-white text-[14px] sm:text-[15px] md:text-[16px] tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-body text-white/70 text-[11.5px] sm:text-[12px] font-light tracking-tight mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Subtle Hover Pill Indicator */}
                <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#FDD700] group-hover:border-[#FDD700] group-hover:text-[#212D5F] group-hover:scale-110">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

