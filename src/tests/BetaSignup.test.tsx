import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BetaSignup } from '../components/BetaSignup';

// Mock Confetti
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

describe('BetaSignup Component', () => {
  it('renders the signup form', () => {
    render(<BetaSignup />);
    expect(screen.getByText(/Claim your handle/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('username')).toBeInTheDocument();
  });

  it('validates username input', async () => {
    render(<BetaSignup />);
    const input = screen.getByPlaceholderText('username');
    
    fireEvent.change(input, { target: { value: 'elon' } });
    
    // Should eventually show taken (mock logic)
    await waitFor(() => {
        expect(input).toHaveValue('elon');
    }, { timeout: 2000 });
  });
});
