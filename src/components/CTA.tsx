"use client";

import React from "react";
import { Phone, ArrowUpRight, Clock, MapPin, Sparkles } from "lucide-react";

function RiWhatsappFill({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

export default function CTA() {
  return (
    <section
      id="contact-cta"
      className="relative w-full bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* ===================== NAVY HERO CTA CONTAINER ===================== */}
        <div className="relative w-full bg-[#212D5F] rounded-[28px] sm:rounded-[36px] md:rounded-[40px] overflow-hidden text-white shadow-[0_20px_50px_rgba(33,45,95,0.3)] p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col items-center text-center border border-[#FDD700]/30">
          
          {/* Noise Grain Texture Overlay */}
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.35] mix-blend-overlay z-0"
            xmlns="http://www.w3.org/2000/svg"
          >
            <filter id="ctaNoise">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#ctaNoise)" />
          </svg>

          {/* Golden Ambient Glow in Center */}
          <div className="absolute w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] bg-[#FDD700]/15 rounded-full blur-[130px] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />

          {/* Foreground Content */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#FDD700]/50 text-white text-[12px] sm:text-[12.5px] font-normal tracking-tight mb-4 sm:mb-6 backdrop-blur-sm">
              <Sparkles size={13} className="text-[#FDD700]" />
              <span>Begin Your Transformation</span>
            </div>

            {/* Heading */}
            <h2 className="font-heading text-white tracking-tight md:tracking-[-0.03em] text-[28px] sm:text-[36px] md:text-[42px] lg:text-[46px] font-normal leading-[1.18] sm:leading-[1.2] mb-4 sm:mb-5">
              Ready For Healthy, Radiant Skin & Hair?
              <br />
              <span className="text-[#FDD700]">Let&apos;s Connect Today.</span>
            </h2>

            {/* Subtitle */}
            <p className="font-body text-white/85 tracking-tight md:tracking-[-0.02em] text-[14.5px] sm:text-[15.5px] md:text-[16px] font-light leading-[1.65] max-w-lg mb-8 sm:mb-10">
              Schedule your personalized consultation with our specialist doctors at our Gowlidoddy, Hyderabad clinic. Experience doctor-led, results-driven clinical care.
            </p>

            {/* Action Buttons: WhatsApp & Direct Call */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md">
              {/* WhatsApp Button */}
              <a
                href="https://wa.me/918885374993?text=Hi%20Dermosculpt%20Aesthetics,%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-[46px] px-[22px] rounded-full bg-[#25D366] text-white text-[14px] font-medium tracking-tight shadow-[0_4px_20px_rgba(37,211,102,0.35)] hover:bg-[#20bd5a] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group cursor-pointer"
              >
                <RiWhatsappFill size={18} />
                <span>Chat On WhatsApp</span>
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Direct Call Button */}
              <a
                href="tel:+918885374993"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-[46px] px-[22px] rounded-full bg-white text-[#212D5F] text-[14px] font-medium tracking-tight shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/95 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group cursor-pointer"
              >
                <Phone size={15} />
                <span>Call +91 88853 74993</span>
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Quick Metadata Bar */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/15 text-white/75 text-[12px] sm:text-[12.5px] font-light tracking-tight">
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-[#FDD700]" />
                <span>Shivaji Towers, Wipro Circle Rd, Gowlidoddy, Hyderabad</span>
              </div>
              <div className="hidden sm:inline text-white/30">•</div>
              <div className="flex items-center gap-1.5">
                <Clock size={13} className="text-[#FDD700]" />
                <span>Mon – Sat: 10:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

