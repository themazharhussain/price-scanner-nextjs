import React from "react";
import Image from "next/image";

const logos = [
  { src: "/images/footer-logos/visa.webp", alt: "Visa", width: 197 },
  { src: "/images/footer-logos/master.webp", alt: "Mastercard", width: 104 },
  { src: "/images/footer-logos/paypal.webp", alt: "PayPal", width: 228 },
  { src: "/images/footer-logos/ebay.webp", alt: "eBay", width: 167 },
  { src: "/images/footer-logos/google-pay.webp", alt: "Google Pay", width: 162 },
];

const PaymentIcons = () => {
  return (
    <ul className="flex flex-wrap justify-center gap-3 py-6" aria-label="Payment methods">
      {logos.map((logo) => (
        <li key={logo.alt} className="w-14 h-9 flex justify-center items-center px-2 bg-white rounded-lg shadow-md">
          <Image src={logo.src} alt={`${logo.alt} logo`} width={logo.width} height={64} sizes="40px" className="max-h-5 w-auto object-contain" />
        </li>
      ))}
    </ul>
  );
};

export default PaymentIcons;
