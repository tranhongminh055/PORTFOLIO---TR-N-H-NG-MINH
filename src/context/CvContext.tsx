import { createContext, ReactNode, useContext, useState } from 'react';

interface CvContextValue {
  isCvOpen: boolean;
  openCv: () => void;
  closeCv: () => void;
}

const CvContext = createContext<CvContextValue | undefined>(undefined);

export function CvProvider({ children }: { children: ReactNode }) {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <CvContext.Provider
      value={{
        isCvOpen,
        openCv: () => setIsCvOpen(true),
        closeCv: () => setIsCvOpen(false),
      }}
    >
      {children}
    </CvContext.Provider>
  );
}

export function useCv() {
  const ctx = useContext(CvContext);
  if (!ctx) {
    throw new Error('useCv must be used within CvProvider');
  }
  return ctx;
}

