import { createContext, useContext, useState, ReactNode } from "react";

interface AppModalContextType {
  isOpen: boolean;
  lead: string;
  selectedService: string | null;
  openDownloadModal: (serviceName?: string, contact?: string) => void;
  closeDownloadModal: () => void;
}

const AppModalContext = createContext<AppModalContextType | undefined>(undefined);

export function AppModalProvider({ children }: { children: ReactNode }) {
  const [lead, setLead] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const openDownloadModal = (serviceName?: string, contact?: string) => {
    setLead(contact || "");
    setSelectedService(serviceName || null);
    setIsOpen(true);
  };

  const closeDownloadModal = () => {
    setIsOpen(false);
    setSelectedService(null);
  };

  return (
    <AppModalContext.Provider
      value={{ lead, isOpen, selectedService, openDownloadModal, closeDownloadModal }}
    >
      {children}
    </AppModalContext.Provider>
  );
}

export function useAppModal() {
  const ctx = useContext(AppModalContext);
  if (!ctx) throw new Error("useAppModal must be used within AppModalProvider");
  return ctx;
}
