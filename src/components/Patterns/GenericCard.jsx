import styles from './GenericCard.module.css';

export function GenericCard({ title, description, children }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      <div className={styles.body}>{children}</div>
    </article>
  );
}
