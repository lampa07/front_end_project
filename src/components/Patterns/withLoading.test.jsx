import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { withLoading } from './withLoading';

afterEach(() => {
  cleanup();
});

function EquipmentSummary({ name, count }) {
  return <p>{name}: {count} items</p>;
}

const EquipmentSummaryWithLoading = withLoading(EquipmentSummary);

describe('withLoading', () => {
  it('shows loading and then forwards remaining props to the wrapped component', () => {
    const { rerender } = render(
      <EquipmentSummaryWithLoading isLoading name="Available equipment" count={3} />
    );

    expect(screen.getByRole('status')).toHaveTextContent('Loading...');
    expect(screen.queryByText('Available equipment: 3 items')).not.toBeInTheDocument();

    rerender(
      <EquipmentSummaryWithLoading isLoading={false} name="Available equipment" count={3} />
    );

    expect(screen.getByText('Available equipment: 3 items')).toBeInTheDocument();
    expect(EquipmentSummaryWithLoading.displayName).toBe(
      'WithLoading(EquipmentSummary)'
    );
  });
});
