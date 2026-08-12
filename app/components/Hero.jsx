import React from "react";
import Image from "next/image";
import HeroImage from "../assets/images/hero.webp";

const SERVICE_STRIP = [
  { icon: "fa-dumbbell", label: "One-on-one coaching" },
  { icon: "fa-users", label: "Group classes" },
  { icon: "fa-apple-alt", label: "Nutritional guidance" },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[var(--light-background-color)] px-4 py-[72px] sm:px-12 lg:pb-24 xl:px-32"
    >
      <div className="pointer-events-none absolute -left-[330px] top-[-150px] h-[400px] w-[400px] rounded-full border-[60px] border-[var(--primary-color)]"></div>
      <div className="pointer-events-none absolute -right-[330px] bottom-14 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--medium-background-color)]"></div>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div className="min-w-0 animate-[riseIn_.6s_ease_both]">
          <div className="mb-6 inline-flex items-center gap-[9px] rounded-md border border-[#e4ddd6] bg-white px-3.5 py-[7px] text-[13px] font-medium text-[var(--gray-text-color)]">
            <i className="fa-solid fa-location-dot text-[var(--primary-color)]" aria-hidden="true"></i>
            Boulder, Colorado
          </div>

          <h1
            className="mb-8 font-bold text-balance"
            style={{ fontSize: "clamp(38px, 4.4vw, 60px)", lineHeight: 1.08 }}
          >
            <span className="block [font-family:var(--font-family-heading)]">Transform Your Fitness Journey</span>
            <span className="block text-[var(--primary-color)] [font-family:var(--font-family-heading)]">
              Unlock Your Potential
            </span>
            <span className="block [font-family:var(--font-family-heading)]">Achieve Your Fitness Goals</span>
          </h1>

          <p className="mb-8 max-w-[48ch] text-[17px] leading-relaxed text-[var(--gray-text-color)] text-pretty">
            Experience expert guidance tailored just for you with personalized training plans that cater to your
            unique goals. Our holistic approach includes one-on-one coaching, group classes, and nutritional
            guidance.
          </p>

          <div className="mb-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-block rounded-[var(--button-rounded-radius)] bg-[var(--primary-button-bg-color)] px-8 py-4 font-semibold text-[var(--primary-button-text-color)] transition-colors hover:bg-[var(--primary-button-hover-bg-color)]"
            >
              Book Your Consultation Today
            </a>
            <a
              href="#services"
              className="inline-block rounded-[var(--button-rounded-radius)] border border-[#d4d4d4] bg-white px-8 py-4 font-semibold text-[var(--dark-text-color)] transition-colors hover:border-[#1a1a1a]"
            >
              Our Services
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-[26px] border-t border-[#e4ddd6] pt-6 text-sm text-[var(--gray-text-color)]">
            {SERVICE_STRIP.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <i className={`fa-solid ${item.icon} text-[var(--primary-color)]`} aria-hidden="true"></i>
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* visible at every width — the grid wraps it below the copy on narrow screens */}
        <div className="relative min-w-0 p-6 animate-[riseIn_.7s_ease_.1s_both]">
          <div className="absolute bottom-0 left-0 h-0 w-0 border-[100px] border-transparent border-b-[var(--primary-color)] border-l-[var(--primary-color)]"></div>
          <div className="absolute -right-3 top-10 h-[145px] w-[190px] bg-[radial-gradient(#cacccc_3px,transparent_3px)] [background-size:16px_16px]"></div>
          <Image
            src={HeroImage}
            alt="Personal trainer coaching a client"
            className="relative aspect-square w-full rounded-2xl object-cover"
            data-landingsite-gallery-type="image"
            data-seo-image=""
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
