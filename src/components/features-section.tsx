"use client";

import { cn } from "@/lib/utils";
import { Brain, Car, Mic, ShieldCheck, Globe, Smartphone, DollarSign, Route } from "lucide-react"; // Added new icons

const features = [
  {
    icon: Mic,
    title: "Intelligent Voice AI",
    description: "Leverage state-of-the-art natural language processing for instant, hands-free ride booking and seamless communication.",
  },
  {
    icon: Car,
    title: "Real-time AI Matching",
    description: "Our proprietary AI algorithms analyze real-time traffic, driver availability, and user preferences for the fastest and most efficient ride assignments.",
  },
  {
    icon: DollarSign, // New icon for dynamic pricing
    title: "Dynamic Pricing Engine",
    description: "Benefit from transparent, AI-driven dynamic pricing that adapts to demand and supply, ensuring fair fares and optimal driver earnings.",
  },
  {
    icon: Brain,
    title: "Personalized Travel Experience",
    description: "AI-driven personalization learns your travel habits, preferred routes, and vehicle types to offer tailored ride experiences and exclusive offers.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    description: "Your data and journeys are protected by end-to-end encryption, multi-factor authentication, and continuous threat monitoring.",
  },
  {
    icon: Globe,
    title: "Global Scalability",
    description: "Designed for worldwide deployment, supporting diverse languages, currencies, and regional regulations for a truly inclusive platform.",
  },
  {
    icon: Route, // New icon for route optimization
    title: "Advanced Route Optimization",
    description: "Our system constantly optimizes routes based on live data, minimizing travel time and fuel consumption for a smoother ride.",
  },
  {
    icon: Smartphone, // Using Smartphone icon for integration
    title: "Seamless Integration",
    description: "Connects effortlessly with various payment gateways, mapping services, and smart city infrastructure for a truly interconnected experience.",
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