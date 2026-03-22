"use client";

import React from "react";
import { motion } from "framer-motion";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
}

const projects: Project[] = [
  {
    id: "1",
    title: "L'Oréal Paris",
    category: "AI Campaign",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
  },
  {
    id: "2",
    title: "Chanel No. 5",
    category: "Film Production",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
  },
  {
    id: "3",
    title: "Dior Couture",
    category: "3D Experience",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: "4",
    title: "Louis Vuitton",
    category: "CGI Showcase",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
  },
  {
    id: "5",
    title: "Hermès Heritage",
    category: "Print & Film",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    id: "6",
    title: "Cartier Collection",
    category: "AI Production",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
  },
];

export function ProjectsSection() {
  return (
    <section className="py-20 lg:py-32 bg-[#fafafa]" id="projects">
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
              Projects
            </span>
          </motion.div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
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
      className="group cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f0f0f0]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/20 transition-colors duration-500" />
        
        {/* Overlay content */}
        <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="text-white">
            <span className="text-sm font-light tracking-wide">
              {project.category}
            </span>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="mt-4">
        <h3 className="text-lg font-medium tracking-tight group-hover:text-[#0B0B0B]/60 transition-colors">
          {project.title}
        </h3>
        <span className="text-sm font-light text-[#0B0B0B]/60">
          {project.category}
        </span>
      </div>
    </motion.div>
  );
}
