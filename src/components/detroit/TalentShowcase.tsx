"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Talent {
  id: string;
  name: string;
  image: string;
  category: string;
}

const talents: Talent[] = [
  {
    id: "1",
    name: "Ulises",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    category: "3D Artist",
  },
  {
    id: "2",
    name: "Squad",
    image: "https://images.unsplash.com/photo-1633218388467-539651dcf81a?w=800&q=80",
    category: "CGI Director",
  },
  {
    id: "3",
    name: "Marina",
    image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&q=80",
    category: "AI Artist",
  },
  {
    id: "4",
    name: "Leo",
    image: "https://images.unsplash.com/photo-1633177317976-3f9bc45e1d1d?w=800&q=80",
    category: "Motion Designer",
  },
  {
    id: "5",
    name: "Aria",
    image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80",
    category: "Creative Director",
  },
  {
    id: "6",
    name: "Nico",
    image: "https://images.unsplash.com/photo-1614851099511-773084f6911d?w=800&q=80",
    category: "Film Director",
  },
];

export function TalentShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -500]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section ref={containerRef} className="py-20 lg:py-32" id="talents">
      {/* Section header */}
      <div className="px-6 lg:px-12 mb-12 lg:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="flex items-center gap-4"
        >
          <span className="w-2 h-2 rounded-full bg-[#0B0B0B]" />
          <span className="text-sm font-medium tracking-widest uppercase">
            Our Talents
          </span>
        </motion.div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`flex gap-6 lg:gap-8 overflow-x-auto scrollbar-hide px-6 lg:px-12 cursor-grab ${
          isDragging ? "cursor-grabbing" : ""
        }`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {talents.map((talent, index) => (
          <TalentCard key={talent.id} talent={talent} index={index} />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="flex justify-center mt-8">
        <span className="text-xs font-light tracking-widest uppercase text-[#0B0B0B]/40">
          Drag or scroll to explore
        </span>
      </div>
    </section>
  );
}

function TalentCard({ talent, index }: { talent: Talent; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.33, 1, 0.68, 1],
      }}
      className="group flex-shrink-0 w-[300px] lg:w-[400px] select-none"
    >
      {/* Talent tag */}
      <div className="flex items-center gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="w-2 h-2 rounded-full bg-[#0B0B0B]" />
        <span className="text-sm font-medium">{talent.name}</span>
      </div>

      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]">
        <img
          src={talent.image}
          alt={talent.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          draggable={false}
        />
        <div className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/10 transition-colors duration-500" />
      </div>

      {/* Category */}
      <div className="mt-4">
        <span className="text-sm font-light text-[#0B0B0B]/60">
          {talent.category}
        </span>
      </div>
    </motion.div>
  );
}
