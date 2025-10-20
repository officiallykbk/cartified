import { LoyaltyProvider } from '../contexts/LoyaltyContext';
import { CartProvider } from '../contexts/CartContext';
import { UIProvider } from '../contexts/UIContext';
import Web3Provider from './Web3Provider';

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Web3Provider>
      <CartProvider>
        <LoyaltyProvider>
          <UIProvider>{children}</UIProvider>
        </LoyaltyProvider>
      </CartProvider>
    </Web3Provider>
  );
}