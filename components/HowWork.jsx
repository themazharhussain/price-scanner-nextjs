import React from "react";
import Image from "next/image";
import Button from "./CustomButton/Button";
import { CONTENT } from "@/components/layout";

const steps = [
  { id: 1, text: "Search for a Product" },
  { id: 2, text: "Compare Prices Instantly" },
  { id: 3, text: "Set Alerts for Price Drops" },
  { id: 4, text: "Save Money Effortlessly" },
];

const HowWork = () => {
  return (
    <section
      id="how-work"
      className={`${CONTENT} flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 py-12 md:py-16`}
    >
      <div className="w-full md:w-1/2 flex justify-center">
        <Image
          src="/images/how-work/app-preview.webp"
          alt="The Price Scanner app showing a product search and recently viewed items"
          width={648}
          height={850}
          sizes="(max-width: 768px) 240px, 305px"
          className="h-[300px] md:h-[400px] w-auto"
        />
      </div>

      <div className="w-full md:w-1/2 space-y-6 md:space-y-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center md:text-left">
          How <span className="text-purple-PRIMARY">Price Scanner</span> Works?
        </h2>

        <ol className="flex flex-col gap-4 w-full max-w-md mx-auto md:mx-0">
          {steps.map((item) => (
            <li key={item.id} className="flex items-center gap-3 md:gap-4 w-full py-3 px-4 rounded-lg bg-white shadow-sm">
              <span className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-purple-PRIMARY text-white font-medium rounded-lg">
                {item.id}
              </span>
              <span className="text-base text-gray-700">{item.text}</span>
            </li>
          ))}
        </ol>

        <div className="flex justify-center md:justify-start pt-2">
          <Button className="px-8 py-3 text-sm md:text-base" />
        </div>
      </div>
    </section>
  );
};

export default HowWork;
