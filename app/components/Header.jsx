"use client";

import React, { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const SECTION_IDS = ["hero", "about", "services", "testimonials", "contact"];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(scrollHeight > 0 ? window.scrollY / scrollHeight : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-50 h-[72px] backdrop-blur-md border-b border-[#e4ddd6]"
      style={{ backgroundColor: "rgba(247, 245, 243, 0.92)" }}
    >
      <nav className="container mx-auto flex h-[72px] items-center gap-6 px-4 sm:px-12 xl:px-32">
        <a
          href="#hero"
          className="mr-auto text-xl text-[var(--primary-color)] [font-family:var(--font-family-heading)] lg:text-2xl font-bold"
        >
          Rivera Fitness
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="text-[var(--dark-text-color)] lg:hidden"
          aria-controls="navigation-menu"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-2xl`} aria-hidden="true"></i>
        </button>

        <div
          id="navigation-menu"
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-0 top-full w-screen flex-col bg-[#f7f5f3] pb-4 shadow-lg lg:static lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:bg-transparent lg:pb-0 lg:shadow-none`}
        >
          <ul className="flex flex-col lg:flex-row lg:flex-1 lg:items-center lg:justify-center lg:gap-[30px] lg:px-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href} className="border-t border-[var(--light-border-color)] p-3 lg:border-t-0 lg:p-0">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b-2 pb-1.5 text-[15px] font-medium transition-colors duration-200"
                    style={{
                      color: isActive ? "var(--primary-color)" : "#1a1a1a",
                      borderColor: isActive ? "var(--primary-color)" : "transparent",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col items-center gap-4 px-3 lg:mt-0 lg:flex-row lg:px-0">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-[var(--button-rounded-radius)] bg-[var(--primary-button-bg-color)] px-[var(--button-padding-x)] py-[var(--button-padding-y)] text-center text-sm font-semibold text-[var(--primary-button-text-color)] transition-colors hover:bg-[var(--primary-button-hover-bg-color)] lg:w-auto"
            >
              Book a Session
            </a>
          </div>
        </div>
      </nav>

      <div className="h-[3px] bg-[#e8dfd8]">
        <div
          className="h-[3px] origin-left bg-[var(--accent-color)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
};

export default Header;
