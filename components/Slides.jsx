import React from "react";
import Image from "next/image";
import { CONTENT } from "@/components/layout";

// Some logos are white (made for dark backgrounds), so each sits on a tile that suits it.
const stores = [
  { src: "/images/slides/computer-zone.webp", alt: "Computer Zone", width: 246, height: 49, dark: true },
  { src: "/images/slides/daraz.webp", alt: "Daraz", width: 215, height: 96 },
  { src: "/images/slides/myshop.webp", alt: "MyShop Online", width: 627, height: 86, dark: true },
  { src: "/images/slides/paklap.webp", alt: "PakLap", width: 259, height: 96 },
  { src: "/images/slides/airkart.webp", alt: "AirKart", width: 256, height: 81 },
  { src: "/images/slides/hr-store.webp", alt: "HR Store", width: 186, height: 96, dark: true },
  { src: "/images/slides/mega.webp", alt: "Mega.pk", width: 297, height: 41 },
];

const LogoTile = ({ store, hidden }) => (
  <li
    aria-hidden={hidden || undefined}
    className={`flex h-16 w-40 flex-shrink-0 items-center justify-center rounded-xl px-5 shadow-sm ${
      store.dark ? "bg-gray-20" : "bg-white"
    }`}
  >
    <Image
      src={store.src}
      alt={hidden ? "" : `${store.alt} logo`}
      width={store.width}
      height={store.height}
      sizes="128px"
      className="max-h-9 w-auto object-contain"
    />
  </li>
);

const Slides = () => {
  return (
    <section aria-label="Stores we compare" className="w-full bg-gray-200/60 py-6">
      <div className={CONTENT}>
      <p className="mb-4 text-center text-sm font-medium text-gray-400">Compare prices from stores you already use</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max gap-6 animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {stores.map((s) => (
            <LogoTile key={s.alt} store={s} />
          ))}
          {/* Second copy for a seamless loop, hidden from screen readers */}
          {stores.map((s) => (
            <LogoTile key={`${s.alt}-copy`} store={s} hidden />
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
};

export default Slides;
