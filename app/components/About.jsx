import React from "react";
import Image from "next/image";
import AboutImage from "../assets/images/about.webp";

const FEATURES = [
  {
    icon: "fa-dumbbell",
    title: "Individualized Coaching",
    body: "Unlock your full potential with customized training sessions tailored to your specific fitness goals.",
  },
  {
    icon: "fa-users",
    title: "Dynamic Group Classes",
    body: "Join a community-focused environment that motivates you and keeps you accountable.",
  },
  {
    icon: "fa-apple-alt",
    title: "Expert Nutritional Advice",
    body: "Complement your training with personalized dietary guidance that enhances your results.",
  },
  {
    icon: "fa-calendar-alt",
    title: "Flexible Scheduling",
    body: "Easily book sessions that fit your lifestyle, ensuring your path to fitness remains stress-free.",
    round: true,
  },
  {
    icon: "fa-star",
    title: "Client Transformations",
    body: "Be inspired by success stories and transformations from clients just like you.",
    round: true,
    link: { href: "#testimonials", label: "Read the stories" },
  },
  {
    icon: "fa-comments",
    title: "Book Your Consultation",
    body: "Take the first step towards your fitness goals by connecting with us to learn more.",
    round: true,
    tinted: true,
    link: { href: "#contact", label: "Start now" },
  },
];

const About = () => {
  return (
    <section className="bg-white py-[88px]" id="about">
      <div className="container mx-auto px-4 sm:px-12 xl:px-32">
        <h2
          className="mx-auto mb-4 max-w-[64ch] text-center font-bold text-balance [font-family:var(--font-family-heading)]"
          style={{ fontSize: "clamp(30px, 3.2vw, 46px)", lineHeight: 1.13 }}
        >
          Elevate Your Fitness Journey with Personalized Training
        </h2>
        <h3 className="mx-auto mb-14 max-w-[64ch] text-center text-[17px] font-light text-[var(--gray-text-color)]">
          Experience tailored workouts and dedicated support for just{" "}
          <span className="font-medium text-[var(--primary-color)]">$150/month</span>.
        </h3>

        <div className="flex flex-wrap items-start gap-10">
          {/* image column: shows from md up, wraps away only when it can't fit */}
          <div className="hidden basis-[280px] md:block md:max-w-[400px] md:flex-1">
            <div className="sticky top-[104px]">
              <Image
                src={AboutImage}
                alt="Personal trainer working with a client"
                className="h-[580px] w-full rounded-2xl object-cover"
                data-landingsite-gallery-type="image"
              />
            </div>
          </div>

          <div className="grid min-w-0 flex-[3_1_520px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className={`rounded-xl border bg-white p-[26px] transition-all duration-[250ms] hover:-translate-y-1 hover:border-[var(--primary-color)] hover:shadow-[0_18px_34px_-24px_rgba(0,0,0,0.5)] ${
                  feature.tinted ? "border-[#f0cccc]" : "border-[#e4ddd6]"
                }`}
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center text-2xl text-[var(--primary-color)] ${
                    feature.round ? "rounded-full" : "rounded-2xl"
                  } ${feature.tinted ? "bg-[#fef2f2]" : "bg-[var(--light-background-color)]"}`}
                >
                  <i className={`fa-solid ${feature.icon}`} aria-hidden="true"></i>
                </div>
                <h4 className="mb-2 text-xl font-semibold [font-family:var(--font-family-heading)]">
                  {feature.title}
                </h4>
                <p className="text-[15px] leading-relaxed text-[var(--gray-text-color)]">{feature.body}</p>
                {feature.link && (
                  <a
                    href={feature.link.href}
                    className="mt-3 inline-block text-sm font-semibold text-[var(--primary-color)] hover:text-[var(--accent2-color)]"
                  >
                    {feature.link.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
