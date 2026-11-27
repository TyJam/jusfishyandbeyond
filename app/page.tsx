
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/jus-fishy-seafood-restaurant-flatbush-brooklyn.webp"
          alt="Jus Fishy & Beyond seafood restaurant storefront on Flatbush Avenue in Brooklyn, NY"
          fill
          sizes="100vw"
          className="object-cover"
          priority
          fetchPriority="high"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
      </div>

      {/* 2. MAIN CONTENT CONTAINER */}
      <div className="relative z-10 p-10 md:p-20 max-w-6xl">

        {/* MAIN SEO HEADLINE */}
        <motion.h1
          initial={{ y: 30 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif text-white leading-[1.1] mb-12 max-w-4xl"
        >
          Your Caribbean{" "}
          <span className="italic text-[#A8B475]">
            seafood restaurant
          </span>{" "}
          in{" "}
          <span className="italic text-[#A8B475]">
            Brooklyn
          </span>
          .
        </motion.h1>

        {/* SUBTEXT & DINE-IN INFO */}
        <div className="flex flex-col md:flex-row gap-20 items-start">

          {/* RESTAURANT INTRODUCTION */}
          <motion.div
            initial={{ y: 15 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="max-w-md"
          >
            <p className="text-stone-300 leading-relaxed text-sm mb-8">
              Discover bold Caribbean flavors at Jus Fishy &amp; Beyond,
              your neighborhood seafood restaurant in Flatbush,
              Brooklyn. From our signature BBQ salmon to steamed
              snapper, enjoy made-to-order seafood prepared with
              care. We believe in fresh ingredients, responsible
              sourcing and celebrating authentic Caribbean
              culinary traditions.
            </p>

            <Link
              href="/menu"
              className="bg-[#1B4D3E] text-white px-8 py-4 text-[10px] font-black tracking-widest uppercase hover:bg-white hover:text-black transition-all inline-block shadow-lg"
            >
              Explore the Menu
            </Link>
          </motion.div>

          {/* VISIT THE BAR SECTION */}
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="border-l border-[#A8B475]/30 pl-8 max-w-sm"
          >
            <h2 className="text-[#A8B475] font-serif italic text-2xl mb-4">
              Visit Our Seafood Bar
            </h2>

            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Located at 1059 Flatbush Avenue, Brooklyn, NY 11226,
              Jus Fishy &amp; Beyond offers a cozy, modern atmosphere
              where you can enjoy Caribbean seafood, unwind with
              friends and experience the flavors of the islands
              in the heart of Flatbush.
            </p>

            {/* RESTAURANT OPENING HOURS */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />

                <p className="text-white text-[10px] tracking-widest font-bold uppercase">
                  MON - SAT: 11AM - 10PM
                </p>
              </div>

              <p className="text-white/60 text-[10px] tracking-widest font-bold uppercase ml-4">
                SUN: 12PM - 9PM
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. ABSTRACT FISH GRAPHIC
      <motion.div
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 0.15, rotate: 0 }}
        transition={{ duration: 2 }}
        className="absolute top-10 right-20 z-0 pointer-events-none hidden md:block"
      >
        <img
          src="/jus-fishy-abstract-fish-graphic.png"
          className="w-[500px] h-auto grayscale invert"
          alt="Jus Fishy abstract seafood graphic"
        />
      </motion.div>
      */}
    </div>
  );
}
