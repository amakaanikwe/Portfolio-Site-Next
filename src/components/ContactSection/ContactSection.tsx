import ParallaxBackground from "@/components/ParallaxBackground/ParallaxBackground";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
    >
      <ParallaxBackground src="https://www.dropbox.com/s/iugm23ankc88e1e/landingImage_test2.jpg?raw=1" />
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className="eyebrow">Let&apos;s connect</p>
          <h2 id="contact-title">Contact</h2>
          <address className={styles.address}>
            <a
              className={styles.linkedinLink}
              href="https://www.linkedin.com/in/amaka-anikwe-63828333/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
            >
              in
            </a>
            <a
              className={styles.emailLink}
              href="mailto:amakaanikwe@gmail.com"
            >
              amakaanikwe@gmail.com
            </a>
          </address>
        </div>
      </div>
    </section>
  );
}
