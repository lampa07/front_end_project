import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PatternsPage } from './PatternsPage';

afterEach(() => {
  cleanup();
});

describe('PatternsPage compound component demonstrations', () => {
  it('switches tab panels and toggles between enabled and disabled', async () => {
    const user = userEvent.setup();
    render(<PatternsPage />);

    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByRole('tabpanel', { name: 'Overview' })).toBeVisible();
    expect(screen.queryByRole('tabpanel', { name: 'Features' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Features' }));
    expect(screen.getByRole('tabpanel', { name: 'Features' })).toBeVisible();
    expect(screen.queryByRole('tabpanel', { name: 'Overview' })).not.toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: 'Toggle access' });
    const toggleRegion = within(toggleButton.parentElement);
    expect(toggleRegion.getByText('Disabled')).toBeInTheDocument();

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true');
    expect(toggleRegion.getByText('Enabled')).toBeInTheDocument();
    expect(toggleRegion.queryByText('Disabled')).not.toBeInTheDocument();
  });
});
