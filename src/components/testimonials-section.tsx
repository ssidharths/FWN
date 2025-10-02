"use client";

import { cn } from "@/lib/utils";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    title: "Tech Innovator",
    quote: "FAIRGO has completely changed my daily commute. The voice-activated booking is incredibly convenient, and the AI always finds me the best ride. It's truly the future of mobility!",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    title: "Business Executive",
    quote: "As someone who travels frequently, FAIRGO's personalized ride suggestions and enterprise-grade security give me peace of mind. A truly reliable and innovative platform.",
    rating: 5,
  },
  {
    name: "Ananya Menon",
    title: "Student",
    quote: "I love how easy it is to book a ride with FAIRGO. The app is super responsive, and the prices are great. Plus, the futuristic design is a nice touch!",
    rating: 4,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          What Our Users Say
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16">
          Hear from our satisfied customers who are experiencing the FAIRGO difference.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-3xl bg-fairgo-dark-background flex flex-col items-center text-center
                         shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                         hover:shadow-[4px_4px_8px_rgba(0,0,0,0.4)_inset,-4px_-4px_8px_rgba(255,255,255,0.05)_inset]
                         transition-all duration-300 ease-in-out group"
            >
              <Quote className="h-10 w-10 text-fairgo-neon/50 mb-4" />
              <p className="text-gray-300 italic mb-6 flex-1">"{testimonial.quote}"</p>
              <div className="flex items-center justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-5 w-5",
                      i < testimonial.rating ? "text-fairgo-neon" : "text-gray-600"
                    )}
                    fill={i < testimonial.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <h3 className="text-xl font-semibold text-fairgo-blue group-hover:text-fairgo-neon transition-colors duration-300">
                {testimonial.name}
              </h3>
              <p className="text-gray-500 text-sm">{testimonial.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}