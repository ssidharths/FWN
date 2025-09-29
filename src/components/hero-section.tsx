"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { Hero3DAnimation } from "./hero-3d-animation";
import { HudOverlay } from "./hud-overlay";
import { BookingModal } from "./booking-modal";
import { HeroImageSlider } from "./hero-image-slider"; // Import HeroImageSlider

const heroImages = [
  "/hero-slider-images/hero-slide-1.jpg",
  "/hero-slider-images/hero-slide-2.jpg",
  "/hero-slider-images/hero-slide-3.jpg",
];

export function HeroSection() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <section className="relative w-full py-16 md:py-24 lg:py-32 bg-fairgo-dark-background text-white overflow-hidden"> {/* Reduced vertical padding */}
      {/* Image Slider Background */}
      <div className="absolute top-0 left-0 w-full h-full max-h-[60vh] md:max-h-[70vh] lg:max-h-[80vh] z-0"> {/* Constrained height */}
        <HeroImageSlider images={heroImages} />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-fairgo-dark-background via-fairgo-dark-background/60 to-transparent opacity-90"></div>
      </div>

      <div className="container relative z-10 flex flex-col items-center justify-center text-center px-4 md:px-6">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg animate-neo-float">
            The Future of Mobility, Powered by AI.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            FAIRGO is the world’s first AI-powered ride-fetching platform that uses intelligent voice calling to book rides instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => setIsBookingModalOpen(true)}
              className={cn(
                "bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-8 py-3 text-lg font-semibold",
                "shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
                "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
              )}
            >
              Call to Book <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className={cn(
                "border-fairgo-blue text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon rounded-full px-8 py-3 text-lg font-semibold",
                "shadow-md shadow-fairgo-blue/20 hover:shadow-fairgo-neon/40",
                "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
              )}
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* 3D Animation Integration */}
        <div className="relative w-full max-w-5xl aspect-video mt-12 md:mt-16 lg:mt-20 bg-fairgo-dark-background rounded-3xl p-8 {/* Adjusted top margin */}
                        shadow-[10px_10px_20px_rgba(0,0,0,0.4),-10px_-10px_20px_rgba(255,255,255,0.05)]
                        dark:shadow-[10px_10px_20px_rgba(0,0,0,0.6),-10px_-10px_20px_rgba(255,255,255,0.02)]
                        flex items-center justify-center overflow-hidden">
          {/* Blurred Highway Background */}
          <div className="absolute inset-0 rounded-3xl opacity-70 blur-lg animate-highway-scroll"
               style={{
                 backgroundImage: 'linear-gradient(to right, #1a202c, #2d3748, #1a202c)',
                 backgroundSize: '200% 100%',
               }}>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-fairgo-blue/10 to-fairgo-dark-background rounded-3xl opacity-70"></div>
          <div className="relative z-10 w-full h-full">
            {/* <Hero3DAnimation /> Temporarily removed */}
            <p className="text-fairgo-neon text-2xl md:text-3xl font-mono animate-pulse">
              3D Animation Temporarily Disabled
            </p>
          </div>
          {/* <HudOverlay /> Temporarily removed */}
        </div>
      </div>

      {/* Background Neo-Morphism shapes */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-fairgo-blue/20 rounded-full mix-blend-lighten filter blur-3xl opacity-30 animate-neo-float"></div>
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-fairgo-neon/20 rounded-full mix-blend-lighten filter blur-3xl opacity-30 animate-neo-float animation-delay-2000"></div>

      <BookingModal isOpen={isBookingModalOpen} onOpenChange={setIsBookingModalOpen} />
    </section>
  );
}