"use client";

import React, { useState, useEffect } from "react";
import { Navigation } from "@/components/detroit/Navigation";
import { MenuOverlay } from "@/components/detroit/MenuOverlay";
import { HeroSection } from "@/components/detroit/HeroSection";
import { TalentShowcase } from "@/components/detroit/TalentShowcase";
import { ProjectsSection } from "@/components/detroit/ProjectsSection";
import { ServicesSection } from "@/components/detroit/ServicesSection";
import { InsightsSection } from "@/components/detroit/InsightsSection";
import { BookSection } from "@/components/detroit/BookSection";
import { Footer } from "@/components/detroit/Footer";
import { LoadingScreen } from "@/components/detroit/LoadingScreen";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Enable smooth scroll
    document.documentElement.style.scrollBehavior = "smooth";

    // Preload images
    const images = [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
      "https://images.unsplash.com/photo-1633218388467-539651dcf81a?w=800&q=80",
      "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&q=80",
    ];

    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {/* Loading screen */}
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}

      {/* Main content */}
      <main
        className={`min-h-screen bg-white transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Navigation */}
        <Navigation
          onMenuOpen={() => setIsMenuOpen(true)}
          isMenuOpen={isMenuOpen}
        />

        {/* Menu overlay */}
        <MenuOverlay
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
        />

        {/* Hero section */}
        <HeroSection />

        {/* Talent showcase */}
        <TalentShowcase />

        {/* Projects section */}
        <ProjectsSection />

        {/* Services section */}
        <ServicesSection />

        {/* Insights section */}
        <InsightsSection />

        {/* Book section */}
        <BookSection />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
