import React from "react";
import Image from "next/image";
import AboutImage from "../assets/images/about.webp";

const About = () => {
  return (
    <section className="bg-[#ffffff] py-20 code-section" id="suwnl2">
      <div className="container mx-auto px-4 sm:px-12 xl:px-32">
        <h2 className="mb-8 text-center text-3xl font-bold [font-family:var(--font-family-heading)] xl:text-4xl 2xl:text-5xl">
          Elevate Your Fitness Journey with Personalized Training
        </h2>
        <h3 className="mx-auto mb-12 w-3/4 text-center font-thin text-[var(--gray-text-color)]">
          Experience tailored workouts and dedicated support for just{" "}
          <span className="primary-color-text text-[var(--primary-color)]">
            $150/month
          </span>
          .
        </h3>
        <div className="flex flex-row">
          <div className="hidden w-[30%] xl:block">
            <Image
              src={AboutImage}
              alt="Hero"
              className="relative mt-8 h-full rounded-2xl object-cover lg:mt-0"
              data-landingsite-gallery-type="image"
            />
          </div>
          <div className="grid w-full grid-cols-2 gap-y-12 md:grid-cols-3 xl:w-[70%]">
            <div className="flex-1 px-8 text-center md:max-w-xs">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-100 text-4xl text-[var(--primary-color)]">
                <i className="fa-solid fa-dumbbell" aria-hidden="true"></i>
              </div>
              <h4 className="mb-4 text-2xl font-semibold">
                Individualized Coaching
              </h4>
              <p className="text-[var(--gray-text-color)]">
                Unlock your full potential with customized training sessions
                tailored to your specific fitness goals.
              </p>
            </div>
            <div className="flex-1 px-8 text-center md:max-w-xs">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-100 text-4xl text-[var(--primary-color)]">
                <i className="fa-solid fa-users" aria-hidden="true"></i>
              </div>
              <h4 className="mb-4 text-2xl font-semibold">
                Dynamic Group Classes
              </h4>
              <p className="text-[var(--gray-text-color)]">
                Join a community-focused environment that motivates you and
                keeps you accountable.
              </p>
            </div>
            <div className="flex-1 px-8 text-center md:max-w-xs">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-rose-100 text-4xl text-rose-500">
                <i className="fa-solid fa-apple-alt" aria-hidden="true"></i>
              </div>
              <h4 className="mb-2 text-2xl font-semibold">
                Expert Nutritional Advice
              </h4>
              <p className="text-[var(--gray-text-color)]">
                Complement your training with personalized dietary guidance that
                enhances your results.
              </p>
            </div>
            <div className="flex-1 px-8 text-center md:max-w-xs">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-4xl text-teal-500">
                <i className="fa-solid fa-calendar-alt" aria-hidden="true"></i>
              </div>
              <h4 className="mb-2 text-2xl font-semibold">
                Flexible Scheduling
              </h4>
              <p className="break-words text-[var(--gray-text-color)]">
                Easily book sessions that fit your lifestyle, ensuring your path
                to fitness remains stress-free.
              </p>
            </div>
            <div className="flex-1 px-8 text-center md:max-w-xs">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 text-4xl text-stone-500">
                <i className="fa-solid fa-star" aria-hidden="true"></i>
              </div>
              <h4 className="mb-2 text-2xl font-semibold">
                Client Transformations
              </h4>
              <p className="text-[var(--gray-text-color)]">
                Be inspired by success stories and transformations from clients
                just like you.
              </p>
            </div>
            <div className="flex-1 px-8 text-center md:max-w-xs">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-4xl text-violet-500">
                <i className="fa-solid fa-comments" aria-hidden="true"></i>
              </div>
              <h4 className="mb-2 text-2xl font-semibold">
                Book Your Consultation
              </h4>
              <p className="text-[var(--gray-text-color)]">
                Take the first step towards your fitness goals by connecting
                with us to learn more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
