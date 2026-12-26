import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskItem } from './TaskItem';

afterEach(() => {
  cleanup();
});

function renderTaskItem(task, onToggle = vi.fn(), onDelete = vi.fn()) {
  render(
    <ul>
      <TaskItem task={task} onToggle={onToggle} onDelete={onDelete} />
    </ul>
  );

  return { onToggle, onDelete };
}

describe('TaskItem', () => {
  const task = { id: 42, title: 'Review the test plan', completed: false };

  it('displays the task title', () => {
    renderTaskItem(task);

    expect(screen.getByText('Review the test plan')).toBeInTheDocument();
  });

  it('shows an unchecked checkbox for an active task', () => {
    renderTaskItem(task);

    expect(
      screen.getByRole('checkbox', { name: 'Mark "Review the test plan" as completed' })
    ).not.toBeChecked();
  });

  it('shows a checked checkbox for a completed task', () => {
    renderTaskItem({ ...task, completed: true });

    expect(
      screen.getByRole('checkbox', { name: 'Mark "Review the test plan" as completed' })
    ).toBeChecked();
  });

  it('calls onToggle with the task id when the checkbox is clicked', async () => {
    const user = userEvent.setup();
    const { onToggle } = renderTaskItem(task);

    await user.click(
      screen.getByRole('checkbox', { name: 'Mark "Review the test plan" as completed' })
    );

    expect(onToggle).toHaveBeenCalledOnce();
    expect(onToggle).toHaveBeenCalledWith(42);
  });

  it('calls onDelete with the task id when the delete button is clicked', async () => {
    const user = userEvent.setup();
    const { onDelete } = renderTaskItem(task);

    await user.click(screen.getByRole('button', { name: 'Delete "Review the test plan"' }));

    expect(onDelete).toHaveBeenCalledOnce();
    expect(onDelete).toHaveBeenCalledWith(42);
  });
});
