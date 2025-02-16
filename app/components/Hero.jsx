import React from "react";
import Image from "next/image";
import HeroImage from "../assets/images/hero.webp";

const Hero = () => {
  return (
    <section className="relative bg-[var(--light-background-color)]">
      <div className="absolute -left-56 top-0 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--primary-color)]"></div>
      <div className="absolute bottom-0 top-0 hidden h-full w-full overflow-hidden lg:block">
        <div className="absolute -right-60 bottom-14 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--medium-background-color)]"></div>
      </div>
      <div className="container relative mx-auto px-4 sm:px-12 lg:pb-32 xl:px-32">
        <div className="relative flex flex-col items-center lg:flex-row">
          <div className="mt-12 w-full lg:mt-24 lg:w-[55%] lg:pr-14">
            <h1 className="mb-8 text-center text-4xl font-bold lg:text-left xl:text-5xl 2xl:text-6xl">
              <div className="[font-family:var(--font-family-heading)]">
                Transform Your Fitness Journey
              </div>
              <div className="text-[var(--primary-color)] [font-family:var(--font-family-heading)]">
                Unlock Your Potential
              </div>
              <div className="[font-family:var(--font-family-heading)]">
                Achieve Your Fitness Goals
              </div>
            </h1>
            <p className="mb-8 text-center text-[var(--gray-text-color)] lg:text-left">
              Experience expert guidance tailored just for you with personalized
              training plans that cater to your unique goals. Our holistic
              approach includes one-on-one coaching, group classes, and
              nutritional guidance.
            </p>
            <div className="mb-12 text-center lg:text-left">
              <a
                href="/contact"
                className="items-center rounded bg-[var(--primary-button-bg-color)] px-5 py-3 font-semibold text-[var(--primary-button-text-color)] hover:bg-[var(--primary-button-hover-bg-color)] hover:text-[var(--primary-button-hover-text-color)]"
              >
                <span>Book Your Consultation Today</span>
              </a>
            </div>
          </div>
          <div className="relative mt-12 hidden w-full overflow-visible lg:block lg:w-[45%] lg:p-6">
            <div className="absolute bottom-0 left-0 h-0 w-0 border-[100px] border-transparent border-b-[var(--primary-color)] border-l-[var(--primary-color)]"></div>

            <div className="absolute -right-9 top-16 h-[145px] w-[190px] bg-[radial-gradient(#cacccc_3px,transparent_3px)] [background-size:16px_16px]"></div>
            <Image
              src={HeroImage}
              alt="Hero"
              className="relative mt-8 aspect-square w-full rounded-2xl object-cover lg:mt-0"
              data-landingsite-gallery-type="image"
              data-seo-image=""
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
