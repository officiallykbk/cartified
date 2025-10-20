import { Toaster } from 'react-hot-toast';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Cart from './components/Cart';
import WalletConnect from './components/WalletConnect';
import { AnimatePresence } from 'framer-motion';
import FloatingActionButton from './components/FloatingActionButton';
import { useUI } from './contexts/UIContext';

function App() {
  const { isCartOpen, closeCart, isWalletModalOpen, closeWalletModal } = useUI();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {!isLandingPage && <Header />}

      <AnimatePresence mode="wait">
        <main
          key={location.pathname}
          className={!isLandingPage ? 'pt-16 md:pt-20 px-4 md:px-8 max-w-7xl mx-auto' : ''}
        >
          <Outlet />
        </main>
      </AnimatePresence>

      {!isLandingPage && <FloatingActionButton />}

      <AnimatePresence>{isCartOpen && <Cart onClose={closeCart} />}</AnimatePresence>

      <AnimatePresence>
        {isWalletModalOpen && <WalletConnect onClose={closeWalletModal} />}
      </AnimatePresence>

      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;