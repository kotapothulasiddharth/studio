'use client';

import { ThemeProvider } from '@/components/theme-provider';
import { ClientOnly } from './client-only';
import { FirebaseClientProvider } from '@/firebase';
import { MedhaBotProvider } from '@/context/medha-bot-context';
import { YuktiBotProvider } from '@/context/yukti-bot-context';
import { BotProvider } from './bot/bot-provider';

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
          <YuktiBotProvider>
            <MedhaBotProvider>
              {children}
              <BotProvider />
            </MedhaBotProvider>
          </YuktiBotProvider>
        </FirebaseClientProvider>
      </ClientOnly>
    </ThemeProvider>
  );
}
