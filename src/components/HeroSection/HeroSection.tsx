"use client";

import { useState } from "react";
import ParallaxBackground from "@/components/ParallaxBackground/ParallaxBackground";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const [imageStatus, setImageStatus] = useState<
    "loading" | "loaded" | "failed"
  >("loading");

  return (
    <header
      className={`${styles.hero} ${imageStatus === "loading" ? styles.loading : ""}`}
      id="landing"
    >
      <ParallaxBackground
        src="https://www.dropbox.com/s/iugm23ankc88e1e/landingImage_test2.jpg?raw=1"
        imageTestId="landing-image"
        objectPosition="center 48%"
        preload
        onImageStatusChange={setImageStatus}
      />
      <div
        className={`${styles.content} ${imageStatus === "loaded" ? styles.contentAnimated : ""}`}
      >
        <h1>Amaka Anikwe</h1>
        <p className={styles.role}>Software Engineer</p>
        <div className={styles.actions}>
          <a className="button button--primary" href="#portfolio">
            Explore my work
          </a>
          <a className="button button--outline" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
      <a className={styles.scroll} href="#resume" aria-label="Scroll to resume">
        <span aria-hidden="true">↓</span>
      </a>
    </header>
  );
}
