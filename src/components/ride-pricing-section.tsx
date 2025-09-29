"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Import Card components
import { cn } from "@/lib/utils";
import { Car, Calculator, Info, DollarSign, TrendingUp, Lightbulb } from "lucide-react"; // Added new icons

// Function to calculate ride fare based on distance
const calculateFare = (distanceKm: number): number => {
  if (distanceKm <= 1.5) {
    return 30; // Base rate for up to 1.5 km
  } else {
    const excessDistance = distanceKm - 1.5;
    const increments = Math.ceil(excessDistance / 0.5); // Each 0.5 km increment
    return 30 + (increments * 10); // Base rate + incremental cost
  }
};

export function RidePricingSection() {
  const [distanceInput, setDistanceInput] = useState<string>("");
  const [calculatedFare, setCalculatedFare] = useState<number | null>(null);

  const handleCalculateFare = () => {
    const distance = parseFloat(distanceInput);
    if (!isNaN(distance) && distance >= 0) {
      setCalculatedFare(calculateFare(distance));
    } else {
      setCalculatedFare(null);
    }
  };

  const exampleFares = [
    { distance: 1, fare: calculateFare(1) },
    { distance: 2, fare: calculateFare(2) },
    { distance: 5, fare: calculateFare(5) },
    { distance: 10, fare: calculateFare(10) },
  ];

  const pricingDetails = [
    {
      icon: DollarSign,
      title: "Base Rate",
      description: "A flat rate of Rs. 30 covers your journey for the first 1.5 kilometers.",
    },
    {
      icon: TrendingUp,
      title: "Incremental Charge",
      description: "An additional Rs. 10 is applied for every subsequent 0.5 kilometers (or part thereof).",
    },
    {
      icon: Lightbulb,
      title: "Transparent Pricing",
      description: "No hidden fees. Our fare is calculated upfront, ensuring you always know the cost.",
    },
  ];

  return (
    <section id="pricing" className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          Transparent Ride Pricing
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16">
          Know your fare upfront with FAIRGO's simple and fair ride-sharing pricing model.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Pricing Explanation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8"> {/* Changed to a single column for pricing details */}
            {pricingDetails.map((detail, index) => (
              <Card
                key={index}
                className="relative p-6 rounded-3xl bg-fairgo-dark-background
                           shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                           hover:shadow-[4px_4px_8px_rgba(0,0,0,0.4)_inset,-4px_-4px_8px_rgba(255,255,255,0.05)_inset]
                           transition-all duration-300 ease-in-out group cursor-pointer
                           flex flex-col items-center text-center"
              >
                <CardHeader className="pb-4">
                  <div className="p-3 rounded-full bg-fairgo-blue/20 group-hover:bg-fairgo-neon/20 transition-colors duration-300 mb-4">
                    <detail.icon className="h-8 w-8 text-fairgo-neon group-hover:text-fairgo-blue transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-2xl font-semibold text-fairgo-blue group-hover:text-fairgo-neon transition-colors duration-300">
                    {detail.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-400 leading-relaxed">
                  {detail.description}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Interactive Fare Calculator */}
          <Card className="space-y-6 p-8 rounded-3xl
                          shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                          bg-fairgo-dark-background">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-fairgo-neon">Estimate Your Fare</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="distance" className="text-gray-300">Enter Distance (in km)</Label>
                <Input
                  id="distance"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 5.3"
                  value={distanceInput}
                  onChange={(e) => setDistanceInput(e.target.value)}
                  className="mt-2 bg-fairgo-dark-background border-fairgo-blue/30 text-white
                             shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]
                             focus:ring-fairgo-neon focus:border-fairgo-neon"
                />
              </div>
              <Button
                onClick={handleCalculateFare}
                className={cn(
                  "w-full rounded-full px-8 py-3 text-lg font-semibold",
                  "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
                )}
              >
                Calculate Fare
              </Button>
              {calculatedFare !== null && (
                <div className="mt-6 p-4 rounded-xl bg-fairgo-blue/20 text-fairgo-neon font-bold text-2xl
                                shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]">
                  Estimated Fare: <span className="text-white">Rs. {calculatedFare}</span>
                </div>
              )}
            </CardContent>

            <div className="mt-8 pt-6 border-t border-fairgo-blue/20">
              <h4 className="text-xl font-semibold text-fairgo-blue mb-4">Example Fares:</h4>
              <ul className="space-y-2 text-gray-400">
                {exampleFares.map((example, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <span>{example.distance} km ride:</span>
                    <span className="font-medium text-fairgo-neon">Rs. {example.fare}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}