import React from "react";

const Header = () => {
  return (
    <header
      className="relative z-50 bg-[var(--light-background-color)] code-section"
      id="srf0xrn"
    >
      <nav className="container mx-auto px-4 py-10 sm:px-12 xl:px-32">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold">
            <a
              href="/"
              className="primary-color-text text-xl text-[var(--primary-color)] [font-family:var(--font-family-heading)] lg:text-3xl"
            >
              <span>PT</span>
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-button"
              data-collapse-toggle="navigation-menu"
              type="button"
              className="text-gray-800"
              aria-controls="navigation-menu"
              aria-expanded="false"
              aria-label="Navigation Menu"
            >
              <i
                className="fa-regular fa-bars feather feather-menu"
                data-fontawesome-icon="fa-bars"
                data-landingsite-gallery-type="icon"
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <div
            id="navigation-menu"
            className="hidden absolute left-0 top-full w-screen bg-white pb-4 lg:static lg:flex flex-1 lg:items-center lg:justify-between lg:bg-transparent lg:pb-0"
          >
            <ul className="flex flex-col lg:px-6 lg:flex-row flex-1 lg:justify-center lg:items-center lg:space-y-0 lg:space-x-8">
              <li className="flex items-center p-2 border-t border-gray-200 lg:border-t-transparent lg:p-0">
                <a href="/about" className="text-gray-800">
                  About
                </a>
              </li>
              <li className="flex items-center p-2 border-t border-gray-200 lg:border-t-transparent lg:p-0">
                <a href="/services" className="text-gray-800">
                  Services
                </a>
              </li>
              <li className="flex items-center p-2 border-t border-gray-200 lg:border-t-transparent lg:p-0">
                <a href="/testimonials" className="text-gray-800">
                  Testimonials
                </a>
              </li>
              <li className="flex items-center p-2 border-t border-gray-200 lg:border-t-transparent lg:p-0">
                <a href="/blog" className="text-gray-800">
                  Blog
                </a>
              </li>
            </ul>
            <div className="flex flex-col mt-4 lg:flex-row items-center space-y-4 lg:mt-0 lg:space-y-0 lg:space-x-4 text-sm lg:text-base">
              <a
                href="/contact"
                className="primary-color-bg rounded bg-[var(--primary-button-bg-color)] px-[var(--button-padding-x)] py-[var(--button-padding-y)] text-[var(--primary-button-text-color)] hover:bg-[var(--primary-button-hover-bg-color)] hover:text-[var(--primary-button-hover-text-color)]"
              >
                Book a Session
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
