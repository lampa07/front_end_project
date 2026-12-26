import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { DataLoader } from './DataLoader';

afterEach(() => {
  cleanup();
});

describe('DataLoader', () => {
  it('renders data returned by loadData through the render prop', async () => {
    const equipment = ['Gaming headset', 'Wireless mouse'];
    const loadData = vi.fn().mockResolvedValue(equipment);
    const renderData = vi.fn((items) => <p>{items.join(', ')}</p>);

    render(<DataLoader loadData={loadData} render={renderData} />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading...');
    expect(await screen.findByText('Gaming headset, Wireless mouse')).toBeInTheDocument();
    expect(loadData).toHaveBeenCalledTimes(1);
    expect(renderData).toHaveBeenCalledWith(equipment);
  });

  it('renders an error message when loadData rejects', async () => {
    const loadData = vi.fn().mockRejectedValue(new Error('Request failed'));

    render(<DataLoader loadData={loadData} render={() => <p>Loaded</p>} />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error loading data: Request failed'
    );
  });
});
