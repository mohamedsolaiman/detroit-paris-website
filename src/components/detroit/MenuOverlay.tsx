"use client";

import React, { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DetroitLogo } from "./DetroitLogo";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const menuLinks = [
    { href: "#talents", label: "talents" },
    { href: "#projects", label: "projects" },
    { href: "#services", label: "Services" },
    { href: "#insights", label: "insights" },
    { href: "#contact", label: "Contact" },
  ];

  const socialLinks = [
    { href: "#", label: "instagram" },
    { href: "#", label: "linkedin" },
  ];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
          className="fixed inset-0 z-[100] bg-white flex flex-col"
        >
          {/* Top section - Logo and close button */}
          <div className="flex items-center justify-between px-6 lg:px-12 py-4 lg:py-6">
            <a href="/" className="block w-20 lg:w-28">
              <DetroitLogo className="w-full h-auto text-[#0B0B0B]" />
            </a>
            <button
              onClick={onClose}
              className="text-sm font-medium tracking-wide uppercase hover:opacity-60 transition-opacity"
            >
              close
            </button>
          </div>

          {/* Middle section - Main links */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <nav className="flex flex-col items-center gap-6 lg:gap-8">
              {menuLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + index * 0.1,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                  onClick={onClose}
                  className="text-3xl lg:text-5xl font-medium tracking-tight hover:opacity-60 transition-opacity"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Bottom section - Social links */}
          <div className="flex items-center justify-center gap-8 pb-8">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.5 + index * 0.1,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="text-sm font-light tracking-wide hover:opacity-60 transition-opacity"
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
