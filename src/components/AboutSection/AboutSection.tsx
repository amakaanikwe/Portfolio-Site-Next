import styles from "./AboutSection.module.css";

export default function AboutSection() {
  return (
    <section
      className={styles.section}
      id="about"
      aria-labelledby="about-title"
    >
      <div className={styles.card}>
        <h2 id="about-title">About Me</h2>
        <p className={styles.story}>
          My coding journey started when I realized I wanted a career that would
          challenge me, provide problems to solve, and give me the ability to
          constantly improve. I also wanted to work with like-minded people in
          an environment where we could solve problems on our own or
          collectively. I am excited to keep improving, learn new skills, and
          continue growing.
        </p>
      </div>
    </section>
  );
}
