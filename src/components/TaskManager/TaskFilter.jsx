import styles from './TaskManager.module.css';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TaskFilter({ filter, onFilterChange }) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter tasks">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          className={filter === value ? styles.selectedFilter : styles.filterButton}
          type="button"
          aria-pressed={filter === value}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
