import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <a className={styles.topLink} href="#landing" aria-label="Back to top">
        <span aria-hidden="true">↑</span>
      </a>
      <a
        className={styles.socialLink}
        href="https://www.linkedin.com/in/amaka-anikwe-63828333/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
      >
        LinkedIn
      </a>
      <p>© {new Date().getFullYear()} Amaka Anikwe</p>
    </footer>
  );
}
