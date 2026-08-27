"use client";

import React from "react";
import { Logo } from "@/components/Header";
import { MapPin, Phone, Clock, ArrowUp, Mail } from "lucide-react";

function RiWhatsappFill({ size = 16, className = "" }: { size?: number; className?: string }) {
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

function RiInstagramLine({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#0C1020] text-white pt-16 sm:pt-20 pb-10 sm:pb-12 px-6 sm:px-10 md:px-14 lg:px-20 overflow-hidden border-t border-white/10">
      
      {/* Noise Grain Texture Overlay */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.25] mix-blend-overlay z-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="footerNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#footerNoise)" />
      </svg>

      {/* Radial Gradient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#FDD700]/10 via-transparent to-black/40 pointer-events-none z-0" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        
        {/* ===================== TOP GRID ===================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-14 border-b border-white/15">
          
          {/* Column 1: Brand Logo & Bio (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="mb-5">
                <Logo variant="white" />
              </div>

              <p className="font-body text-white/80 text-[13.5px] font-light leading-[1.68] tracking-tight max-w-sm mb-6">
                A multidisciplinary medical collective in Hyderabad specializing in advanced clinical dermatology, FUE/FUT hair restoration, and targeted body sculpting. Dedicated to US-FDA approved technologies and natural, sustainable outcomes.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-[11.5px] tracking-tight backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FDD700]" />
                <span>US-FDA Approved Equipment & Protocols</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="flex items-center gap-2.5 mt-6">
              <a
                href="https://www.instagram.com/dermosculpt_aesthetics/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#FDD700] hover:border-[#FDD700] hover:text-[#212D5F] transition-all duration-300 shadow-sm"
              >
                <RiInstagramLine size={16} />
              </a>

              <a
                href="https://wa.me/918885374993"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-300 shadow-sm"
              >
                <RiWhatsappFill size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Clinical Treatments (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-white text-[17px] font-normal tracking-tight mb-4">
              Treatments
            </h3>
            <ul className="space-y-2.5 font-body text-[13px] text-white/75 font-light tracking-tight">
              <li>
                <a href="#treatments" className="hover:text-[#FDD700] transition-colors">
                  Hydrafacial & Peels
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#FDD700] transition-colors">
                  FUE Hair Transplant
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#FDD700] transition-colors">
                  PRP Hair Regrowth
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#FDD700] transition-colors">
                  Cryolipolysis Fat Loss
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#FDD700] transition-colors">
                  Acne & Scar Remodeling
                </a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#FDD700] transition-colors">
                  HIFU Skin Tightening
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation (Span 2) */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-white text-[17px] font-normal tracking-tight mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 font-body text-[13px] text-white/75 font-light tracking-tight">
              <li>
                <a href="#about" className="hover:text-[#FDD700] transition-colors">
                  About Dermosculpt
                </a>
              </li>
              <li>
                <a href="#concerns" className="hover:text-[#FDD700] transition-colors">
                  Treated Concerns
                </a>
              </li>
              <li>
                <a href="#doctor" className="hover:text-[#FDD700] transition-colors">
                  Medical Specialists
                </a>
              </li>
              <li>
                <a href="#clinic" className="hover:text-[#FDD700] transition-colors">
                  Clinic Space
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#FDD700] transition-colors">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FDD700] transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Visit Clinic & Live Google Map (Span 4) */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-white text-[17px] font-normal tracking-tight mb-3">
              Visit Clinic & Location
            </h3>
            
            <div className="space-y-2 font-body text-[12.5px] text-white/85 font-light tracking-tight mb-3">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-[#FDD700] shrink-0 mt-0.5" />
                <span>
                  1st Floor, 105/3, Shivaji Towers, Wipro Circle Rd, Gowlidoddy, Serilingampalle (M), Hyderabad, Telangana 500032
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1.5">
                  <Phone size={13} className="text-[#FDD700] shrink-0" />
                  <a href="tel:+918885374993" className="hover:text-[#FDD700] transition-colors">
                    +91 88853 74993
                  </a>
                  <span className="text-white/40">/</span>
                  <a href="tel:+916304490882" className="hover:text-[#FDD700] transition-colors">
                    63044 90882
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <Mail size={13} className="text-[#FDD700] shrink-0" />
                  <a href="mailto:reachus@dermosculpt.in" className="hover:text-[#FDD700] transition-colors">
                    reachus@dermosculpt.in
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Live Google Map */}
            <div className="relative w-full h-[180px] rounded-[18px] overflow-hidden border border-white/20 shadow-[0_8px_25px_rgba(0,0,0,0.25)] bg-[#0C1222]">
              <iframe
                src="https://maps.google.com/maps?q=105/3,%20Wipro%20Circle%20Rd,%20Gowlidoddy,%20Hyderabad,%20Telangana%20500032&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover"
                title="Dermosculpt Aesthetics Clinic Google Map Location Hyderabad"
              />
            </div>
          </div>
        </div>

        {/* ===================== BOTTOM BAR ===================== */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[12px] text-white/60 font-body font-light tracking-tight">
          <div>
            © {new Date().getFullYear()} Dermosculpt Aesthetics Clinic LLP. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Hyderabad, Telangana</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

