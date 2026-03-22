"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    // Animate text on load
    if (textRef.current) {
      const chars = textRef.current.querySelectorAll(".char");
      gsap.fromTo(
        chars,
        {
          opacity: 0,
          y: "100%",
        },
        {
          opacity: 1,
          y: "0%",
          duration: 1.2,
          stagger: 0.02,
          ease: "power3.out",
          delay: 0.5,
        }
      );
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 lg:px-12 pt-24 lg:pt-32"
    >
      <motion.div style={{ y, opacity }} className="relative z-10">
        {/* Main headline */}
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1], delay: 0.2 }}
            className="text-[15vw] lg:text-[12vw] font-semibold leading-[0.85] tracking-tighter"
          >
            <span className="block">CRAFTING</span>
          </motion.div>
        </div>
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1], delay: 0.4 }}
            className="text-[15vw] lg:text-[12vw] font-semibold leading-[0.85] tracking-tighter text-[#0B0B0B]/20"
          >
            <span className="block">CULTURE</span>
          </motion.div>
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1], delay: 0.8 }}
          className="w-full h-px bg-[#0B0B0B] my-8 lg:my-12 origin-left"
        />

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.33, 1, 0.68, 1], delay: 1 }}
          className="max-w-2xl"
        >
          <h1 className="text-xl lg:text-3xl font-light leading-relaxed tracking-wide">
            Detroit - AI Production House in Paris, Crafting Culture for Luxury
            Brands.
            <sub className="block mt-2 text-base lg:text-lg font-light text-[#0B0B0B]/60">
              PRINT &amp; FILM. AI. 3D. CGI.
            </sub>
          </h1>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-light tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-[#0B0B0B]/30"
        />
      </motion.div>
    </section>
  );
}
