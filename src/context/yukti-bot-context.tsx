
'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

interface YuktiBotContextType {
  isYuktiOpen: boolean;
  setYuktiOpen: (isOpen: boolean) => void;
}

const YuktiBotContext = createContext<YuktiBotContextType | undefined>(undefined);

export function YuktiBotProvider({ children }: { children: ReactNode }) {
  const [isYuktiOpen, setYuktiOpen] = useState(false);

  return (
    <YuktiBotContext.Provider value={{ isYuktiOpen, setYuktiOpen }}>
      {children}
    </YuktiBotContext.Provider>
  );
}

export function useYuktiBot() {
  const context = useContext(YuktiBotContext);
  if (context === undefined) {
    throw new Error('useYuktiBot must be used within a YuktiBotProvider');
  }
  return context;
}
