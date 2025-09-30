"use client";

import dynamic from 'next/dynamic';
import { supabase } from '@/integrations/supabase/client';
import { useSupabase } from '@/integrations/supabase/supabase-provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react'; // Removed useState for 'mounted'
import Image from 'next/image';
import Link from 'next/link';

// Dynamically import the AuthUIWrapper component with SSR disabled
const DynamicAuthUIWrapper = dynamic(
  () => import('@/components/auth-ui-wrapper').then((mod) => mod.AuthUIWrapper),
  { ssr: false, loading: () => <div className="text-gray-400">Loading authentication...</div> }
);

export default function AdminLoginPage() {
  const { session, isLoading: isSupabaseLoading } = useSupabase();
  const router = useRouter();
  // Removed [mounted, setMounted] state and its useEffect

  useEffect(() => {
    // The mounted state logic is no longer needed here as dynamic import with ssr:false handles it.
    // This useEffect now only handles redirection logic after Supabase session is loaded.
    if (!isSupabaseLoading && session) {
      const fetchUserRole = async () => {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();

        if (error) {
          console.error('Error fetching user role:', error);
          await supabase.auth.signOut();
          router.push('/admin/login');
          return;
        }

        if (profile?.role === 'admin') {
          router.push('/admin');
        } else {
          await supabase.auth.signOut();
          router.push('/admin/login?message=Unauthorized access');
        }
      };
      fetchUserRole();
    }
  }, [session, isSupabaseLoading, router]);

  // Show a loading state if Supabase is still initializing
  if (isSupabaseLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-fairgo-dark-background text-fairgo-neon">
        Loading...
      </div>
    );
  }

  const redirectUrl = process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/admin` : '/admin';

  return (
    <div className="flex items-center justify-center min-h-screen bg-fairgo-dark-background p-4">
      <div className="w-full max-w-md p-8 space-y-6 rounded-3xl
                      shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                      bg-fairgo-dark-background border border-fairgo-blue/20">
        <div className="flex flex-col items-center space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/fairgo-logo.png"
              alt="FAIRGO Logo"
              width={150}
              height={45}
              className="h-auto w-auto"
              priority
            />
          </Link>
          <h1 className="text-3xl font-bold text-fairgo-neon">Admin Login</h1>
          <p className="text-gray-400 text-center">Sign in to manage FairGo operations.</p>
        </div>
        {/* Render AuthUIWrapper only when Supabase is not loading */}
        {!isSupabaseLoading && (
          <DynamicAuthUIWrapper redirectTo={redirectUrl} />
        )}
      </div>
    </div>
  );
}