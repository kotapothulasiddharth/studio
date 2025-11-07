'use client';

import { ThemeProvider } from '@/components/theme-provider';
import { ClientOnly } from './client-only';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <ClientOnly>
        {children}
      </ClientOnly>
    </ThemeProvider>
  );
}
