import { LoyaltyProvider } from '../contexts/LoyaltyContext';
import { CartProvider } from '../contexts/CartContext';
import Web3Provider from './Web3Provider';

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Web3Provider>
      <CartProvider>
        <LoyaltyProvider>{children}</LoyaltyProvider>
      </CartProvider>
    </Web3Provider>
  );
}