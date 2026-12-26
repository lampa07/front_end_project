import styles from './PatternButton.module.css';

export function PatternButton({
  variant = 'primary',
  onClick,
  disabled = false,
  children,
}) {
  const variantClass = styles[variant] || styles.primary;

  return (
    <button
      className={`${styles.button} ${variantClass}`}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
