import { createContext, useContext, useState, ReactNode } from "react";

interface AppModalContextType {
  isOpen: boolean;
  selectedService: string | null;
  openDownloadModal: (serviceName?: string) => void;
  closeDownloadModal: () => void;
}

const AppModalContext = createContext<AppModalContextType | undefined>(undefined);

export function AppModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const openDownloadModal = (serviceName?: string) => {
    setSelectedService(serviceName || null);
    setIsOpen(true);
  };

  const closeDownloadModal = () => {
    setIsOpen(false);
    setSelectedService(null);
  };

  return (
    <AppModalContext.Provider value={{ isOpen, selectedService, openDownloadModal, closeDownloadModal }}>
      {children}
    </AppModalContext.Provider>
  );
}

export function useAppModal() {
  const ctx = useContext(AppModalContext);
  if (!ctx) throw new Error("useAppModal must be used within AppModalProvider");
  return ctx;
}

