import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskForm } from './TaskForm';

afterEach(() => {
  cleanup();
});

describe('TaskForm', () => {
  it('renders the task form', () => {
    render(<TaskForm onAddTask={() => {}} />);

    expect(screen.getByRole('textbox', { name: 'New task' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add task' })).toBeInTheDocument();
  });

  it('lets the user enter a task title', async () => {
    const user = userEvent.setup();
    render(<TaskForm onAddTask={() => {}} />);
    const input = screen.getByRole('textbox', { name: 'New task' });

    await user.type(input, 'Plan a trip');

    expect(input).toHaveValue('Plan a trip');
  });

  it('adds the trimmed task title when the form is submitted', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);

    await user.type(screen.getByRole('textbox', { name: 'New task' }), '  Finish report  ');
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(onAddTask).toHaveBeenCalledOnce();
    expect(onAddTask).toHaveBeenCalledWith('Finish report');
  });

  it('clears the input after adding a task', async () => {
    const user = userEvent.setup();
    render(<TaskForm onAddTask={() => {}} />);
    const input = screen.getByRole('textbox', { name: 'New task' });

    await user.type(input, 'Read a book');
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(input).toHaveValue('');
  });

  it('does not add a blank task', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);
    const input = screen.getByRole('textbox', { name: 'New task' });
    const submitButton = screen.getByRole('button', { name: 'Add task' });

    await user.type(input, '   ');
    expect(submitButton).toBeDisabled();
    await user.click(submitButton);

    expect(onAddTask).not.toHaveBeenCalled();
  });
});
