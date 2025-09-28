"use client";

import { cn } from "@/lib/utils";
import { Lightbulb, Rocket, Users } from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly push the boundaries of AI and mobility to create groundbreaking solutions.",
  },
  {
    icon: Rocket,
    title: "Efficiency",
    description: "Our platform is designed for speed and seamless user experience, making every ride effortless.",
  },
  {
    icon: Users,
    title: "User-Centric",
    description: "We prioritize our users' needs, building intuitive and personalized travel experiences.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          About FAIRGO
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12">
          FAIRGO is revolutionizing urban mobility by integrating advanced AI with everyday travel. Our mission is to make ride-fetching smarter, faster, and more accessible for everyone.
        </p>

        <div className="max-w-4xl mx-auto space-y-8 p-8 rounded-3xl
                        shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                        bg-fairgo-dark-background mb-16">
          <h3 className="text-2xl md:text-4xl font-bold text-fairgo-neon mb-4">Our Vision</h3>
          <p className="text-lg text-gray-400 leading-relaxed">
            To be the global leader in AI-powered mobility, creating a future where transportation is intelligent, seamless, and perfectly tailored to individual needs.
          </p>
        </div>

        <h3 className="text-3xl font-bold tracking-tight text-fairgo-blue mb-10 drop-shadow-lg">
          Our Core Values
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="relative p-8 rounded-3xl bg-fairgo-dark-background
                         shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                         hover:shadow-[4px_4px_8px_rgba(0,0,0,0.4)_inset,-4px_-4px_8px_rgba(255,255,255,0.05)_inset]
                         transition-all duration-300 ease-in-out group cursor-pointer
                         flex flex-col items-center text-center"
            >
              <div className="p-4 rounded-full bg-fairgo-blue/20 group-hover:bg-fairgo-neon/20 transition-colors duration-300 mb-6">
                <value.icon className="h-10 w-10 text-fairgo-neon group-hover:text-fairgo-blue transition-colors duration-300" />
              </div>
              <h4 className="text-2xl font-semibold text-fairgo-blue group-hover:text-fairgo-neon transition-colors duration-300 mb-3">
                {value.title}
              </h4>
              <p className="text-gray-400 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}