
'use client';

import { usePathname } from 'next/navigation';
import { YuktiBot } from './yukti-bot';
import { MedhaBot } from './medha-bot';
import { useEffect, useState } from 'react';

export function BotProvider() {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || pathname.startsWith('/login') || pathname.startsWith('/register')) {
    return null;
  }

  // MedhaBot now manages its own trigger (the "Support" button)
  // We still render it here so it can be part of the React tree and manage its state.
  return (
    <>
      <YuktiBot />
      <MedhaBot />
    </>
  );
}
