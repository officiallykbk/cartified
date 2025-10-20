import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import LandingPage from './components/LandingPage';
import WalletConnect from './components/WalletConnect';
import { AnimatePresence } from 'framer-motion';
import FloatingActionButton from './components/FloatingActionButton';
import { useUI } from './contexts/UIContext';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const { isCartOpen, closeCart, isWalletModalOpen, closeWalletModal } = useUI();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {showLanding ? (
        <LandingPage setShowLanding={setShowLanding} />
      ) : (
        <>
          <Header />

          <main className="pt-16 md:pt-20 px-4 md:px-8 max-w-7xl mx-auto">
            <ProductGrid />
          </main>

          <FloatingActionButton />
        </>
      )}

      <AnimatePresence>{isCartOpen && <Cart onClose={closeCart} />}</AnimatePresence>

      <AnimatePresence>
        {isWalletModalOpen && <WalletConnect onClose={closeWalletModal} />}
      </AnimatePresence>

      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;