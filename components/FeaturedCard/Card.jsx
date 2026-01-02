"use client";
import Image from "next/image";
import { motion } from "motion/react";

// The description is always shown: hover-only text never appears on touch screens.
const Card = ({ image, primaryText, secondaryText }) => {
  return (
    <motion.article
      whileHover="hover"
      transition={{ duration: 1, ease: "backInOut" }}
      variants={{ hover: { scale: 1.05 } }}
      className="relative h-80 w-full max-w-xs sm:w-64 shrink-0 overflow-hidden rounded-xl bg-indigo-500 p-5 shadow-lg"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/60 to-blue-500" />
        <motion.div
          className="absolute inset-0"
          variants={{ hover: { scale: 1.2 } }}
          transition={{ duration: 2, ease: "backInOut" }}
        >
          <Image src={image} alt="" fill sizes="(max-width: 640px) 320px, 256px" className="object-cover object-center" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600 via-purple-500/40 to-transparent" />
      </div>
      <div className="absolute bottom-5 left-5 right-5 z-10 text-center text-white">
        <h3 className="text-xl font-bold">{primaryText}</h3>
        <p className="mt-1 text-sm text-white/90">{secondaryText}</p>
      </div>
    </motion.article>
  );
};

export default Card;
