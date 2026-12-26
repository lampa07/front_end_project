import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TasksPage } from './TasksPage';

afterEach(() => {
  cleanup();
});

async function addTask(user, title) {
  await user.type(screen.getByRole('textbox', { name: 'New task' }), title);
  await user.click(screen.getByRole('button', { name: 'Add task' }));
}

describe('TasksPage', () => {
  it('lets the user add, complete, filter, and delete a task', async () => {
    const user = userEvent.setup();
    const taskTitle = 'Submit lab assignment';
    render(<TasksPage />);

    expect(screen.getByRole('heading', { name: 'Task Manager' })).toBeInTheDocument();

    await addTask(user, taskTitle);
    expect(screen.getByText(taskTitle)).toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox', {
      name: `Mark "${taskTitle}" as completed`,
    });
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByText(taskTitle)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: `Delete "${taskTitle}"` }));
    expect(screen.queryByText(taskTitle)).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'No tasks yet. Add your first task to get started.'
    );
  });

  it('shows only tasks matching the Active and Completed filters', async () => {
    const user = userEvent.setup();
    const activeTask = 'Finish presentation';
    const completedTask = 'Prepare dinner';
    render(<TasksPage />);

    await addTask(user, activeTask);
    await addTask(user, completedTask);
    await user.click(screen.getByRole('checkbox', {
      name: `Mark "${completedTask}" as completed`,
    }));

    await user.click(screen.getByRole('button', { name: 'Active' }));
    let taskList = within(screen.getByRole('list', { name: 'Tasks' }));
    expect(taskList.getByText(activeTask)).toBeInTheDocument();
    expect(taskList.queryByText(completedTask)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Completed' }));
    taskList = within(screen.getByRole('list', { name: 'Tasks' }));
    expect(taskList.getByText(completedTask)).toBeInTheDocument();
    expect(taskList.queryByText(activeTask)).not.toBeInTheDocument();
  });
});
