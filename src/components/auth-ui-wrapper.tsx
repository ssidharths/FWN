"use client";

// @ts-ignore
import { Auth } from '@supabase/auth-ui-react';
// @ts-ignore
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
import React from 'react';

interface AuthUIWrapperProps {
  redirectTo: string;
}

export function AuthUIWrapper({ redirectTo }: AuthUIWrapperProps) {
  return (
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
              // Removed inputLabel as it's not a recognized property in ThemeSupa
              inputText: 'hsl(var(--white))',
            },
          },
        },
      }}
      theme="dark"
      providers={[]}
      redirectTo={redirectTo}
    />
  );
}