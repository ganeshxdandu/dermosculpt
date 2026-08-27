"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronRight, Menu, X, Phone } from "lucide-react";

interface LogoProps {
  variant?: "white" | "color";
}

export function Logo({ variant = "white" }: LogoProps) {
  const isColor = variant === "color";

  return (
    <div className="relative flex items-center select-none py-1">
      <div className={`relative h-[34px] sm:h-[40px] w-[180px] sm:w-[210px] transition-all duration-300 ${!isColor ? "brightness-0 invert drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]" : ""}`}>
        <Image
          src="/logo.png"
          alt="Dermosculpt Aesthetics Clinic Logo"
          fill
          priority
          className="object-contain object-left"
        />
      </div>
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroThreshold = window.innerHeight * 0.85;

      setIsPastHero(currentScrollY > heroThreshold);

      if (currentScrollY <= 30) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Concerns", href: "#concerns" },
    { label: "Treatments", href: "#treatments" },
    { label: "Specialists", href: "#doctor" },
    { label: "Clinic Space", href: "#clinic" },
    { label: "Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full px-6 sm:px-10 md:px-12 lg:px-16 py-2.5 sm:py-3 min-h-[64px] sm:min-h-[68px] flex items-center transition-all duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isPastHero
            ? "bg-white/95 backdrop-blur-md border-b border-[#212D5F]/10 shadow-[0_4px_20px_rgba(33,45,95,0.06)] text-[#212D5F]"
            : "bg-transparent border-b border-white/10 text-white"
        }`}
      >
        <div className="w-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center" aria-label="Dermosculpt Aesthetics Clinic">
            <Logo variant={isPastHero ? "color" : "white"} />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-[13.5px] lg:text-[14px] tracking-tight font-normal transition-colors duration-150 ${
                  isPastHero
                    ? "text-[#212D5F]/85 hover:text-[#FDD700]"
                    : "text-white/90 hover:text-[#FDD700]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right CTA / Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Call desk number (desktop large) */}
            <a
              href="tel:+918885374993"
              className={`hidden lg:flex items-center gap-1.5 text-[12.5px] font-normal transition-colors ${
                isPastHero ? "text-[#212D5F]/80 hover:text-[#FDD700]" : "text-white/85 hover:text-[#FDD700]"
              }`}
            >
              <Phone size={13} className="text-[#FDD700]" />
              <span>+91 88853 74993</span>
            </a>

            {/* Desktop CTA */}
            <a
              href="https://wa.me/918885374993?text=Hi%20Dermosculpt%20Aesthetics,%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className={`group hidden sm:inline-flex h-[44px] px-[20px] w-auto items-center justify-center gap-2 rounded-full text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                isPastHero
                  ? "bg-[#212D5F] hover:bg-[#182147] text-white shadow-sm"
                  : "bg-[#212D5F]/85 hover:bg-[#212D5F] backdrop-blur-md border border-[#FDD700]/50 text-white"
              }`}
            >
              <span>Book Appointment</span>
              <ChevronRight
                size={14}
                className="text-[#FDD700] group-hover:translate-x-0.5 transition-transform duration-150"
              />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                isPastHero
                  ? "bg-[#212D5F]/10 hover:bg-[#212D5F]/20 text-[#212D5F] border border-[#212D5F]/20"
                  : "bg-white/10 hover:bg-white/15 text-white border border-white/20"
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ===================== MOBILE NAVIGATION DRAWER ===================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0c1020]/95 backdrop-blur-2xl md:hidden flex flex-col justify-between p-6 sm:p-8 animate-in fade-in duration-200">
          {/* Mobile Header Top */}
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <Logo variant="white" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/15 text-white"
              aria-label="Close Navigation Menu"
            >
              <X size={18} />
            </button>
          </div>

          {/* Mobile Links List */}
          <nav className="flex flex-col gap-5 py-6">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-light text-white/90 hover:text-[#FDD700] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile CTA */}
          <div className="pt-6 border-t border-white/10 space-y-3">
            <a
              href="tel:+918885374993"
              className="w-full h-[46px] rounded-full text-center text-sm font-normal text-white bg-white/10 border border-white/20 flex items-center justify-center gap-2"
            >
              <Phone size={15} className="text-[#FDD700]" />
              <span>Call +91 88853 74993</span>
            </a>

            <a
              href="https://wa.me/918885374993?text=Hi%20Dermosculpt%20Aesthetics,%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full h-[48px] px-[20px] rounded-full text-center text-sm font-medium text-white bg-[#212D5F] border border-[#FDD700]/50 hover:bg-[#182147] transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Book Appointment On WhatsApp</span>
              <ChevronRight size={15} className="text-[#FDD700]" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}


