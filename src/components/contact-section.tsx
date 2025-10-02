"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-fairgo-dark-background text-white px-4 md:px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-fairgo-blue mb-6 drop-shadow-lg">
          Get in Touch
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-16">
          Have questions or want to learn more about FAIRGO in Kerala? We'd love to hear from you!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 p-8 rounded-3xl
                          shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                          bg-fairgo-dark-background flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-fairgo-neon mb-4">Contact Details</h3>
            <div className="flex items-center space-x-4 text-left">
              <Mail className="h-6 w-6 text-fairgo-blue flex-shrink-0" />
              <div>
                <p className="text-gray-300 font-semibold">Email Us</p>
                <a href="mailto:info@fairgoride.com" className="text-gray-400 hover:text-fairgo-neon transition-colors">info@fairgoride.com</a>
                <p className="text-gray-400">fairgoapp@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-left">
              <Phone className="h-6 w-6 text-fairgo-blue flex-shrink-0" />
              <div>
                <p className="text-gray-300 font-semibold">Call Us</p>
                <a href="tel:+919656200209" className="text-gray-400 hover:text-fairgo-neon transition-colors">+91 96562 00209</a>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-left">
              <MapPin className="h-6 w-6 text-fairgo-blue flex-shrink-0" />
              <div>
                <p className="text-gray-300 font-semibold">Our Office</p>
                <p className="text-gray-400">Infopark, Kochi, Kerala, India 682042</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6 p-8 rounded-3xl
                          shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                          bg-fairgo-dark-background">
            <h3 className="text-2xl font-bold text-fairgo-neon mb-4">Send Us a Message</h3>
            <form className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-300">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  className="mt-2 bg-fairgo-dark-background border-fairgo-blue/30 text-white
                             shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]
                             focus:ring-fairgo-neon focus:border-fairgo-neon"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-gray-300">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Your Email"
                  className="mt-2 bg-fairgo-dark-background border-fairgo-blue/30 text-white
                             shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]
                             focus:ring-fairgo-neon focus:border-fairgo-neon"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-gray-300">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your Message"
                  rows={5}
                  className="mt-2 bg-fairgo-dark-background border-fairgo-blue/30 text-white
                             shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]
                             focus:ring-fairgo-neon focus:border-fairgo-neon"
                />
              </div>
              <Button
                type="submit"
                className={cn(
                  "w-full rounded-full px-8 py-3 text-lg font-semibold",
                  "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
                )}
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}