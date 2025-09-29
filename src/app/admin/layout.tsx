"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Users, Settings, FileText, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useSupabase } from '@/integrations/supabase/supabase-provider';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface AdminNavLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const adminNavLinks: AdminNavLink[] = [
  { name: 'Dashboard', href: '/admin', icon: Home },
  { name: 'Applications', href: '/admin/applications', icon: FileText },
  { name: 'Site Settings', href: '/admin/settings', icon: Settings },
  // Add more admin links here as needed
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, isLoading } = useSupabase();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error('Failed to log out.');
      console.error('Logout error:', error);
    } else {
      toast.success('Logged out successfully!');
      router.push('/admin/login');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-fairgo-dark-background text-fairgo-neon">
        Loading admin dashboard...
      </div>
    );
  }

  if (!session) {
    // This case should ideally be handled by middleware, but as a fallback
    return (
      <div className="flex items-center justify-center min-h-screen bg-fairgo-dark-background text-red-500">
        Unauthorized. Redirecting to login...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-fairgo-dark-background text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-fairgo-dark-background border-r border-fairgo-blue/20 p-6 flex flex-col shadow-lg">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-fairgo-neon">Admin Panel</h2>
        </div>
        <nav className="flex-1 space-y-2">
          {adminNavLinks.map((link) => (
            <Link key={link.href} href={link.href} passHref>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start text-lg font-medium py-3 px-4 rounded-xl",
                  "hover:bg-fairgo-blue/20 hover:text-fairgo-neon transition-colors duration-200",
                  pathname === link.href
                    ? "bg-fairgo-blue/30 text-fairgo-neon shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]"
                    : "text-gray-300"
                )}
              >
                <link.icon className="mr-3 h-5 w-5" />
                {link.name}
              </Button>
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-6 border-t border-fairgo-blue/20">
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-lg font-medium py-3 px-4 rounded-xl
                       text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors duration-200"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}