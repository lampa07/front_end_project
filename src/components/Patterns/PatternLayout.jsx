import styles from './PatternLayout.module.css';

export function PatternLayout({ header, sidebar, children, footer }) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>{header}</header>
      <div className={styles.body}>
        <aside className={styles.sidebar}>{sidebar}</aside>
        <div className={styles.content}>{children}</div>
      </div>
      <footer className={styles.footer}>{footer}</footer>
    </div>
  );
}
