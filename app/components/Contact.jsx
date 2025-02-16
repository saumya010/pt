import React from "react";
import Image from "next/image";
import ContactImage from "../assets/images/contact.webp";

const Contact = () => {
  return (
    <section
      className="code-section bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent2-color)] py-20"
      id="contact"
    >
      <div className="container mx-auto px-4 sm:px-12 xl:px-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:scale-105">
            <Image
              src={ContactImage}
              alt="Contact Background"
              className="w-full h-64 object-cover"
              data-landingsite-gallery-type="image"
            />
            <div className="p-8 space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold [font-family:var(--font-family-heading)] text-[var(--primary-color)] mb-4">
                  Your Fitness Transformation Starts Here
                </h2>
                <p className="text-[var(--gray-text-color)] mb-6">
                  Let's discuss your fitness goals and create a personalized
                  plan.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <i
                    className="fa-duotone fa-location-dot text-4xl text-[var(--primary-color)] mb-2"
                    aria-hidden="true"
                  ></i>
                  <p className="font-semibold">Boulder, Colorado</p>
                </div>
                <div>
                  <i
                    className="fa-duotone fa-envelope text-4xl text-[var(--primary-color)] mb-2"
                    aria-hidden="true"
                  ></i>
                  <p className="font-semibold">info@pt.com</p>
                </div>
                <div>
                  <i
                    className="fa-duotone fa-phone text-4xl text-[var(--primary-color)] mb-2"
                    aria-hidden="true"
                  ></i>
                  <p className="font-semibold">(720) 588-8452</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <form data-landingsite-contact-form="" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                    First Name
                  </label>
                  <input
                    name="first-name"
                    type="text"
                    className="w-full border-b-2 border-[var(--primary-color)] p-2 focus:outline-none focus:border-[var(--accent2-color)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                    Last Name
                  </label>
                  <input
                    name="last-name"
                    type="text"
                    className="w-full border-b-2 border-[var(--primary-color)] p-2 focus:outline-none focus:border-[var(--accent2-color)]"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full border-b-2 border-[var(--primary-color)] p-2 focus:outline-none focus:border-[var(--accent2-color)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="phone"
                    name="phone"
                    className="w-full border-b-2 border-[var(--primary-color)] p-2 focus:outline-none focus:border-[var(--accent2-color)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--dark-text-color)] mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  className="w-full border-b-2 border-[var(--primary-color)] p-2 focus:outline-none focus:border-[var(--accent2-color)]"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-[var(--primary-color)] text-white px-10 py-3 rounded-full font-semibold uppercase tracking-wider hover:bg-[var(--accent2-color)] transition-all duration-300 transform hover:scale-105"
                >
                  Kickstart Your Fitness Journey
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
