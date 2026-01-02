import React from "react";
import Button from "./CustomButton/Button";
import { CONTENT } from "@/components/layout";

const WhyChoose = () => {
  return (
    <section className={`${CONTENT} text-center py-16 md:py-20 space-y-4`}>
      <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
        Why Choose <span className="text-purple-PRIMARY">Price Scanner</span>
      </h2>
      <p className="text-base text-gray-600 max-w-3xl mx-auto pb-2">
        Discover the best prices effortlessly and stay ahead with instant price-drop alerts for your favorite products.
        Compare prices across multiple stores to ensure you never miss a deal. Shopping smarter has never been this easy!
      </p>
      <Button />
    </section>
  );
};

export default WhyChoose;
