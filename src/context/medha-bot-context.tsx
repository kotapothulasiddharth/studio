
'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

interface MedhaBotContextType {
  isMedhaOpen: boolean;
  setMedhaOpen: (isOpen: boolean) => void;
}

const MedhaBotContext = createContext<MedhaBotContextType | undefined>(undefined);

export function MedhaBotProvider({ children }: { children: ReactNode }) {
  const [isMedhaOpen, setMedhaOpen] = useState(false);

  return (
    <MedhaBotContext.Provider value={{ isMedhaOpen, setMedhaOpen }}>
      {children}
    </MedhaBotContext.Provider>
  );
}

export function useMedhaBot() {
  const context = useContext(MedhaBotContext);
  if (context === undefined) {
    throw new Error('useMedhaBot must be used within a MedhaBotProvider');
  }
  return context;
}
