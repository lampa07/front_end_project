import { useId } from 'react';
import styles from './SearchBar.module.css';

export const SearchBar = ({ searchQuery, setSearchQuery }) => {
  const inputId = useId();

  return (
    <div className={styles.searchWrapper}>
      <label className={styles.visuallyHidden} htmlFor={inputId}>
        Search equipment
      </label>
      <input
        id={inputId}
        type="text"
        className={styles.searchInput}
        placeholder="Search by brand or model..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};