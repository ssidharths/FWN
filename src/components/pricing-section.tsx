"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingPlans = [
  {
    name: "Basic Ride",
    price: "$0.99",
    period: "/ride",
    description: "Perfect for quick, everyday commutes.",
    features: [
      "Standard AI ride-fetching",
      "Voice command booking",
      "Basic security",
      "Email support",
    ],
    highlight: false,
  },
  {
    name: "Premium AI",
    price: "$9.99",
    period: "/month",
    description: "Enhanced AI features for a superior travel experience.",
    features: [
      "Priority AI ride-fetching",
      "Personalized ride suggestions",
      "Advanced security (2FA)",
      "24/7 Chat support",
      "Exclusive discounts",
    ],
    highlight: true,
  },
  {
    name: "Enterprise Mobility",
    price: "Custom",
    period: "",
    description: "Tailored solutions for businesses and high-volume users.",
    features: [
      "Dedicated account manager",
      "API integrations",
      "Custom reporting & analytics",
      "Fleet management tools",
      "GDPR/CCPA compliance",
    ],
    highlight: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          Flexible Plans for Every Journey
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16">
          Choose the FAIRGO plan that best suits your needs, from daily commutes to enterprise solutions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={cn(
                "relative p-8 rounded-3xl bg-fairgo-dark-background flex flex-col",
                "shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]",
                "hover:shadow-[4px_4px_8px_rgba(0,0,0,0.4)_inset,-4px_-4px_8px_rgba(255,255,255,0.05)_inset]",
                "transition-all duration-300 ease-in-out group",
                plan.highlight && "border-2 border-fairgo-neon shadow-fairgo-neon/30 hover:shadow-fairgo-neon/50"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-fairgo-neon text-fairgo-dark-background text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-3xl font-bold text-fairgo-blue group-hover:text-fairgo-neon transition-colors duration-300 mb-4">
                {plan.name}
              </h3>
              <p className="text-gray-400 mb-6">{plan.description}</p>
              <div className="flex items-baseline justify-center mb-6">
                <span className="text-5xl font-extrabold text-fairgo-neon">
                  {plan.price}
                </span>
                <span className="text-xl text-gray-400 ml-2">{plan.period}</span>
              </div>
              <ul className="space-y-3 text-left flex-1 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <Check className="h-5 w-5 text-fairgo-neon mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className={cn(
                  "w-full rounded-full px-8 py-3 text-lg font-semibold",
                  plan.highlight
                    ? "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60"
                    : "bg-fairgo-blue hover:bg-fairgo-neon text-white shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
                )}
              >
                {plan.name === "Enterprise Mobility" ? "Contact Sales" : "Choose Plan"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}