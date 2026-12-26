import { useId } from 'react';
import styles from './SortDropdown.module.css';

export const SortDropdown = ({ sortBy, setSortBy }) => {
  const selectId = useId();

  return (
    <div className={styles.sortWrapper}>
      <label className={styles.sortLabel} htmlFor={selectId}>Sort by:</label>
      <select
        id={selectId}
        className={styles.sortSelect}
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>
    </div>
  );
};