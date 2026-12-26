import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { UsersPage } from './UsersPage';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const users = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'leanne@example.com',
    phone: '1-770-736-8031',
    company: { name: 'Romaguera-Crona' },
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'ervin@example.com',
    phone: '010-692-6593',
    company: { name: 'Deckow-Crist' },
  },
  {
    id: 3,
    name: 'Leanne Reichert',
    username: 'Samantha',
    email: 'leanne.reichert@example.com',
    phone: '1-463-123-4447',
    company: { name: 'Deckow-Crist' },
  },
  {
    id: 4,
    name: 'Clementine Bauch',
    username: 'Samantha',
    email: 'clementine@example.com',
    phone: '1-463-123-4448',
    company: { name: 'Romaguera-Crona' },
  },
];

function renderUsersPage() {
  return render(
    <MemoryRouter>
      <UsersPage />
    </MemoryRouter>
  );
}

function successfulResponse(data) {
  return {
    ok: true,
    json: async () => data,
  };
}

describe('UsersPage', () => {
  it('shows a loading status while the users request is pending', async () => {
    let resolveRequest;
    const fetchMock = vi.fn((_url, { signal }) => new Promise((resolve, reject) => {
      resolveRequest = resolve;
      signal.addEventListener(
        'abort',
        () => reject(new DOMException('The operation was aborted.', 'AbortError')),
        { once: true }
      );
    }));
    vi.stubGlobal('fetch', fetchMock);

    renderUsersPage();

    expect(screen.getByRole('status')).toHaveTextContent('Users loading...');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://jsonplaceholder.typicode.com/users',
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    );

    resolveRequest(successfulResponse(users));
    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument();
  });

  it('renders users after a successful request', async () => {
    const fetchMock = vi.fn().mockResolvedValue(successfulResponse(users));
    vi.stubGlobal('fetch', fetchMock);

    renderUsersPage();

    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ervin Howell' })).toBeInTheDocument();
    expect(screen.getByText('4 users found')).toBeInTheDocument();
  });

  it('shows an error message when the request fails', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 503 });
    vi.stubGlobal('fetch', fetchMock);

    renderUsersPage();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load users. Request failed with status 503'
    );
    expect(screen.getByRole('button', { name: 'Retry Request' })).toBeInTheDocument();
  });

  it('retries a failed request and renders the users after success', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: false, status: 503 })
      .mockResolvedValueOnce(successfulResponse(users));
    vi.stubGlobal('fetch', fetchMock);

    renderUsersPage();

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Retry Request' }));

    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('filters users by name and company', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue(successfulResponse(users));
    vi.stubGlobal('fetch', fetchMock);

    renderUsersPage();

    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Leanne Reichert' })).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox', { name: 'Search by name' }), 'Leanne');
    expect(await screen.findByText('2 users found')).toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Company' }),
      'Romaguera-Crona'
    );

    expect(await screen.findByText('1 user found')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Leanne Reichert' })).not.toBeInTheDocument();
  });
});
