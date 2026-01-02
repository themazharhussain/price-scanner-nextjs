import React from "react";
import Image from "next/image";
import { FaChartLine, FaTag, FaDollarSign, FaBell } from "react-icons/fa";
import Button from "./CustomButton/Button";
import { CONTENT } from "@/components/layout";

const FloatingCard = ({ icon, heading, description, className = "" }) => (
  <div
    className={`absolute ${className} flex items-center gap-2 bg-white/85 backdrop-blur-sm p-2 md:p-3 rounded-lg shadow-md z-10 w-[136px] md:w-48`}
  >
    <div className="flex-shrink-0 text-white p-1 md:p-1.5 rounded bg-purple-PRIMARY text-base md:text-xl" aria-hidden="true">
      {icon}
    </div>
    <div className="flex flex-col min-w-0">
      <p className="text-xs md:text-sm font-semibold text-gray-800">{heading}</p>
      <p className="text-xs md:text-sm text-gray-600">{description}</p>
    </div>
  </div>
);

// On phones only two cards fit without covering faces; they sit along the bottom of the photo.
const floatingCards = [
  { heading: "Analytics", description: "Price dropping", icon: <FaChartLine />, className: "bottom-3 right-0 md:bottom-auto md:top-[10%] md:right-[6%]" },
  { heading: "40% Off", description: "On your fav items", icon: <FaTag />, className: "hidden md:flex md:top-[38%] md:left-[2%]" },
  { heading: "Notification", description: "Price drop alert", icon: <FaBell />, className: "hidden md:flex md:bottom-[30%] md:right-[2%]" },
  { heading: "Price drop!", description: "Today, 12:00 PM", icon: <FaDollarSign />, className: "bottom-3 left-0 md:bottom-[8%] md:left-[6%]" },
];

const HeroSection = () => {
  return (
    <section className="bg-gray-50">
      <div className={`${CONTENT} flex flex-col-reverse md:flex-row items-center justify-between gap-6 md:gap-10 pt-6 md:pt-10`}>
      <div className="w-full md:w-1/2 text-center md:text-left space-y-4 pb-10 md:pb-16">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">Track Prices, Unlock Savings!</h1>
        <p className="text-base md:text-lg text-gray-600 max-w-[500px] mx-auto md:mx-0">
          Real-time price comparisons from top stores and instant alerts on price drops. Shop smarter, save more, and never
          miss a deal again.
        </p>
        <div className="pt-2">
          <Button className="px-8 py-3 md:px-10 md:py-4 text-sm md:text-base" />
        </div>
      </div>

      <div className="w-full md:w-1/2 relative max-w-[560px] md:max-w-none mx-auto">
        <Image
          src="/images/hero-section/shoppers.webp"
          alt="Two excited shoppers looking at a phone with shopping bags"
          width={1240}
          height={972}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="w-full h-auto"
        />
        {floatingCards.map((card) => (
          <FloatingCard key={card.heading} {...card} />
        ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
