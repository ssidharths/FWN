"use client";

// @ts-ignore
import { Auth } from '@supabase/auth-ui-react';
// @ts-ignore
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
import { useSupabase } from '@/integrations/supabase/supabase-provider';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function AdminLoginPage() {
  const { session, isLoading: isSupabaseLoading } = useSupabase(); // Renamed isLoading to isSupabaseLoading
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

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

  // Show a loading state if Supabase is still initializing or if the component hasn't mounted yet
  if (isSupabaseLoading || !mounted) {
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
        {/* Render Auth component only when mounted and Supabase is not loading */}
        {mounted && !isSupabaseLoading && (
          <Auth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: 'hsl(var(--fairgo-blue))',
                    brandAccent: 'hsl(var(--fairgo-neon))',
                    inputBackground: 'hsl(var(--fairgo-dark-background))',
                    inputBorder: 'hsl(var(--fairgo-blue) / 0.3)',
                    inputLabel: 'hsl(var(--gray-300))',
                    inputText: 'hsl(var(--white))',
                  },
                },
              },
            }}
            theme="dark"
            providers={[]}
            redirectTo={redirectUrl}
          />
        )}
      </div>
    </div>
  );
}