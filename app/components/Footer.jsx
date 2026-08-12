import React from "react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[var(--light-background-color)] py-16">
      <div className="pointer-events-none absolute -left-[330px] -top-14 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--primary-color)]"></div>
      <div className="pointer-events-none absolute -right-[330px] -bottom-40 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--primary-color)]"></div>
      <div className="container relative mx-auto px-4 pb-0 sm:px-12 xl:px-32">
        <div className="relative z-10 grid gap-9 [grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr))]">
          <div className="mb-8 flex flex-col space-y-4">
            <a
              href="#"
              className="mb-8 text-xl font-bold text-[var(--primary-color)] [font-family:var(--font-family-heading)] lg:text-3xl"
            >
              Rivera Fitness
            </a>
            <div className="text-[var(--gray-text-color)] 2xl:pr-[30%]">
              Your Journey to Fitness Starts Here
            </div>
          </div>
          <div className="mb-8 flex flex-col space-y-4">
            <div className="mb-8 text-2xl font-semibold text-[var(--primary-color)]">
              Menu
            </div>
            <a href="#" className="text-[#1a1a1a] hover:text-[var(--primary-color)]">
              Home
            </a>
            <a href="#about" className="text-[#1a1a1a] hover:text-[var(--primary-color)]">
              About
            </a>
            <a href="#services" className="text-[#1a1a1a] hover:text-[var(--primary-color)]">
              Services
            </a>
            <a href="#testimonials" className="text-[#1a1a1a] hover:text-[var(--primary-color)]">
              Testimonials
            </a>
            <a href="#contact" className="text-[#1a1a1a] hover:text-[var(--primary-color)]">
              Contact
            </a>
          </div>
          <div className="mb-8 flex flex-col space-y-4">
            <div className="mb-8 text-2xl font-semibold text-[var(--primary-color)]">
              Our Services
            </div>
            <div className="flex flex-col space-y-4 text-[#1a1a1a]">
              <div>Personal Training Sessions</div>
              <div>Group Fitness Classes</div>
              <div>Nutrition Coaching</div>
              <div>Online Coaching</div>
              <div>Fitness Assessments</div>
              <div>Custom Workout Plans</div>
            </div>
          </div>
          <div className="mb-8 flex flex-col space-y-4 text-[var(--dark-text-color)]">
            <div className="mb-8 text-2xl font-semibold">Reach Out</div>
            <a href="tel:+17205888452" className="flex flex-row items-center gap-3 hover:text-[var(--primary-color)]">
              <i className="fa-solid fa-phone text-xl text-[var(--primary-color)]" aria-hidden="true"></i>
              (720) 588-8452
            </a>
            <a href="mailto:hello@riverafitness.com" className="flex flex-row items-center gap-3 hover:text-[var(--primary-color)]">
              <i className="fa-solid fa-envelope text-xl text-[var(--primary-color)]" aria-hidden="true"></i>
              hello@riverafitness.com
            </a>
            <div className="flex flex-row items-center gap-3">
              <i className="fa-solid fa-location-dot text-xl text-[var(--primary-color)]" aria-hidden="true"></i>
              Boulder, Colorado
            </div>
          </div>
        </div>
        <p className="relative z-10 mt-24 text-center text-lg text-[var(--gray-text-color)]">
          © {new Date().getFullYear()} Rivera Fitness. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
