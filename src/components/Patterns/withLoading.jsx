import styles from './withLoading.module.css';

export function withLoading(WrappedComponent) {
  const wrappedName = WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLoading({ isLoading, ...props }) {
    if (isLoading === true) {
      return (
        <p className={styles.message} role="status">
          Loading...
        </p>
      );
    }

    return <WrappedComponent {...props} />;
  }

  WithLoading.displayName = `WithLoading(${wrappedName})`;
  return WithLoading;
}
