import ContactForm from "@/components/ContactForm/ContactForm";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className="eyebrow">Let&apos;s connect</p>
          <h2 id="contact-title">Contact</h2>
          <p className={styles.description}>
            Have a project or opportunity in mind? Send a note and I&apos;ll be
            glad to hear from you.
          </p>
          <address className={styles.address}>
            <span>New York, NY</span>
            <a href="mailto:amakaanikwe@gmail.com">amakaanikwe@gmail.com</a>
          </address>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
