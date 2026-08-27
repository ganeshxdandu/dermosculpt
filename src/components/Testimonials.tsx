"use client";

import React from "react";
import { Star, Sparkles } from "lucide-react";

const row1Reviews = [
  {
    name: "Siri Reddy",
    badge: "Hair Regrowth Care",
    text: "Friendly doctor and wonderful staff. The specialist has a great medical balance and gave the exact right advice for my hair loss. Very affordable prices and visible regrowth within weeks!",
  },
  {
    name: "Vijaya Durga",
    badge: "Hydrafacial Experience",
    text: "This was my first time getting a Hydrafacial done at Dermosculpt Aesthetics. The doctor started with in-depth skin analysis, medical history, and explained what damages our skin barrier. The best clinical experience ever!",
  },
  {
    name: "Naveen Moses Rajkumar",
    badge: "Acne & Hair Fall",
    text: "Extremely friendly and knowledgeable doctors. Had hair fall and acne treatments tailored to my skin type. The team knows exactly what they’re doing. 100% recommended in Hyderabad!",
  },
  {
    name: "Kalyan Ram",
    badge: "FUE Hair Transplant",
    text: "Underwent an FUE hair restoration with the surgical team. Natural hairline design, minimal discomfort, and the graft density is phenomenal. Top hair transplant center in Gowlidoddy.",
  },
  {
    name: "Deepika V.",
    badge: "Pigmentation & Peels",
    text: "I had stubborn acne marks and sun tanning. The customized chemical peels and photofacial restored my natural skin glow without any downtime. Very clean and hygienic clinic.",
  },
];

const row2Reviews = [
  {
    name: "Ravi Teja",
    badge: "Fat Reduction & Slimming",
    text: "Opted for non-invasive fat reduction and body contouring at Dermosculpt. The team guided me on realistic milestones and the inch-loss results on my abdomen were visible within a month.",
  },
  {
    name: "Swathi M.",
    badge: "Anti-Aging & HIFU",
    text: "Painless HIFU skin tightening session. My jawline feels sculpted and fine lines around my eyes softened naturally. Appreciate the transparency and zero sales pressure.",
  },
  {
    name: "Anand Verma",
    badge: "PRP Hair Therapy",
    text: "After 3 sessions of PRP therapy, my hair thinning has completely halted and new baby hairs are sprouting along the temples. Highly competent dermatologists.",
  },
  {
    name: "Pooja Hegde",
    badge: "Medical Medi-Facial",
    text: "The clinic ambiance at Shivaji Towers is calm and welcoming. The doctors take time to understand your lifestyle before prescribing anything. My skin feels fresh and hydrated.",
  },
  {
    name: "Suresh Babu",
    badge: "Scalp Consultation",
    text: "Honest diagnosis and reasonable treatment packages. They don't push unnecessary procedures and focus on evidence-based dermatology.",
  },
];

function ReviewCard({ review }: { review: { name: string; badge: string; text: string } }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-[310px] sm:w-[360px] md:w-[390px] shrink-0 bg-white rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 border border-[#212D5F]/8 shadow-[0_4px_24px_rgba(33,45,95,0.04)] flex flex-col justify-between transition-all duration-300 hover:border-[#FDD700]/60 hover:shadow-[0_8px_30px_rgba(33,45,95,0.08)] cursor-default select-none">
      {/* Top: Star Rating & Treatment Badge */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-1 text-[#FDD700]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-[#FDD700] text-[#FDD700]" />
          ))}
        </div>

        <span className="text-[11px] font-medium tracking-tight px-2.5 py-1 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/10">
          {review.badge}
        </span>
      </div>

      {/* Review Body */}
      <p className="font-body text-[#212D5F]/80 text-[13px] sm:text-[13.5px] font-light leading-[1.65] mb-5">
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Bottom: Patient Info & Google Badge */}
      <div className="flex items-center justify-between pt-3.5 border-t border-[#212D5F]/8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#212D5F] text-white text-[11px] font-medium flex items-center justify-center tracking-tight">
            {initials}
          </div>
          <div>
            <h4 className="font-body font-medium text-[#212D5F] text-[13px] leading-none">
              {review.name}
            </h4>
            <span className="font-body text-[#212D5F]/50 text-[10.5px] font-light">
              Verified Patient
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[#212D5F]/40 text-[11px] font-body">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Google Review</span>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 overflow-hidden text-[#212D5F]"
    >
      {/* ===================== SECTION HEADER ===================== */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-wide mb-3 sm:mb-4">
          <Sparkles size={13} className="text-[#FDD700]" />
          <span className="tracking-tight font-medium">Verified Patient Stories</span>
        </div>

        <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.025em] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-normal leading-tight mb-3">
          Stories Of Care & <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Confidence.</span>
        </h2>

        <p className="font-body text-[#212D5F]/75 tracking-tight md:tracking-[-0.025em] text-[13.5px] sm:text-[14.5px] font-light max-w-xl mx-auto leading-relaxed">
          Real feedback from patients who entrusted Dermosculpt Aesthetics with their skin health, hair restoration, and body goals.
        </p>
      </div>

      {/* ===================== DUAL MARQUEE ROWS ===================== */}
      <div className="relative w-full py-2 space-y-4 [mask-image:linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)]">
        {/* Edge Overlays */}
        <div className="pointer-events-none absolute -top-6 -bottom-6 left-0 w-28 sm:w-48 md:w-64 bg-gradient-to-r from-[#F8FAFC] from-30% to-transparent z-20" />
        <div className="pointer-events-none absolute -top-6 -bottom-6 right-0 w-28 sm:w-48 md:w-64 bg-gradient-to-l from-[#F8FAFC] from-30% to-transparent z-20" />

        {/* Row 1: Flowing Left */}
        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-left flex items-center gap-4 sm:gap-5">
            {[...row1Reviews, ...row1Reviews].map((rev, idx) => (
              <ReviewCard key={`t-row1-${idx}`} review={rev} />
            ))}
          </div>
        </div>

        {/* Row 2: Flowing Right */}
        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-right flex items-center gap-4 sm:gap-5">
            {[...row2Reviews, ...row2Reviews].map((rev, idx) => (
              <ReviewCard key={`t-row2-${idx}`} review={rev} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
