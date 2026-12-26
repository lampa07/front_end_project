import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskFilter } from './TaskFilter';

afterEach(() => {
  cleanup();
});

describe('TaskFilter', () => {
  it('displays all three filter buttons', () => {
    render(<TaskFilter filter="all" onFilterChange={() => {}} />);

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Active' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Completed' })).toBeInTheDocument();
  });

  it('calls the callback with "all" when All is clicked', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();
    render(<TaskFilter filter="active" onFilterChange={onFilterChange} />);

    await user.click(screen.getByRole('button', { name: 'All' }));

    expect(onFilterChange).toHaveBeenCalledOnce();
    expect(onFilterChange).toHaveBeenCalledWith('all');
  });

  it('calls the callback with "active" when Active is clicked', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();
    render(<TaskFilter filter="all" onFilterChange={onFilterChange} />);

    await user.click(screen.getByRole('button', { name: 'Active' }));

    expect(onFilterChange).toHaveBeenCalledOnce();
    expect(onFilterChange).toHaveBeenCalledWith('active');
  });

  it('calls the callback with "completed" when Completed is clicked', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();
    render(<TaskFilter filter="all" onFilterChange={onFilterChange} />);

    await user.click(screen.getByRole('button', { name: 'Completed' }));

    expect(onFilterChange).toHaveBeenCalledOnce();
    expect(onFilterChange).toHaveBeenCalledWith('completed');
  });

  it('marks the selected filter with aria-pressed', () => {
    render(<TaskFilter filter="active" onFilterChange={() => {}} />);

    expect(screen.getByRole('button', { name: 'Active' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Completed' })).toHaveAttribute('aria-pressed', 'false');
  });
});
