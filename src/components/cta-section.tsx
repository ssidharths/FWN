"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto space-y-8 p-8 rounded-3xl
                        shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                        bg-fairgo-dark-background">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-neon mb-4 drop-shadow-lg">
            Ready to Experience the Future?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Join FAIRGO today and transform your daily commute with AI-powered voice booking and smart mobility solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              className={cn(
                "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background rounded-full px-8 py-3 text-lg font-semibold",
                "shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
                "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
              )}
            >
              Book Your First Ride <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className={cn(
                "border-fairgo-blue text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon rounded-full px-8 py-3 text-lg font-semibold",
                "shadow-md shadow-fairgo-blue/20 hover:shadow-fairgo-neon/40",
                "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
              )}
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}