import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <a className={styles.topLink} href="#landing" aria-label="Back to top">
        <span className={styles.topIcon} aria-hidden="true" />
      </a>
      <p>© {new Date().getFullYear()} Amaka Anikwe</p>
    </footer>
  );
}
