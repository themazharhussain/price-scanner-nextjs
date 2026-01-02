"use client";
import React, { useCallback, useRef } from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { CONTENT } from "@/components/layout";

const testimonials = [
  {
    image: "/images/testimonials/1.webp",
    details:
      "The price scanner app saved me a lot of money! I was looking to buy a gaming laptop, and thanks to the price alerts, I got it at a 15% discount. Highly recommended for tech enthusiasts!",
    name: "Ali Raza",
    position: "Freelance Developer",
  },
  {
    image: "/images/testimonials/2.webp",
    details:
      "As someone who shops for electronics regularly, this app is a game-changer! I no longer have to check multiple websites daily. The price drop notifications make everything effortless.",
    name: "Sarah Khan",
    position: "Tech Blogger",
  },
  {
    image: "/images/testimonials/3.webp",
    details:
      "I run an online store and need to stay updated with competitor prices. This app helps me track price changes across different platforms, making my business more competitive.",
    name: "Owais Ahmed",
    position: "E-commerce Store Owner",
  },
];


const Testimonial = () => {
  const sliderRef = useRef(null);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  return (
    <section id="testimonials" aria-label="Testimonials">
      <div className={CONTENT}>
        <div className="bg-white rounded-2xl shadow-sm px-4 py-6 md:px-10 md:py-10">
        <Swiper
          slidesPerView={1}
          ref={sliderRef}
          spaceBetween={10}
          loop={true}
          speed={1500} 
          effect="slide"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <SingleTestimonial
                image={testimonial.image}
                details={testimonial.details}
                name={testimonial.name}
                position={testimonial.position}
                handlePrev={handlePrev}
                handleNext={handleNext}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
      </div>
    </section>
  );
};

const SingleTestimonial = ({ image, details, name, position, handlePrev, handleNext }) => {
  return (
    <div className="relative flex justify-center ">
      <div className="relative w-full">
        <div className="w-full flex flex-col items-center  md:flex md:flex-row-reverse bg-white ">
          <div className="relative mb-6 w-full max-w-[300px] md:mb-0 md:mr-6 md:max-w-[420px]">
            <Image
              src={image}
              alt={`Photo of ${name}`}
              width={920}
              height={920}
              sizes="(max-width: 768px) 300px, 420px"
              className="rounded-xl w-full h-auto"
            />
          </div>
          <div className="w-full p-4 md:p-6">
            <div>
              <h2 className="text-xl md:text-3xl font-bold text-gray-800 mb-4">
                What They <span className="text-purple-PRIMARY">Say?</span>
              </h2>
              <p className="mb-6 text-base italic leading-relaxed text-gray-800">
                {details}
              </p>
              <p className="text-base text-purple-PRIMARY font-semibold mb-1">{name}</p>
              <p className="text-sm text-gray-500">{position}</p>
            </div>
            <div className="flex gap-5 my-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 flex items-center justify-center bg-gray-200 text-gray-700 rounded-full hover:bg-purple-PRIMARY hover:text-white transition-colors duration-300"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 flex items-center justify-center bg-gray-200 text-gray-700 rounded-full hover:bg-purple-PRIMARY hover:text-white transition-colors duration-300"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
