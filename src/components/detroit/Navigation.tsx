"use client";

import React, { useState, useEffect } from "react";
import { DetroitLogo } from "./DetroitLogo";
import { motion, AnimatePresence } from "framer-motion";

interface NavigationProps {
  onMenuOpen: () => void;
  isMenuOpen: boolean;
}

export function Navigation({ onMenuOpen, isMenuOpen }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#talents", label: "talents" },
    { href: "#projects", label: "PROJECTS" },
  ];

  const navLinksRight = [
    { href: "#services", label: "services" },
    { href: "#insights", label: "insights" },
    { href: "#contact", label: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between px-6 lg:px-12 py-4 lg:py-6">
        {/* Left side - Logo and first links */}
        <div className="flex items-center gap-8 lg:gap-16">
          <a href="/" className="block w-20 lg:w-28">
            <DetroitLogo className="w-full h-auto text-[#0B0B0B]" />
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.label} href={link.href} label={link.label} />
            ))}
          </div>
        </div>

        {/* Right side - Links and menu button */}
        <div className="flex items-center gap-8 lg:gap-12">
          <div className="hidden lg:flex items-center gap-8">
            {navLinksRight.map((link) => (
              <NavLink key={link.label} href={link.href} label={link.label} />
            ))}
          </div>
          <button
            onClick={onMenuOpen}
            className="relative group px-4 py-2 text-sm font-medium tracking-wide uppercase"
          >
            <span className="relative z-10">menu</span>
            <span className="absolute inset-0 bg-[#0B0B0B] text-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
            <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              menu
            </span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="link-hover-wrapper relative group flex items-center gap-2 text-sm font-medium tracking-wide"
    >
      <span className="dot-link absolute -left-3 w-1.5 h-1.5 rounded-full bg-[#0B0B0B]" />
      <span className="relative">
        {label}
        <span className="absolute bottom-0 left-0 w-0 h-px bg-[#0B0B0B] group-hover:w-full transition-all duration-300" />
      </span>
    </a>
  );
}
