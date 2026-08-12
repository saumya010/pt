"use client";

import React, { useEffect, useState } from "react";

// Toggle to false to disable the sticky bar entirely.
const ENABLED = true;

const BookingBar = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!ENABLED) return;

    const handleScroll = () => setVisible(window.scrollY > 900);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleSubmitted = () => setDismissed(true);
    window.addEventListener("riverafitness:contact-submitted", handleSubmitted);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("riverafitness:contact-submitted", handleSubmitted);
    };
  }, []);

  if (!ENABLED || !visible || dismissed) return null;

  return (
    /* z-[60]: plain z-60 is not a default Tailwind class and compiled to nothing */
    <div className="fixed inset-x-0 bottom-0 z-[60] flex flex-wrap items-center justify-center gap-5 bg-[#121212]/95 px-8 py-3.5 backdrop-blur">
      <span className="text-[15px] text-[#fafafa]">Your Journey to Fitness Starts Here</span>
      <a
        href="#contact"
        className="rounded-[var(--button-rounded-radius)] bg-[var(--primary-button-bg-color)] px-[var(--button-padding-x)] py-[var(--button-padding-y)] text-sm font-semibold text-[var(--primary-button-text-color)] transition-colors hover:bg-[var(--primary-button-hover-bg-color)]"
      >
        Book a Session
      </a>
    </div>
  );
};

export default BookingBar;
