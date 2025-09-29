"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "About Us", href: "#about" },
  { name: "Partners", href: "/partner" }, // Added Partners link
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-fairgo-blue/20 bg-fairgo-dark-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/fairgo-logo.png"
            alt="FAIRGO Logo"
            width={100}
            height={30}
            className="h-auto w-auto"
            priority
          />
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-fairgo-blue hover:text-fairgo-neon transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button className="bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-2 shadow-lg hover:shadow-fairgo-neon/50 transition-all duration-300">
            Book a Ride
          </Button>
        </nav>
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6 text-fairgo-blue" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-fairgo-dark-background border-fairgo-blue/20">
            <div className="flex flex-col gap-4 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-fairgo-blue hover:text-fairgo-neon transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Button className="bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-2 shadow-lg hover:shadow-fairgo-neon/50 transition-all duration-300 mt-4">
                Book a Ride
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}