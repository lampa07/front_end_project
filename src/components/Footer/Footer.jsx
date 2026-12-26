import styles from './Footer.module.css';

export const Footer = ({ copyrightText }) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>
          <strong>GearRent</strong>
          <p>Gaming equipment rentals for your next great session.</p>
        </div>
        <div className={styles.socialLinks}>
          <span className={styles.footerLabel}>Project repository</span>
          <a className="page-button" href="https://github.com/lampa07/front_end_project" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p className={styles.copyright}>{copyrightText}</p>
      </div>
    </footer>
  );
};