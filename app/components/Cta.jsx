import React from "react";
import Image from "next/image";
import CTAImage from "../assets/images/cta.webp";

const Cta = () => {
  return (
    /* sits directly after Services — no top padding, 88px below */
    <section className="px-4 pb-[88px] sm:px-12 xl:px-32">
      <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[20px] bg-[var(--primary-color)] [grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))]">
        <div className="relative min-w-0 overflow-hidden px-12 py-[72px] text-[var(--light-text-color)] lg:px-14">
          <div className="pointer-events-none absolute -left-16 -top-16 h-[300px] w-[300px] rounded-full border-[50px] border-[var(--medium-background-color)] opacity-45"></div>
          <div className="relative z-10">
            <div className="mb-4 text-sm opacity-90">Transform your fitness experience with tailored training</div>
            <div
              className="mb-4 max-w-[18ch] font-bold [font-family:var(--font-family-heading)]"
              style={{ fontSize: "clamp(28px, 3vw, 44px)", lineHeight: 1.12 }}
            >
              Achieve your personal goals through customized workout plans
            </div>
            <div className="mb-8 max-w-[46ch] text-base leading-relaxed opacity-95">
              Explore our diverse range of services, including personalized training sessions and expert
              nutritional coaching
            </div>
            <a
              href="#contact"
              className="inline-block rounded-[var(--button-rounded-radius)] bg-[var(--secondary-button-bg-color)] px-8 py-[var(--button-padding-y)] text-sm font-semibold text-[var(--secondary-button-text-color)] transition-colors hover:bg-[var(--secondary-button-hover-bg-color)]"
            >
              Book Your Consultation
            </a>
          </div>
        </div>

        <div className="relative min-h-[440px] min-w-0 overflow-hidden">
          <Image
            src={CTAImage}
            alt="Personal trainer with a dumbbell"
            fill
            className="object-cover object-top"
            data-landingsite-gallery-type="person"
          />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-[300px] w-[300px] rounded-full border-[50px] border-[var(--medium-background-color)] opacity-45"></div>
          <div className="pointer-events-none absolute right-6 top-[120px] h-[145px] w-[190px] bg-[radial-gradient(#cccacc_3px,transparent_3px)] [background-size:16px_16px]"></div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
