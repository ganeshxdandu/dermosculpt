"use client";

import React, { useEffect } from "react";
import Script from "next/script";
import { ArrowUpRight } from "lucide-react";

function InstagramIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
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

export default function InstagramFeed() {
  useEffect(() => {
    // Custom DOM observer to ensure Dermosculpt styling applies dynamically
    const applyStyling = () => {
      const elfsightContainer = document.querySelector(".elfsight-app-1b4e3f13-ef13-4d10-822f-2a029a1b9479");
      if (elfsightContainer) {
        const items = elfsightContainer.querySelectorAll<HTMLElement>("[class*='eapps-instagram-feed-posts-item']");
        items.forEach((item) => {
          item.style.borderRadius = "24px";
          item.style.overflow = "hidden";
          item.style.boxShadow = "0 4px 20px rgba(33, 45, 95, 0.06)";
          item.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease";
        });
      }
    };

    applyStyling();
    const observer = new MutationObserver(applyStyling);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="instagram"
      className="relative w-full bg-white py-16 sm:py-20 md:py-24 lg:py-28 px-6 sm:px-10 md:px-14 lg:px-20 text-[#212D5F]"
    >
      {/* Elfsight Platform Script */}
      <Script
        src="https://elfsightcdn.com/platform.js"
        strategy="lazyOnload"
      />

      <div className="max-w-[1300px] mx-auto">
        {/* ===================== HEADER ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14">
          {/* Left: Eyebrow + Heading */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-tight mb-3 sm:mb-4">
              <InstagramIcon size={13} className="text-[#FDD700]" />
              <span className="tracking-tight font-medium">@dermosculpt_aesthetics</span>
            </div>

            <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.03em] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] font-normal leading-[1.2]">
              Inside The World Of{" "}
              <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Dermosculpt.</span>
            </h2>
          </div>

          {/* Right: CTA Follow Button */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <a
              href="https://www.instagram.com/dermosculpt_aesthetics/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-[44px] px-[22px] rounded-full bg-[#212D5F] text-white text-[13.5px] font-medium tracking-tight hover:bg-[#182147] border border-[#FDD700]/50 transition-all duration-300 group cursor-pointer shadow-sm"
            >
              <span>Follow On Instagram</span>
              <ArrowUpRight size={17} className="text-[#FDD700] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* ===================== ELFSIGHT LIVE WIDGET CONTAINER ===================== */}
        <div className="relative w-full min-h-[320px]">
          <div
            className="elfsight-app-1b4e3f13-ef13-4d10-822f-2a029a1b9479"
            data-elfsight-app-lazy
          />
        </div>
      </div>
    </section>
  );
}

