import React from "react";

const Footer = () => {
  return (
    <footer
      className="relative overflow-hidden bg-[var(--light-background-color)] py-16 code-section"
      id="s1kk4g"
    >
      <div className="container relative mx-auto px-4 pb-0 sm:px-12 xl:px-32">
        <div className="absolute -left-80 -top-14 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--primary-color)]"></div>
        <div className="absolute -right-80 -bottom-40 h-[400px] w-[400px] rounded-full border-[60px] border-[var(--primary-color)]"></div>
        <div className="absolute bottom-0 left-0 right-0 top-0 h-full w-full overflow-hidden"></div>
        <div className="relative z-10 grid grid-cols-1 gap-x-2 sm:grid-cols-2 md:grid-cols-4">
          <div className="mb-8 flex flex-col space-y-4">
            <a
              href="/"
              className="mb-8 text-xl font-bold text-[var(--primary-color)] [font-family:var(--font-family-heading)] lg:text-3xl text-[var(--primary-color)]"
            >
              <span>PT</span>
            </a>
            <div className="text-gray-700 2xl:pr-[30%]">
              Your Journey to Fitness Starts Here
            </div>
          </div>
          <div className="mb-8 flex flex-col space-y-4 text-[var(--primary-color)]">
            <div className="mb-8 text-2xl font-semibold text-[var(--primary-color)]">
              Menu
            </div>
            <a
              href="/"
              className="text-[var(--primary-color)] hover:text-[var(--primary-color)] hover:opacity-80"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-[var(--primary-color)] hover:text-[var(--primary-color)] hover:opacity-80"
            >
              About
            </a>
            <a
              href="/services"
              className="text-[var(--primary-color)] hover:text-[var(--primary-color)] hover:opacity-80"
            >
              Services
            </a>
            <a
              href="/testimonials"
              className="text-[var(--primary-color)] hover:text-[var(--primary-color)] hover:opacity-80"
            >
              Testimonials
            </a>
            <a
              href="/contact"
              className="text-[var(--primary-color)] hover:text-[var(--primary-color)] hover:opacity-80"
            >
              Contact
            </a>
            <a
              href="/blog"
              className="text-[var(--primary-color)] hover:text-[var(--primary-color)] hover:opacity-80"
            >
              Blog
            </a>
          </div>
          <div className="mb-8 flex flex-col space-y-4">
            <div className="mb-8 text-2xl font-semibold text-[var(--primary-color)]">
              Our Services
            </div>
            <div className="flex flex-col space-y-4 text-[var(--primary-color)]">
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
            <div className="flex flex-row">
              <div className="flex h-10 w-10 items-center justify-center rounded-full p-2">
                <i
                  className="primary-color-text fa-solid fa-phone text-xl text-[var(--primary-color)]"
                  aria-hidden="true"
                ></i>
              </div>
              <div className="flex items-center">(720) 588-8452</div>
            </div>
            <div className="flex flex-row">
              <div className="flex h-10 w-10 items-center justify-center rounded-full p-2">
                <i
                  className="primary-color-text fa-solid fa-envelope text-xl text-[var(--primary-color)]"
                  aria-hidden="true"
                ></i>
              </div>
              <div className="flex items-center">info@pt.com</div>
            </div>
            <div className="flex flex-row">
              <div className="flex h-10 w-10 items-center justify-center rounded-full p-2">
                <i
                  className="primary-color-text fa-solid fa-location-dot text-xl text-[var(--primary-color)]"
                  aria-hidden="true"
                ></i>
              </div>
              <div className="flex items-center">Your City, State</div>
            </div>
          </div>
        </div>
        <p className="relative z-10 mt-24 text-center text-lg text-[var(--gray-text-color)]">
          © PT 2024
        </p>
      </div>
    </footer>
  );
};

export default Footer;
