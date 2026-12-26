import { useState } from 'react';
import styles from './TaskManager.module.css';

export function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) return;

    onAddTask(trimmedTitle);
    setTitle('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.visuallyHidden} htmlFor="new-task">
        New task
      </label>
      <input
        id="new-task"
        className={styles.input}
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs to get done?"
        autoComplete="off"
      />
      <button className={styles.addButton} type="submit" disabled={!title.trim()}>
        <span aria-hidden="true">+</span>
        Add task
      </button>
    </form>
  );
}
