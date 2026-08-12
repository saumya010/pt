import React from "react";
import Image from "next/image";
import User1 from "../assets/images/testimonial.jpg";

const Testimonial = () => {
  return (
    <section
      className="relative bg-gradient-to-br from-[var(--light-background-color)] to-white py-20 shadow-sm"
      id="testimonials"
    >
      <div className="container relative z-10 mx-auto px-4 pb-12 pt-16 sm:px-12 lg:pb-24 xl:px-32">
        <h2 className="mb-6 text-center text-3xl font-bold [font-family:var(--font-family-heading)] xl:text-4xl 2xl:text-5xl">
          What Our Clients Are Saying
        </h2>
        <h3 className="mx-auto mb-16 w-3/4 text-center font-light text-[var(--gray-text-color)]">
          Real results from real people—see how personalized training has
          transformed their lives.
        </h3>
        <div className="relative w-full">
          <div className="absolute h-full w-full -rotate-3 transform rounded-3xl bg-[var(--medium-background-color)]"></div>
          <div className="relative z-10 w-full rounded-3xl bg-[#ffffff] py-24 shadow-[0_0_25px_rgba(0,0,0,0.1)]">
            <div className="absolute -top-12 left-12">
              <i
                className="fa-solid fa-quote-left text-8xl text-[var(--medium-background-color)]"
                aria-hidden="true"
              ></i>
            </div>
            <div className="absolute -bottom-12 right-12">
              <i
                className="fa-solid fa-quote-right text-8xl text-[var(--medium-background-color)]"
                aria-hidden="true"
              ></i>
            </div>
            <div className="flex flex-wrap items-center gap-[44px] px-12">
              <div className="min-w-0 flex-[0_1_240px]">
                <div className="relative mx-auto aspect-square max-w-60">
                  <div className="absolute left-6 top-6 h-full w-full rounded-br-2xl border-2 border-[var(--dark-border-color)]"></div>
                  <div className="absolute bottom-6 right-6 h-full w-full rounded-tl-2xl border-2 border-[var(--dark-border-color)]"></div>
                  <Image
                    src={User1}
                    alt="Client testimonial portrait"
                    className="relative h-full w-full rounded-2xl object-cover"
                    data-landingsite-gallery-type="image"
                    data-testimonial-image=""
                  />
                </div>
              </div>
              <div className="min-w-0 flex-[1_1_320px]">
                <div className="flex flex-col justify-center">
                  <div className="mb-4 text-3xl font-bold [font-family:var(--font-family-heading)]">
                    Incredible Transformation
                  </div>
                  <div className="mb-4 text-base">
                    "Working with Rivera Fitness has been a game-changer! The
                    personalized workouts have not only helped me lose weight
                    but also built my confidence in the gym. I couldn't be
                    happier!"
                  </div>
                  <div className="mb-4 text-base font-bold">— Maria Chen</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
