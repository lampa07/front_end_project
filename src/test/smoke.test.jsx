import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

function SmokeComponent() {
  return <p>GearRent smoke test</p>;
}

describe('smoke test', () => {
  it('renders the component text', () => {
    render(<SmokeComponent />);

    expect(screen.getByText('GearRent smoke test')).toBeInTheDocument();
  });
});
