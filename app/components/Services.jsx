import React from "react";
import Image from "next/image";
import Service1 from "../assets/images/service-1.webp";
import Service2 from "../assets/images/service-2.webp";
import Service3 from "../assets/images/service-3.webp";

const Services = () => {
  return (
    <section className="relative w-full">
      <div className="absolute inset-0 bg-cover bg-center opacity-20 service-bg"></div>
      <div className="relative z-10 mx-auto px-4 pb-32 lg:container sm:px-12 xl:px-32 bg-white bg-opacity-90">
        <div className="relative">
          <div className="pt-24">
            <div className="mb-4 text-center text-sm text-[var(--primary-color)] lg:text-left">
              Our Services
            </div>
            <h1 className="mb-8 text-center text-3xl font-bold [font-family:var(--font-family-heading)] lg:text-left lg:text-4xl xl:text-5xl">
              Unleash Your Fitness Potential
            </h1>
            <p className="mb-8 text-center text-lg font-thin text-[var(--gray-text-color)] lg:text-left">
              Achieve your unique health goals with customized training programs
              that fit your lifestyle.
            </p>
          </div>
        </div>
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col rounded-3xl shadow-lg">
            <div className="relative aspect-square h-[400px] overflow-hidden rounded-t-3xl">
              <Image
                className="h-full w-full object-cover"
                src={Service1}
                alt="Personal Training"
                data-landingsite-gallery-type="image"
              />
            </div>
            <div className="rounded-b-3xl bg-[#ffffff] p-6">
              <div className="text-2xl font-bold">One-on-One Training</div>
              <div className="text-lg font-thin text-[var(--gray-text-color)]">
                Receive expert guidance tailored to your fitness journey.
              </div>
            </div>
          </div>
          <div className="flex flex-col rounded-3xl shadow-lg">
            <div className="relative aspect-square h-[400px] overflow-hidden rounded-t-3xl">
              <Image
                className="h-full w-full object-cover"
                src={Service2}
                alt="Group Workouts"
                data-landingsite-gallery-type="image"
              />
            </div>
            <div className="rounded-b-3xl bg-[#ffffff] p-6">
              <div className="text-2xl font-bold">Group Workout Sessions</div>
              <div className="text-lg font-thin text-[var(--gray-text-color)]">
                Join a community and stay motivated while achieving your goals.
              </div>
            </div>
          </div>
          <div className="flex flex-col rounded-3xl shadow-lg">
            <div className="relative aspect-square h-[400px] overflow-hidden rounded-t-3xl">
              <Image
                className="h-full w-full object-cover"
                src={Service3}
                alt="Nutritional Coaching"
                data-landingsite-gallery-type="image"
              />
            </div>
            <div className="rounded-b-3xl bg-[#ffffff] p-6">
              <div className="text-2xl font-bold">Nutritional Coaching</div>
              <div className="text-lg font-thin text-[var(--gray-text-color)]">
                Complement your training with balanced nutrition plans.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
