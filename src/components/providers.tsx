
'use client';

import { ThemeProvider } from '@/components/theme-provider';
import { FirebaseClientProvider } from '@/firebase';
import { MedhaBotProvider } from '@/context/medha-bot-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <FirebaseClientProvider>
        <MedhaBotProvider>
          {children}
        </MedhaBotProvider>
      </FirebaseClientProvider>
    </ThemeProvider>
  );
}
