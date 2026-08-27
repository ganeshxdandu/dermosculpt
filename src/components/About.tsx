"use client";

import React from "react";
import Image from "next/image";
import { Star, Award, Users, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative w-full bg-white py-16 sm:py-20 md:py-24 lg:py-28 px-6 sm:px-10 md:px-14 lg:px-20 text-[#212D5F]">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* ===================== LEFT: CLINIC HALL IMAGE WITH CIRCULAR BADGE ===================== */}
        <div className="lg:col-span-6 xl:col-span-6 relative">
          {/* Main Hall Image Card */}
          <div className="relative w-full aspect-[4/4.5] sm:aspect-[16/11] lg:aspect-[4/4.5] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#e8eef5] shadow-[0_12px_40px_rgba(33,45,95,0.08)] border border-[#212D5F]/8">
            <Image
              src="/waiting_lounge.jpg"
              alt="Dermosculpt Aesthetics Clinic Welcome Lounge Hyderabad"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={100}
              className="object-cover"
            />
          </div>

          {/* Overlapping Circular Brand Badge */}
          <div className="absolute -bottom-7 -right-5 sm:-bottom-9 sm:-right-7 lg:-bottom-10 lg:-right-8 z-20">
            <div className="relative w-[115px] h-[115px] sm:w-[130px] sm:h-[130px] rounded-full bg-[#212D5F] flex items-center justify-center select-none shadow-[0_10px_30px_rgba(33,45,95,0.35)] border-2 border-[#FDD700]/50">
              {/* Circular Curved Text SVG */}
              <svg
                viewBox="0 0 140 140"
                className="absolute inset-0 w-full h-full animate-[spin_24s_linear_infinite]"
              >
                <defs>
                  <path
                    id="badgeCirclePath"
                    d="M 70, 70 m -49, 0 a 49,49 0 1,1 98,0 a 49,49 0 1,1 -98,0"
                  />
                </defs>
                <text
                  className="text-[8px] sm:text-[8.5px] font-medium fill-white uppercase"
                  style={{ letterSpacing: "2.8px" }}
                >
                  <textPath href="#badgeCirclePath" startOffset="0%">
                    DERMOSCULPT • CLINICAL AESTHETICS • HYDERABAD • 
                  </textPath>
                </text>
              </svg>

              {/* Center Diamond Icon */}
              <div className="relative z-10 w-[38px] sm:w-[44px] h-[38px] sm:h-[44px] flex items-center justify-center pointer-events-none text-[#FDD700]">
                <Sparkles size={22} className="text-[#FDD700]" />
              </div>
            </div>
          </div>
        </div>

        {/* ===================== RIGHT: CONTENT & STATS ===================== */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center lg:pl-4 xl:pl-8">
          {/* Eyebrow Badge */}
          <div className="mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-wide">
              <Sparkles size={13} className="text-[#FDD700]" />
              <span className="tracking-tight font-medium">About Dermosculpt Aesthetics</span>
            </div>
          </div>

          {/* Heading */}
          <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.025em] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-normal leading-[1.18] mb-4 sm:mb-5">
            Where Dermatological Science Meets
            <br />
            A More <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Personal Approach.</span>
          </h2>

          {/* Body Paragraphs */}
          <div className="font-body text-[#212D5F]/80 text-base sm:text-[14.5px] tracking-tight leading-[1.68] space-y-4 mb-8 sm:mb-10 max-w-[540px]">
            <p>
              At Dermosculpt Aesthetics Clinic, we believe healthy, radiant skin and confident posture are the foundation of well-being. Located at Gowlidoddy near Hyderabad’s Financial District, we bring together board-certified dermatologists, micro-vascular surgeons, and hair transplant specialists under one roof.
            </p>
            <p>
              From non-invasive Hydrafacial therapies and advanced laser skin resurfacing to precision FUE hair transplants and targeted body slimming, we combine US-FDA approved technologies with evidence-based clinical protocols tailored to your unique biology.
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-[500px]">
            {/* Stat 1: Hair Transplants */}
            <div className="border-r border-[#212D5F]/15 pr-2 sm:pr-4">
              <div className="font-heading text-[30px] sm:text-[36px] text-[#212D5F] leading-none mb-1.5">
                500+
              </div>
              <p className="text-[11.5px] sm:text-[12px] text-[#212D5F]/70 font-body leading-tight">
                Hair Transplants
              </p>
            </div>

            {/* Stat 2: Google Rating */}
            <div className="border-r border-[#212D5F]/15 pr-2 sm:pr-4 pl-1 sm:pl-2">
              <div className="font-heading text-[30px] sm:text-[36px] text-[#212D5F] leading-none flex items-center gap-1 mb-1.5">
                <span>4.9</span>
                <Star size={16} className="text-[#FDD700] fill-[#FDD700]" />
              </div>
              <p className="text-[11.5px] sm:text-[12px] text-[#212D5F]/70 font-body leading-tight">
                Google Rating
              </p>
            </div>

            {/* Stat 3: Cosmetic Surgeries */}
            <div className="pl-1 sm:pl-2">
              <div className="font-heading text-[30px] sm:text-[36px] text-[#212D5F] leading-none mb-1.5">
                250+
              </div>
              <p className="text-[11.5px] sm:text-[12px] text-[#212D5F]/70 font-body leading-tight">
                Sculpting Procedures
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

