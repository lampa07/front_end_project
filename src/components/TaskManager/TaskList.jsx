import { TaskItem } from './TaskItem';
import styles from './TaskManager.module.css';

export function TaskList({ tasks, onToggleTask, onDeleteTask, emptyMessage }) {
  if (tasks.length === 0) {
    return (
      <div className={styles.emptyState} role="status">
        <span className={styles.emptyIcon} aria-hidden="true">✓</span>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul className={styles.taskList} aria-label="Tasks">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
