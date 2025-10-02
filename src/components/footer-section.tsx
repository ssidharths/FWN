"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const footerNavLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "About Us", href: "#about" },
  { name: "Partners", href: "/partner" }, // Added Partners link
  { name: "Contact", href: "#contact" },
  { name: "Privacy Policy", href: "#privacy" },
  { name: "Terms of Service", href: "#terms" },
];

export function FooterSection() {
  return (
    <footer className="w-full py-12 md:py-16 bg-fairgo-dark-background text-white px-4 md:px-6 border-t border-fairgo-blue/20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start space-y-4">
          <Link href="/" className="flex items-center gap-2 mb-2">
            <Image
              src="/fairgo-logo.png"
              alt="FAIRGO Logo"
              width={120}
              height={35}
              className="h-auto w-auto"
              priority
            />
          </Link>
          <p className="text-gray-400 max-w-xs">
            The future of mobility, powered by AI. Book rides instantly with intelligent voice calling.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-fairgo-neon mb-4">Quick Links</h3>
          <nav className="flex flex-col space-y-2">
            {footerNavLinks.slice(0, 5).map((link) => ( // Adjusted slice to include new link
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-fairgo-blue transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-fairgo-neon mb-4">Legal</h3>
          <nav className="flex flex-col space-y-2">
            {footerNavLinks.slice(5).map((link) => ( // Adjusted slice
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-fairgo-blue transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-fairgo-neon mb-4">Connect With Us</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <Link href="https://facebook.com/fairgoride" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-fairgo-blue transition-colors">
              <Facebook className="h-6 w-6" />
            </Link>
            <Link href="https://twitter.com/fairgoride" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-fairgo-blue transition-colors">
              <Twitter className="h-6 w-6" />
            </Link>
            <Link href="https://instagram.com/fairgoai" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-fairgo-blue transition-colors">
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="https://linkedin.com/company/fairgoride" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-fairgo-blue transition-colors">
              <Linkedin className="h-6 w-6" />
            </Link>
          </div>
          <p className="text-gray-400 pt-4">
            &copy; {new Date().getFullYear()} FAIRGO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}