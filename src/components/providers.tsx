'use client';

import { ThemeProvider } from '@/components/theme-provider';
import { ClientOnly } from './client-only';
import { FirebaseClientProvider } from '@/firebase';
import { MedhaBotProvider } from '@/context/medha-bot-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <ClientOnly>
        <FirebaseClientProvider>
          <MedhaBotProvider>
            {children}
          </MedhaBotProvider>
        </FirebaseClientProvider>
      </ClientOnly>
    </ThemeProvider>
  );
}
