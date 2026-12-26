import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { useCart } from '../context/useContexts';
import { BookingsPage } from '../pages/Pages';
import { formatTenge } from '../utils/formatTenge';

vi.mock('../context/useContexts', () => ({
  useAuth: vi.fn(),
  useCart: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('BookingsPage', () => {
  it('uses quantity and rental days for each row total', () => {
    useCart.mockReturnValue({
      cartItems: [{
        id: 101,
        cartItemId: '101:900:3',
        title: 'Gaming laptop',
        imageUrl: '',
        quantity: 2,
        rentalDays: 3,
        bookingPricePerDay: 900,
        pricePerDay: 1000,
      }],
      totalPrice: 5400,
      clearCart: vi.fn(),
      removeFromCart: vi.fn(),
    });

    render(<MemoryRouter><BookingsPage /></MemoryRouter>);

    expect(screen.getByText(/2 × 3 day\(s\)/)).toBeInTheDocument();
    expect(screen.getAllByText(formatTenge(5400))).toHaveLength(2);
  });

  it('removes items using their cart item ID or equipment ID fallback', () => {
    const removeFromCart = vi.fn();
    useCart.mockReturnValue({
      cartItems: [
        {
          id: 101,
          cartItemId: '101:900:3',
          title: 'Gaming laptop',
          imageUrl: '',
          quantity: 1,
          rentalDays: 3,
          bookingPricePerDay: 900,
        },
        {
          id: 202,
          title: 'Gaming monitor',
          imageUrl: '',
          quantity: 1,
          rentalDays: 1,
          price: 500,
        },
      ],
      totalPrice: 3200,
      clearCart: vi.fn(),
      removeFromCart,
    });

    render(<MemoryRouter><BookingsPage /></MemoryRouter>);

    const removeButtons = screen.getAllByRole('button', { name: 'Remove' });
    fireEvent.click(removeButtons[0]);
    fireEvent.click(removeButtons[1]);

    expect(screen.getByText(formatTenge(2700))).toBeInTheDocument();
    expect(screen.getByText(formatTenge(500))).toBeInTheDocument();
    expect(screen.getByText(formatTenge(3200))).toBeInTheDocument();
    expect(removeFromCart).toHaveBeenNthCalledWith(1, '101:900:3');
    expect(removeFromCart).toHaveBeenNthCalledWith(2, 202);
  });
});
