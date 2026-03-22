"use client";

import React from "react";
import { motion } from "framer-motion";

interface Insight {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
}

const insights: Insight[] = [
  {
    id: "1",
    title: "The Future of AI in Luxury Brand Storytelling",
    date: "March 15, 2024",
    category: "AI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  },
  {
    id: "2",
    title: "Sustainable Production: A New Era for Fashion Films",
    date: "March 10, 2024",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
  },
  {
    id: "3",
    title: "Crafting Visual Narratives for High-End Brands",
    date: "March 5, 2024",
    category: "Creative",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=800&q=80",
  },
];

export function InsightsSection() {
  return (
    <section className="py-20 lg:py-32" id="insights">
      <div className="px-6 lg:px-12">
        {/* Section header */}
        <div className="flex items-center justify-between mb-12 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            className="flex items-center gap-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#0B0B0B]" />
            <span className="text-sm font-medium tracking-widest uppercase">
              Insights
            </span>
          </motion.div>
        </div>

        {/* Insights grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {insights.map((insight, index) => (
            <InsightCard key={insight.id} insight={insight} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightCard({ insight, index }: { insight: Insight; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.33, 1, 0.68, 1],
      }}
      className="group cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f5f5] mb-6">
        <img
          src={insight.image}
          alt={insight.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/10 transition-colors duration-500" />
      </div>

      {/* Category and date */}
      <div className="flex items-center gap-4 mb-4">
        <span className="text-xs font-medium tracking-widest uppercase text-[#0B0B0B]/60">
          {insight.category}
        </span>
        <span className="w-1 h-1 rounded-full bg-[#0B0B0B]/30" />
        <span className="text-xs font-light text-[#0B0B0B]/40">
          {insight.date}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg lg:text-xl font-medium tracking-tight group-hover:text-[#0B0B0B]/60 transition-colors leading-snug">
        {insight.title}
      </h3>
    </motion.article>
  );
}
