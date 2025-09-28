"use client";

import { cn } from "@/lib/utils";
import { Brain, Car, Mic, ShieldCheck, Globe, Smartphone } from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Intelligent Voice Calling",
    description: "Book rides instantly using advanced AI-powered voice commands, making your experience seamless and hands-free.",
  },
  {
    icon: Car,
    title: "AI-Powered Ride Fetching",
    description: "Our cutting-edge AI algorithm finds the best rides for you, optimizing for speed, cost, and comfort.",
  },
  {
    icon: Brain,
    title: "Smart Personalization",
    description: "Get personalized ride suggestions and offers based on your preferences and past travel patterns.",
  },
  {
    icon: Smartphone,
    title: "Responsive & Mobile-First",
    description: "Enjoy a fluid and intuitive experience across all devices, designed with mobile users in mind.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    description: "Your data and rides are protected with advanced security measures, including 2FA and DDoS protection.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "FAIRGO is built for global users, offering multilingual and multi-regional support.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          Experience the Future of Mobility
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16">
          FAIRGO combines advanced AI with intuitive design to redefine your travel experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative p-8 rounded-3xl bg-fairgo-dark-background
                         shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                         hover:shadow-[4px_4px_8px_rgba(0,0,0,0.4)_inset,-4px_-4px_8px_rgba(255,255,255,0.05)_inset]
                         transition-all duration-300 ease-in-out group cursor-pointer
                         flex flex-col items-center text-center"
            >
              <div className="p-4 rounded-full bg-fairgo-blue/20 group-hover:bg-fairgo-neon/20 transition-colors duration-300 mb-6">
                <feature.icon className="h-10 w-10 text-fairgo-neon group-hover:text-fairgo-blue transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-semibold text-fairgo-blue group-hover:text-fairgo-neon transition-colors duration-300 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}