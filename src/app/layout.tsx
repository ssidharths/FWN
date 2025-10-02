import type { Metadata } from "next";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { SupabaseProvider } from "@/integrations/supabase/supabase-provider"; // Import SupabaseProvider

const geistSans = GeistSans;
const geistMono = GeistMono;

export const metadata: Metadata = {
  title: "FAIRGO - AI-Powered Ride-Fetching",
  description: "The world’s first AI-powered ride-fetching platform that uses intelligent voice calling to book rides instantly.",
  manifest: "/manifest.json", // Link to the web app manifest
  themeColor: "#2563EB", // Define theme color for PWA
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "FAIRGO",
  },
  icons: {
    apple: "/fairgo-logo.png", // Apple touch icon
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-fairgo-dark-background`}
      >
        <SupabaseProvider>
          {children}
        </SupabaseProvider>
        <Toaster />
      </body>
    </html>
  );
}