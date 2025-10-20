import React, { createContext, useContext, useState, useMemo } from 'react';

interface UIContextType {
  isCartOpen: boolean;
  isWalletModalOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openWalletModal: () => void;
  closeWalletModal: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openWalletModal = () => setIsWalletModalOpen(true);
  const closeWalletModal = () => setIsWalletModalOpen(false);

  const value = useMemo(() => ({
    isCartOpen,
    isWalletModalOpen,
    openCart,
    closeCart,
    openWalletModal,
    closeWalletModal,
  }), [isCartOpen, isWalletModalOpen]);

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};