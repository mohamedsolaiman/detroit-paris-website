"use client";

import React from "react";
import { motion } from "framer-motion";

export function BookSection() {
  return (
    <section className="py-20 lg:py-32 bg-[#0B0B0B] text-white">
      <div className="px-6 lg:px-12">
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="group flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12"
        >
          {/* Book image */}
          <div className="relative w-full lg:w-1/3 aspect-[16/10] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80"
              alt="Our recent book"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Book info */}
          <div className="flex-1 flex flex-col gap-4">
            <span className="text-sm font-light text-white/60">Our recent book</span>
            <h3 className="text-2xl lg:text-4xl font-medium tracking-tight">
              A Comparative Analysis of Carbon Impact in Production
            </h3>
            <div className="flex items-center gap-4 mt-4">
              <span className="text-sm font-light text-white/60 group-hover:text-white transition-colors">
                Download PDF
              </span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-2"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Close icon */}
          <div className="absolute top-4 right-4 lg:static lg:self-start opacity-0 group-hover:opacity-100 transition-opacity">
            <svg width="16" height="16" viewBox="0 0 8 8" fill="none">
              <path
                d="M0.795625 7.19125L0 6.39563L2.8 3.59563L0 0.795625L0.795625 0L3.59563 2.8L6.39563 0L7.19125 0.795625L4.39125 3.59563L7.19125 6.39563L6.39563 7.19125L3.59563 4.39125L0.795625 7.19125Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
