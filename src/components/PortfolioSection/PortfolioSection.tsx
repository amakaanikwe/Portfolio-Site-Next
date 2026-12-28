import Image from "next/image";
import ParallaxBackground from "@/components/ParallaxBackground/ParallaxBackground";
import { projects } from "@/data/portfolio";
import styles from "./PortfolioSection.module.css";

export default function PortfolioSection() {
  return (
    <>
      <header
        className={styles.banner}
        id="portfolio"
        aria-labelledby="portfolio-title"
      >
        <ParallaxBackground src="https://www.dropbox.com/s/13fxofnyu4x7c42/bandw_city.jpg?raw=1" />
        <h2 id="portfolio-title">Portfolio</h2>
      </header>
      <section className={styles.projects} aria-label="Selected projects">
        <div className={styles.inner}>
          <div className={styles.grid}>
            {projects.map((project) => (
              <article className={styles.card} key={project.name}>
                <a
                  className={styles.imageLink}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} live demo (opens in a new tab)`}
                >
                  <Image
                    className={styles.image}
                    src={project.image}
                    alt={project.imageAlt}
                    width={640}
                    height={420}
                    sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                    unoptimized
                  />
                </a>
                <div className={styles.body}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className={styles.highlights}>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.actions}>
                  <a
                    className={styles.sourceLink}
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Source code for ${project.name} (opens in a new tab)`}
                  >
                    <span className="visually-hidden">Source code</span>
                  </a>
                  <a
                    className={styles.liveLink}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Live project ${project.name} (opens in a new tab)`}
                  >
                    <span className="visually-hidden">Live project</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
