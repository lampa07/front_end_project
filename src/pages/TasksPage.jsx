import { useState } from 'react';
import { TaskFilter } from '../components/TaskManager/TaskFilter';
import { TaskForm } from '../components/TaskManager/TaskForm';
import { TaskList } from '../components/TaskManager/TaskList';
import styles from './TasksPage.module.css';

export function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [nextTaskId, setNextTaskId] = useState(1);

  const addTask = (title) => {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: nextTaskId, title, completed: false },
    ]);
    setNextTaskId((currentId) => currentId + 1);
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const activeTaskCount = tasks.filter((task) => !task.completed).length;
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const emptyMessage = tasks.length === 0
    ? 'No tasks yet. Add your first task to get started.'
    : filter === 'active'
      ? 'No active tasks. You are all caught up!'
      : 'No completed tasks yet.';

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>MAKE ROOM FOR WHAT MATTERS</p>
          <h1>Task Manager</h1>
          <p className={styles.intro}>
            Capture your next steps, stay focused, and celebrate every task you complete.
          </p>
        </header>

        <section className={styles.board} aria-labelledby="task-board-title">
          <div className={styles.boardHeader}>
            <div>
              <h2 id="task-board-title">Your tasks</h2>
              <p>One step at a time.</p>
            </div>
            <p className={styles.activeCount} aria-live="polite">
              <span className={styles.activeCountNumber}>{activeTaskCount}</span>
              <span>{activeTaskCount === 1 ? 'active task' : 'active tasks'}</span>
            </p>
          </div>

          <TaskForm onAddTask={addTask} />
          <TaskFilter filter={filter} onFilterChange={setFilter} />
          <TaskList
            tasks={visibleTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            emptyMessage={emptyMessage}
          />
        </section>
      </div>
    </main>
  );
}
