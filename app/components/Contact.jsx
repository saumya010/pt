"use client";

import React, { useState } from "react";
import Image from "next/image";
import ContactImage from "../assets/images/contact.webp";

const initialForm = { firstName: "", lastName: "", email: "", phone: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Tell us a bit about your goals.";
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // Static template — no backend wired up. Replace this with a real
      // submission (API route, email service, form provider) when deploying.
      setSubmitted(true);
      setForm(initialForm);
      window.dispatchEvent(new Event("riverafitness:contact-submitted"));
    }
  };

  const fieldClass = (field) =>
    `w-full border-b-2 bg-transparent p-2 focus:outline-none ${
      errors[field] ? "border-red-500" : "border-[var(--primary-color)] focus:border-[var(--accent2-color)]"
    }`;

  return (
    <section
      className="bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent2-color)] py-20"
      id="contact"
    >
      <div className="container mx-auto px-4 sm:px-12 xl:px-32">
        <div className="mx-auto grid max-w-[1240px] items-start gap-10 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
          <div className="rounded-[20px] bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] overflow-hidden">
            <Image
              src={ContactImage}
              alt="Contact"
              className="w-full h-64 object-cover"
              data-landingsite-gallery-type="image"
            />
            <div className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold [font-family:var(--font-family-heading)] text-[var(--primary-color)] mb-4">
                  Your Fitness Transformation Starts Here
                </h2>
                <p className="text-[var(--gray-text-color)]">
                  Let's discuss your fitness goals and create a personalized plan.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-medium">
                  <i className="fa-solid fa-location-dot text-base text-[var(--primary-color)]" aria-hidden="true"></i>
                  Boulder, Colorado
                </div>
                <a
                  href="mailto:hello@riverafitness.com"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--primary-color)]"
                >
                  <i className="fa-solid fa-envelope text-base text-[var(--primary-color)]" aria-hidden="true"></i>
                  hello@riverafitness.com
                </a>
                <a
                  href="tel:+17205888452"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--primary-color)]"
                >
                  <i className="fa-solid fa-phone text-base text-[var(--primary-color)]" aria-hidden="true"></i>
                  (720) 588-8452
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[20px] bg-white p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)]">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <i className="fa-solid fa-circle-check text-5xl text-[var(--primary-color)] mb-4" aria-hidden="true"></i>
                <h3 className="text-2xl font-bold mb-2">Message sent!</h3>
                <p className="text-[var(--gray-text-color)] mb-6">
                  Thanks for reaching out — we'll get back to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-[var(--primary-color)] font-semibold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={form.firstName}
                      onChange={handleChange}
                      className={fieldClass("firstName")}
                    />
                    <p className="mt-1 min-h-[16px] text-xs text-red-600">{errors.firstName}</p>
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={form.lastName}
                      onChange={handleChange}
                      className={fieldClass("lastName")}
                    />
                    <p className="mt-1 min-h-[16px] text-xs text-red-600">{errors.lastName}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={fieldClass("email")}
                    />
                    <p className="mt-1 min-h-[16px] text-xs text-red-600">{errors.email}</p>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                      Phone Number <span className="text-[var(--gray-text-color)] font-normal">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={fieldClass("phone")}
                    />
                    <p className="mt-1 min-h-[16px] text-xs text-red-600"></p>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    className={fieldClass("message")}
                  ></textarea>
                  <p className="mt-1 min-h-[16px] text-xs text-red-600">{errors.message}</p>
                </div>

                <div className="text-center pt-1">
                  <button
                    type="submit"
                    className="bg-[var(--primary-color)] text-white px-10 py-3 rounded-full font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--accent2-color)]"
                  >
                    Kickstart Your Fitness Journey
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
