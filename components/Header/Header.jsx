import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../CustomButton/Button";
import { CONTENT } from "@/components/layout";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-work" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQs", href: "#faqs" },
];

const Header = () => {
  return (
    <header className="fixed top-0 inset-x-0 h-[68px] md:h-[76px] bg-white/95 backdrop-blur shadow-md z-50">
      <div className={`${CONTENT} flex h-full items-center justify-between gap-4`}>
        <Link href="#home" className="flex items-center gap-1 flex-shrink-0" aria-label="Price Scanner home">
          <Image src="/images/logo.svg" alt="" width={48} height={48} priority className="w-10 h-10 md:w-12 md:h-12" />
          <span className="text-2xl sm:text-3xl font-bold text-gray-800 whitespace-nowrap">price scanner.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-x-8" aria-label="Main">
          <ul className="flex gap-x-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="text-gray-600 hover:text-purple-PRIMARY transition-colors duration-200">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <Button />
        </nav>

        {/* Small screens: the nav links don't fit, keep the main action */}
        <Button buttonText="Get App" className="lg:hidden text-sm px-4 py-2" />
      </div>
    </header>
  );
};

export default Header;
