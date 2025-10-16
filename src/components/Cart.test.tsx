import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Cart from './Cart';
import { useCart } from '../hooks/useCart';
import { useWallet } from '../hooks/useWallet';

vi.mock('../hooks/useCart', () => ({
  useCart: () => ({
    cartItems: [{ id: 1, name: 'Test Item', price: 10, quantity: 1, image: '' }],
    removeFromCart: vi.fn(),
    updateQuantity: vi.fn(),
    clearCart: vi.fn(),
  }),
}));

const mockConnect = vi.fn(() => Promise.resolve());

vi.mock('../hooks/useWallet', () => ({
  useWallet: () => ({
    isConnected: false,
    connect: mockConnect,
  }),
}));

describe('Cart', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should call connect when checkout is clicked and user is not connected', async () => {
    render(<Cart onClose={() => {}} />);

    const checkoutButton = screen.getByText(/Connect Wallet to Checkout/i);
    fireEvent.click(checkoutButton);

    await waitFor(() => {
      expect(mockConnect).toHaveBeenCalled();
    });
  });
});