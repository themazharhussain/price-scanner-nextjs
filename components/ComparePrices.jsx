import React from "react";
import Image from "next/image";
import { CONTENT } from "@/components/layout";

// width/height are the logo's real proportions at 25px tall
const logos = [
  { name: "acer", alt: "Acer", width: 66 },
  { name: "apple", alt: "Apple", width: 47 },
  { name: "dell", alt: "Dell", width: 81 },
  { name: "hp", alt: "HP", width: 39 },
  { name: "huawei", alt: "Huawei", width: 88 },
  { name: "nokia", alt: "Nokia", width: 143 },
  { name: "oppo", alt: "Oppo", width: 100 },
  { name: "razor", alt: "Razer", width: 97 },
  { name: "realme", alt: "Realme", width: 98 },
  { name: "samsung", alt: "Samsung", width: 140 },
  { name: "toshiba", alt: "Toshiba", width: 152 },
  { name: "vivo", alt: "Vivo", width: 88 },
];

const ComparePrices = () => {
  return (
    <section className="w-full bg-gray-50 py-16 md:py-20">
      <div className={CONTENT}>
      <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-800 mb-10 md:mb-14">
        <span className="text-purple-PRIMARY">Compare Prices</span> Across Your Favorite Brands with Ease!
      </h2>

      <ul className="grid grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-10">
        {logos.map((logo) => (
          <li key={logo.name} className="flex h-8 items-center justify-center">
            <Image
              src={`/images/compare-prices-logos/${logo.name}.webp`}
              alt={`${logo.alt} logo`}
              width={logo.width}
              height={25}
              className="h-auto max-h-6 w-auto max-w-[80px] md:max-w-[96px] object-contain"
            />
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
};

export default ComparePrices;
