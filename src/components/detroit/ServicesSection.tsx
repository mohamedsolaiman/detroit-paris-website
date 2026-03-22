"use client";

import React from "react";
import { motion } from "framer-motion";

interface Service {
  id: string;
  title: string;
  description: string;
  number: string;
}

const services: Service[] = [
  {
    id: "1",
    title: "AI Production",
    description:
      "Cutting-edge artificial intelligence solutions for visual content creation, transforming creative visions into reality with unprecedented precision and speed.",
    number: "01",
  },
  {
    id: "2",
    title: "Film Production",
    description:
      "Full-service film production capabilities from concept to delivery, specializing in luxury brand storytelling and cinematic excellence.",
    number: "02",
  },
  {
    id: "3",
    title: "3D & CGI",
    description:
      "Advanced 3D modeling and CGI services that push the boundaries of visual storytelling, creating immersive experiences for luxury brands.",
    number: "03",
  },
  {
    id: "4",
    title: "Print Campaigns",
    description:
      "High-end print production and campaign development, delivering striking visual narratives for editorial and advertising purposes.",
    number: "04",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-32" id="services">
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
              Services
            </span>
          </motion.div>
        </div>

        {/* Services list */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <ServiceItem key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceItem({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.33, 1, 0.68, 1],
      }}
      className="group border-t border-[#0B0B0B]/10 py-8 lg:py-12 cursor-pointer"
    >
      <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-12">
        {/* Number */}
        <span className="text-sm font-light text-[#0B0B0B]/40 w-12 flex-shrink-0">
          {service.number}
        </span>

        {/* Title */}
        <h3 className="text-2xl lg:text-4xl font-medium tracking-tight flex-shrink-0 lg:w-1/3 group-hover:text-[#0B0B0B]/60 transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-base lg:text-lg font-light text-[#0B0B0B]/60 leading-relaxed lg:flex-1 max-w-2xl">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}
