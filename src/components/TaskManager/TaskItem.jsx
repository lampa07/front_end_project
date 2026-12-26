import styles from './TaskManager.module.css';

export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={styles.taskItem}>
      <label className={styles.taskLabel}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as completed`}
        />
        <span className={task.completed ? styles.completedTask : undefined}>
          {task.title}
        </span>
      </label>
      <button
        className={styles.deleteButton}
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}
