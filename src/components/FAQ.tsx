"use client";

import React, { useState } from "react";
import { Plus, Minus, Sparkles } from "lucide-react";

const faqs = [
  {
    question: "What makes Dermosculpt Aesthetics different from other clinics in Hyderabad?",
    answer:
      "Dermosculpt operates as a multidisciplinary clinical collective. Under one roof, you have access to senior consultant dermatologists, micro-vascular surgeons, and hair transplant specialists. We utilize US-FDA approved technologies and custom-tailor every protocol to your unique anatomy.",
  },
  {
    question: "Are FUE Hair Transplants permanent and natural-looking?",
    answer:
      "Yes, absolutely. Follicular Unit Extraction (FUE) transplants donor hair follicles from the permanent zone at the back of the scalp. Our transplant surgeons meticulously place each graft respecting natural growth angles, curl, and density for an undetectable, lifetime hairline.",
  },
  {
    question: "How does non-invasive fat reduction and body slimming work?",
    answer:
      "Our body slimming protocols utilize advanced Cryolipolysis (controlled cooling to break down fat cells), Ultrasound Cavitation, and Radiofrequency therapy. These non-surgical procedures destroy targeted stubborn fat deposits with zero downtime and no incisions.",
  },
  {
    question: "Is the Hydrafacial treatment safe for sensitive or acne-prone skin?",
    answer:
      "Yes. Our medical-grade Hydrafacial combines gentle vortex extraction, chemical exfoliation, and antioxidant serum infusion. Our dermatologists customize the booster serums specifically for acne, pigmentation, or sensitive skin barriers.",
  },
  {
    question: "How many sessions are typically required for noticeable results?",
    answer:
      "For treatments like Hydrafacial and skin peels, results are noticeable immediately. For hair loss therapies (PRP / GFC) and body slimming, patients typically undergo 3 to 6 structured sessions for maximum, sustained transformation.",
  },
  {
    question: "How do I schedule an in-person consultation at your Hyderabad clinic?",
    answer:
      "You can easily book by calling our clinic desk at +91 88853 74993 / +91 63044 90882 or messaging us directly on WhatsApp. We are conveniently located at Shivaji Towers, Wipro Circle Road, Gowlidoddy, Hyderabad.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 lg:py-28 px-6 sm:px-10 md:px-14 lg:px-20 text-[#212D5F]"
    >
      <div className="max-w-[1000px] mx-auto">
        {/* ===================== SECTION HEADER ===================== */}
        <div className="text-center mb-12 sm:mb-16">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#212D5F]/6 text-[#212D5F] border border-[#212D5F]/15 text-[12px] sm:text-[12.5px] font-normal tracking-wide mb-3 sm:mb-4">
            <Sparkles size={13} className="text-[#FDD700]" />
            <span className="tracking-tight font-medium">Clear Answers</span>
          </div>

          {/* Heading */}
          <h2 className="font-heading text-[#212D5F] tracking-tight md:tracking-[-0.03em] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] font-normal leading-[1.2] mb-3.5">
            Frequently Asked <span className="text-[#212D5F] underline decoration-[#FDD700] decoration-2 underline-offset-4">Questions.</span>
          </h2>

          {/* Subtitle */}
          <p className="font-body text-[#212D5F]/75 tracking-tight md:tracking-[-0.02em] text-[14.5px] sm:text-[15.5px] font-light max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our doctor consultations, hair transplant surgery, and aesthetic technologies.
          </p>
        </div>

        {/* ===================== FAQ ACCORDION LIST ===================== */}
        <div className="space-y-3.5 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`transition-all duration-300 rounded-[20px] sm:rounded-[24px] border overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#FDD700]/70 shadow-[0_8px_30px_rgba(33,45,95,0.06)]"
                    : "bg-white/80 border-[#212D5F]/8 hover:border-[#FDD700]/40 hover:bg-white"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 sm:p-6 md:p-7 flex items-center justify-between gap-4 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-body font-medium text-[#212D5F] text-[15px] sm:text-[16.5px] tracking-tight leading-snug">
                    {faq.question}
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#212D5F] text-[#FDD700] rotate-180"
                        : "bg-[#212D5F]/6 text-[#212D5F]"
                    }`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 md:px-7 md:pb-7 pt-0 text-[#212D5F]/80 font-body font-light text-[13.5px] sm:text-[14.5px] leading-[1.7] tracking-tight border-t border-[#212D5F]/6 animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

