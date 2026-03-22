"use client";

import React from "react";
import { motion } from "framer-motion";
import { DetroitLogo } from "./DetroitLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: "#", label: "Instagram" },
    { href: "#", label: "LinkedIn" },
    { href: "#", label: "Behance" },
  ];

  return (
    <footer className="bg-[#0B0B0B] text-white py-16 lg:py-24" id="contact">
      <div className="px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-24">
          {/* Left side - Logo and info */}
          <div className="flex flex-col gap-8">
            <div className="w-24 lg:w-32">
              <DetroitLogo className="w-full h-auto text-white" />
            </div>
            <div className="max-w-md">
              <p className="text-lg font-light leading-relaxed text-white/60">
                Detroit is an AI production house in Paris crafting visual
                culture for luxury brands. We produce images, films, and
                campaigns that define the future of visual storytelling.
              </p>
            </div>
          </div>

          {/* Right side - Contact and links */}
          <div className="flex flex-col lg:items-end gap-8">
            <div className="flex flex-col lg:items-end gap-2">
              <span className="text-sm font-light text-white/40">
                Get in touch
              </span>
              <a
                href="mailto:hello@detroit.paris"
                className="text-xl lg:text-2xl font-medium hover:text-white/60 transition-colors"
              >
                hello@detroit.paris
              </a>
            </div>

            <div className="flex gap-6">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-light text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 lg:mt-24 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <span className="text-sm font-light text-white/40">
            © {currentYear} Detroit Paris. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm font-light text-white/40 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm font-light text-white/40 hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
