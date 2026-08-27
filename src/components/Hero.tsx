"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight, ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-screen h-screen min-h-[600px] overflow-hidden bg-[#0C1222] text-white selection:bg-[#0A84B6]/30 font-body flex flex-col justify-between">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0 select-none">
        <Image
          src="/hero.png"
          alt="Dermosculpt Aesthetics Clinic"
          fill
          priority
          quality={100}
          className="object-cover object-[52%_30%] md:object-[50%_35%] lg:object-center"
        />
        {/* Ambient Subtle Gradients */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1222]/70 via-[#0C1222]/30 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#0C1222]/60 pointer-events-none" />
      </div>

      {/* Top Header Placeholder Spacer */}
      <div className="w-full h-[64px] sm:h-[68px]" />

      {/* ===================== HERO MAIN CONTENT ===================== */}
      <div className="relative z-10 w-full px-6 sm:px-10 md:px-12 lg:px-16 pb-6 sm:pb-8">
        <div className="w-full max-w-[720px] mb-2 sm:mb-4 md:mb-6">
          {/* Badge / Pill Tag */}
          <div className="h-[32px] px-[15px] inline-flex items-center gap-2 rounded-full bg-[#212D5F]/70 backdrop-blur-md border border-[#FDD700]/50 text-white mb-4 sm:mb-5 shadow-sm">
            <Sparkles size={13} className="text-[#FDD700] shrink-0" />

            <span className="text-[10px] sm:text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/95">
              DERMOSCULPT
            </span>

            <span className="text-[9px] text-white/50 font-normal px-0.5">✕</span>

            <span className="text-[10px] sm:text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#FDD700]">
              HYDERABAD
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-heading text-white text-[32px] leading-[36px] sm:text-[38px] sm:leading-[43px] md:text-[45px] md:leading-[50px] lg:text-[52px] lg:leading-[58px] font-normal tracking-[-0.015em] mb-4 sm:mb-5">
            <span className="block whitespace-nowrap">Where Science Meets</span>
            <span className="block whitespace-nowrap text-white">
              Sculpted <span className="text-[#FDD700]">Elegance.</span>
            </span>
          </h1>

          {/* Paragraph */}
          <p className="font-body text-white/85 text-[13.5px] sm:text-[14.5px] md:text-[15px] font-light leading-[1.62] max-w-[500px] mb-6 sm:mb-7">
            Comprehensive dermatology, advanced FUE/FUT hair restoration, and non-invasive body sculpting delivered by board-certified specialists in Hyderabad.
          </p>

          {/* Explore Treatments CTA */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#treatments"
              className="group h-[44px] px-[22px] w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#212D5F] hover:bg-[#182147] border border-[#FDD700]/50 text-white font-medium text-[14px] shadow-[0_4px_20px_rgba(33,45,95,0.4)] transition-all duration-200 cursor-pointer"
            >
              <span>Explore Treatments</span>
              <ChevronRight
                size={14}
                className="text-[#FDD700] group-hover:translate-x-0.5 transition-transform duration-150"
              />
            </a>

            <a
              href="https://wa.me/918885374993?text=Hi%20Dermosculpt%20Aesthetics,%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="h-[44px] px-[20px] inline-flex items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-normal text-[13.5px] transition-all duration-200 cursor-pointer"
            >
              <span>Book Appointment</span>
            </a>
          </div>
        </div>
      </div>

      {/* ===================== RIGHT VERTICAL TEXT ===================== */}
      <div className="absolute right-4 sm:right-6 md:right-7 lg:right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none hidden sm:flex items-center justify-center">
        <div className="vertical-text text-[9.5px] font-normal tracking-[0.26em] text-white/50 uppercase select-none flex items-center gap-3">
          <span>SKIN</span>
          <span className="text-[#FDD700] text-[7px]">•</span>
          <span>HAIR</span>
          <span className="text-[#FDD700] text-[7px]">•</span>
          <span>SLIMMING</span>
          <span className="text-[#FDD700] text-[7px]">•</span>
          <span>AESTHETICS</span>
        </div>
      </div>

      {/* ===================== BOTTOM RIGHT SCROLL DOWN ===================== */}
      <div className="absolute bottom-6 sm:bottom-7 right-6 sm:right-10 md:right-12 lg:px-16 z-20 flex items-center">
        <a
          href="#about"
          className="group flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-medium tracking-[0.18em] text-white/60 hover:text-white transition-colors duration-200 uppercase select-none cursor-pointer"
        >
          <span className="group-hover:tracking-[0.22em] transition-all duration-300">SCROLL DOWN</span>
          <ArrowDown size={12} className="text-white/60 group-hover:text-white transition-colors animate-scroll-bounce" />
        </a>
      </div>
    </section>
  );
}

