import { useEffect, useState } from 'react';
import styles from './DataLoader.module.css';

export function DataLoader({ loadData, render }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dataSource, setDataSource] = useState(() => loadData);

  useEffect(() => {
    let isActive = true;

    async function load() {
      try {
        const result = await loadData();
        if (!isActive) return;

        setData(result);
        setError(null);
      } catch (loadError) {
        if (!isActive) return;

        setError(loadError);
      }

      if (isActive) {
        setDataSource(() => loadData);
        setLoading(false);
      }
    }

    load();

    return () => {
      isActive = false;
    };
  }, [loadData]);

  if (loading || dataSource !== loadData) {
    return <p className={styles.message} role="status">Loading...</p>;
  }

  if (error) {
    const message = error instanceof Error ? error.message : String(error);
    return (
      <p className={styles.error} role="alert">
        Error loading data: {message}
      </p>
    );
  }

  return render(data);
}
