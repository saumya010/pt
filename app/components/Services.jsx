import React from "react";
import Image from "next/image";
import Service1 from "../assets/images/service-1.webp";
import Service2 from "../assets/images/service-2.webp";
import Service3 from "../assets/images/service-3.webp";

const SERVICES = [
  {
    image: Service1,
    alt: "Personal Training",
    title: "One-on-One Training",
    body: "Receive expert guidance tailored to your fitness journey.",
  },
  {
    image: Service2,
    alt: "Group Workouts",
    title: "Group Workout Sessions",
    body: "Join a community and stay motivated while achieving your goals.",
  },
  {
    image: Service3,
    alt: "Nutritional Coaching",
    title: "Nutritional Coaching",
    body: "Complement your training with balanced nutrition plans.",
  },
];

const Services = () => {
  return (
    <section className="relative scroll-mt-20 px-4 pb-[88px] pt-28 sm:px-12 xl:px-32" id="services">
      <div className="service-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"></div>

      <div className="relative z-10 mx-auto max-w-[1240px] rounded-[20px] bg-white/[0.92] px-[26px] py-14 sm:px-11">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-9">
          <div className="max-w-[58ch]">
            <div className="mb-3 text-sm font-medium text-[var(--primary-color)]">Our Services</div>
            <h2
              className="mb-4 font-bold [font-family:var(--font-family-heading)]"
              style={{ fontSize: "clamp(30px, 3.2vw, 46px)", lineHeight: 1.13 }}
            >
              Unleash Your Fitness Potential
            </h2>
            <p className="text-[17px] font-light leading-relaxed text-[var(--gray-text-color)]">
              Achieve your unique health goals with customized training programs that fit your lifestyle.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-block shrink-0 rounded-[var(--button-rounded-radius)] bg-[var(--primary-button-bg-color)] px-[var(--button-padding-x)] py-[var(--button-padding-y)] text-sm font-semibold text-[var(--primary-button-text-color)] transition-colors hover:bg-[var(--primary-button-hover-bg-color)]"
          >
            Book a Session
          </a>
        </div>

        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-[250ms] hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-26px_rgba(0,0,0,0.5)]"
            >
              <div className="relative h-[300px] overflow-hidden">
                <Image
                  className="h-full w-full object-cover"
                  src={service.image}
                  alt={service.alt}
                  data-landingsite-gallery-type="image"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-6">
                <h3 className="text-[22px] font-bold [font-family:var(--font-family-heading)]">{service.title}</h3>
                <p className="text-base font-light leading-relaxed text-[var(--gray-text-color)]">{service.body}</p>
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[var(--primary-color)] hover:text-[var(--accent2-color)]"
                >
                  Book this
                  <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
