import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import PaymentIcons from "./PaymentIcons";
import { CONTENT } from "@/components/layout";

const stores = [
  { href: "https://play.google.com/store/apps?hl=en", src: "/images/footer-logos/google-store.webp", alt: "Get it on Google Play", width: 525 },
  { href: "https://www.apple.com/app-store/", src: "/images/footer-logos/apple-store.webp", alt: "Download on the App Store", width: 519 },
];

const Footer = () => {
  return (
    <footer className="relative pt-10 bg-gray-50">
      {/* Download card, overlapping the dark footer */}
      <div className={`${CONTENT} relative z-10 -mb-36 md:-mb-40`}>
        <div className="w-full flex flex-col items-center bg-purple-SECONDARY px-5 md:px-10 lg:px-16 py-8 md:py-12 rounded-2xl gap-5 text-center shadow-lg">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-gray-800 font-bold">Download Our Mobile App</h2>
          <p className="text-sm md:text-base text-gray-800 max-w-2xl">
            Price Scanner allows you to effortlessly compare prices of various products in real-time. With just a scan, you
            can access detailed price histories, track price fluctuations, and get instant notifications about price drops.
            Download the app now and start saving money on your purchases!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {stores.map((s) => (
              <a key={s.alt} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-lg transition-transform hover:scale-105">
                <Image src={s.src} alt={s.alt} width={s.width} height={159} sizes="160px" className="h-12 w-auto" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative w-full pt-48 md:pt-52 pb-4 bg-gray-20 text-white">
        <div className="relative flex items-center justify-center gap-1 px-4">
          <Image src="/images/logo.svg" alt="" width={56} height={56} className="w-11 h-11 md:w-14 md:h-14" />
          <span className="text-4xl md:text-5xl font-bold">price scanner.</span>
        </div>

        <div className="flex flex-col items-center">
          <Navbar />
          <p className="max-w-3xl px-6 pb-4 text-center text-sm text-gray-300">
            At Price Scanner, we are dedicated to helping you make smarter purchasing decisions. Our app scans and compares
            prices across various platforms in real-time, ensuring that you always get the best deals available. With
            easy-to-use features and timely notifications, Price Scanner is the ultimate companion for savvy shoppers.
          </p>

          <div className={`${CONTENT} flex flex-col-reverse md:flex-row items-center justify-between gap-4 py-4 border-t border-white/10`}>
            <p className="text-gray-300 text-xs">
              &copy; {new Date().getFullYear()} <span className="font-semibold text-gray-100">Price Scanner</span>. All rights
              reserved.
            </p>
            <SocialIcons />
            <Link href="#home" className="group flex items-center gap-2 text-sm text-gray-200 hover:text-white">
              Back to top
              <Image src="/images/footer-logos/arrow-up.svg" alt="" width={24} height={24} className="transition-transform group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <PaymentIcons />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
