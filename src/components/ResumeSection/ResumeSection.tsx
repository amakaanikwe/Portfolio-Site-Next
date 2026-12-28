"use client";

import { useEffect, useRef, useState } from "react";
import { resumeProfile } from "@/data/portfolio";
import styles from "./ResumeSection.module.css";

export default function ResumeSection() {
  const [expanded, setExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const measureContent = () => {
      const nextHeight = content.scrollHeight + 2;
      if (nextHeight > 2) {
        setContentHeight((currentHeight) =>
          currentHeight === nextHeight ? currentHeight : nextHeight,
        );
      }
    };

    measureContent();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measureContent);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={styles.section}
      id="resume"
      aria-labelledby="resume-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="resume-title">Resume</h2>
          <a
            className={styles.downloadLink}
            href="/resume.pdf"
            download="Amaka-Anikwe-Resume.pdf"
            aria-label="Download resume as PDF"
            title="Download resume as PDF"
          >
            <span className="visually-hidden">Download resume as PDF</span>
          </a>
        </div>
        <div
          className={`${styles.resume} ${expanded ? styles.expanded : ""}`}
          style={{
            height:
              contentHeight === null
                ? undefined
                : `${expanded ? contentHeight : Math.ceil(contentHeight / 2)}px`,
          }}
        >
          <div
            className={styles.resumeContent}
            id="resume-content"
            ref={contentRef}
          >
            <div className={styles.intro}>
              <p className={styles.eyebrow}>{resumeProfile.role}</p>
              <h3>{resumeProfile.name}</h3>
              <p className={styles.location}>{resumeProfile.location}</p>
              <p className={styles.summary}>{resumeProfile.summary}</p>
              <a
                className={styles.profileLink}
                href={resumeProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="View LinkedIn profile (opens in a new tab)"
              >
                View LinkedIn profile
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <section
                className={styles.detailSection}
                aria-labelledby="certifications-title"
              >
                <h4 id="certifications-title">Certifications &amp; Training</h4>
                <ul className={styles.certificationList}>
                  {resumeProfile.certifications.map((certification) => (
                    <li key={certification.name}>
                      <a
                        href={certification.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${certification.name} (opens in a new tab)`}
                      >
                        {certification.name}
                        <span className="visually-hidden">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </a>
                      <span>
                        {certification.issuer} · {certification.issued}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className={styles.details}>
              <section
                className={styles.detailSection}
                aria-labelledby="experience-title"
              >
                <h4 id="experience-title">Experience</h4>
                {resumeProfile.experience.map((item) => (
                  <article
                    className={styles.experience}
                    key={`${item.title}-${item.organization}`}
                  >
                    <h5>{item.title}</h5>
                    <p className={styles.experienceOrganization}>
                      {item.organization}
                      {item.employmentType && ` · ${item.employmentType}`}
                    </p>
                    <p className={styles.experienceMeta}>
                      {item.period} · {item.duration}
                      {item.location && ` · ${item.location}`}
                    </p>
                    <ul className={styles.experienceDetails}>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </section>
            </div>
          </div>

          <div className={styles.toggleBar}>
            <button
              className={styles.toggle}
              type="button"
              aria-controls="resume-content"
              aria-expanded={expanded}
              aria-label={expanded ? "Show less resume" : "Show full resume"}
              onClick={() => setExpanded((isExpanded) => !isExpanded)}
            >
              <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
