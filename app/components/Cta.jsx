import React from "react";
import Image from "next/image";
import CTAImage from "../assets/images/cta.webp";

const Cta = () => {
  return (
    <section className="code-section" id="s6hfuys">
      <div className="container mx-auto px-4 pb-20 sm:px-12 lg:pt-32 xl:px-32">
        <div>
          <div className="relative flex flex-1 items-center justify-center rounded-3xl bg-[var(--primary-color)] md:h-[535px]">
            <div className="flex h-full w-full flex-row">
              <div className="relative flex w-full flex-col overflow-hidden rounded-3xl py-24 pl-12 pr-12 text-[var(--light-text-color)] md:w-1/2 lg:pl-36">
                <div className="absolute -left-16 -top-16 h-[300px] w-[300px] rounded-full border-[50px] border-[var(--medium-background-color)]"></div>
                <div className="relative z-10 text-center md:text-left">
                  <div className="mb-4 text-sm">
                    Transform your fitness experience with tailored training
                  </div>
                  <div className="mb-4 text-3xl font-bold [font-family:var(--font-family-heading)] lg:text-4xl xl:text-5xl">
                    Achieve your personal goals through customized workout plans
                  </div>
                  <div className="mb-12 text-base">
                    Explore our diverse range of services, including
                    personalized training sessions and expert nutritional
                    coaching
                  </div>
                  <a
                    href="/contact"
                    className="primary-color-text items-center rounded bg-[var(--secondary-button-bg-color)] px-8 py-[var(--button-padding-y)] text-sm font-semibold text-[var(--secondary-button-text-color)] hover:bg-[var(--secondary-button-hover-bg-color)] hover:text-[var(--secondary-button-hover-text-color)]"
                  >
                    <span>Book Your Consultation</span>
                  </a>
                </div>
              </div>
              <div className="relative hidden md:block md:w-1/2">
                <div className="absolute bottom-0 h-full xl:left-12">
                  <div className="absolute right-0 top-48 h-[145px] w-[150px] bg-[radial-gradient(#cccacc,transparent_3px)] [background-size:16px_16px] 2xl:-right-9 2xl:w-[190px]"></div>
                  <Image
                    className="relative z-20 h-full object-cover"
                    src={CTAImage}
                    alt="White Female Personal Trainer with Dumbbell"
                    data-landingsite-gallery-type="person"
                  />
                </div>
                <div className="absolute h-full w-full overflow-hidden rounded-3xl">
                  <div className="absolute -bottom-16 -right-16 h-[300px] w-[300px] rounded-full border-[50px] border-[var(--medium-background-color)]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
