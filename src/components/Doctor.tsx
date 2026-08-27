"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Award, ShieldCheck, Stethoscope } from "lucide-react";

const doctors = [
  {
    name: "Dr. Bhaskar Hanuma G",
    role: "Consultant Dermatologist",
    specialty: "Clinical Dermatology • Laser Therapy • Complex Skin",
    experience: "10+ Years",
    image: "https://www.dermosculpt.in/assets/images/doctor/bhaskar_hanuma.jpeg",
  },
  {
    name: "Dr. Devakumar",
    role: "Craniofacial & Transplant Surgeon",
    specialty: "FUE / FUT Hair Restoration • Facial Architecture",
    experience: "12+ Years",
    image: "https://www.dermosculpt.in/assets/images/doctor/drdevakumar.jpg",
  },
  {
    name: "Dr. Gayathri",
    role: "Hair Transplant & Craniofacial Surgeon",
    specialty: "High-Density Hair Implantation • Aesthetics",
    experience: "8+ Years",
    image: "https://www.dermosculpt.in/assets/images/doctor/drgayathri.jpg",
  },
  {
    name: "Dr. Vigneshwar",
    role: "Micro-Vascular Surgeon",
    specialty: "Micro-Surgical Procedures • Vascular Aesthetics",
    experience: "9+ Years",
    image: "https://www.dermosculpt.in/assets/images/doctor/Vigneshwar.jpg",
  },
  {
    name: "Dr. Geethanjali",
    role: "Medical Cosmetologist",
    specialty: "Hydrafacial Protocols • Peels • Skin Boosters",
    experience: "7+ Years",
    image: "https://www.dermosculpt.in/assets/images/doctor/drGeethanjali.jpeg",
  },
];

export default function Doctor() {
  return (
    <section
      id="doctor"
      className="relative w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* ===================== HERO FEATURE CARD ===================== */}
        <div className="relative w-full bg-[#212D5F] rounded-[28px] sm:rounded-[36px] md:rounded-[40px] overflow-hidden text-white shadow-[0_20px_50px_rgba(33,45,95,0.25)] p-6 sm:p-10 md:p-12 lg:p-14 mb-10 sm:mb-12 border border-[#FDD700]/30">
          
          {/* Noise Grain Texture Overlay */}
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.35] mix-blend-overlay z-0"
            xmlns="http://www.w3.org/2000/svg"
          >
            <filter id="doctorNoise">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#doctorNoise)" />
          </svg>

          {/* Radial Light Accents */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#FDD700]/20 via-transparent to-black/30 pointer-events-none z-0" />

          {/* Foreground Header Content */}
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-white text-[12px] sm:text-[12.5px] font-normal tracking-tight mb-4 backdrop-blur-sm">
              <ShieldCheck size={14} className="text-[#FDD700]" />
              <span>Multi-Specialist Medical Board</span>
            </div>

            <h2 className="font-heading text-white tracking-tight md:tracking-[-0.03em] text-[26px] sm:text-[32px] md:text-[38px] lg:text-[42px] font-normal leading-[1.18] mb-4">
              Expertise You Can Trust.
              <br />
              Specialists Behind <span className="text-[#FDD700]">Dermosculpt.</span>
            </h2>

            <p className="font-body text-white/85 text-[13.5px] sm:text-[14.5px] md:text-[15px] font-light leading-[1.65] max-w-2xl">
              Unlike single-practitioner setups, Dermosculpt operates as a full-spectrum clinical collective in Hyderabad. Our team includes senior dermatologists, craniofacial surgeons, and micro-vascular specialists to deliver comprehensive diagnostic accuracy and surgical precision.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 pt-6 border-t border-white/15 text-[12px] sm:text-[12.5px] text-white/80 font-light">
              <div className="flex items-center gap-1.5">
                <Award size={14} className="text-[#FDD700]" />
                <span>US-FDA Approved Protocols</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Stethoscope size={14} className="text-[#FDD700]" />
                <span>500+ Successful Hair Restorations</span>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== DOCTORS 5-COLUMN GRID ===================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6">
          {doctors.map((doc) => (
            <div
              key={doc.name}
              className="group bg-white rounded-[24px] overflow-hidden border border-[#212D5F]/8 shadow-[0_4px_20px_rgba(33,45,95,0.04)] hover:shadow-[0_12px_35px_rgba(33,45,95,0.12)] hover:border-[#FDD700]/70 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Doctor Photo */}
              <div className="relative w-full aspect-[4/4.5] bg-[#eef3f8] overflow-hidden">
                <Image
                  src={doc.image}
                  alt={`${doc.name} - ${doc.role}`}
                  fill
                  unoptimized
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#212D5F]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Experience Tag */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#212D5F]/85 backdrop-blur-md border border-[#FDD700]/50 text-white text-[10.5px] font-normal tracking-wide">
                  {doc.experience} Exp
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-heading text-[#212D5F] text-[16px] sm:text-[17px] font-normal leading-snug tracking-tight mb-1">
                    {doc.name}
                  </h3>
                  <p className="font-body text-[#212D5F] font-medium text-[11.5px] tracking-tight mb-1">
                    {doc.role}
                  </p>
                  <p className="font-body text-[#212D5F]/60 text-[11px] font-light leading-relaxed">
                    {doc.specialty}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
