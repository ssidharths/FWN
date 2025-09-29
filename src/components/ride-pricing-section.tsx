"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Car, Calculator, Info } from "lucide-react";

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
          {/* Pricing Explanation */}
          <div className="space-y-8 p-8 rounded-3xl
                          shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                          bg-fairgo-dark-background flex flex-col justify-center text-left">
            <h3 className="text-2xl font-bold text-fairgo-neon mb-4 flex items-center">
              <Info className="h-7 w-7 mr-3 text-fairgo-blue" /> How Our Pricing Works
            </h3>
            <ul className="space-y-4 text-gray-300 text-lg">
              <li className="flex items-start">
                <Car className="h-6 w-6 text-fairgo-neon mr-3 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-fairgo-blue">Base Rate:</span> Rs. 30 for the first 1.5 kilometers.
                </div>
              </li>
              <li className="flex items-start">
                <Calculator className="h-6 w-6 text-fairgo-neon mr-3 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-fairgo-blue">Incremental Charge:</span> An additional Rs. 10 for every subsequent 0.5 kilometers (or part thereof).
                </div>
              </li>
              <li className="flex items-start">
                <Info className="h-6 w-6 text-fairgo-neon mr-3 flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-fairgo-blue">Example:</span> A 2.1 km ride would be Rs. 30 (for 1.5km) + Rs. 20 (for 2 x 0.5km increments) = Rs. 50.
                </div>
              </li>
            </ul>
            <p className="text-gray-400 text-sm mt-6">
              *Prices are estimates and may vary based on dynamic factors like demand, traffic, and tolls.
            </p>
          </div>

          {/* Interactive Fare Calculator */}
          <div className="space-y-6 p-8 rounded-3xl
                          shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                          bg-fairgo-dark-background">
            <h3 className="text-2xl font-bold text-fairgo-neon mb-4">Estimate Your Fare</h3>
            <div className="space-y-4">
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
            </div>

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
          </div>
        </div>
      </div>
    </section>
  );
}