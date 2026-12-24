"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const [imageStatus, setImageStatus] = useState<
    "loading" | "loaded" | "failed"
  >("loading");
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete) {
      setImageStatus(image.naturalWidth > 0 ? "loaded" : "failed");
    }
  }, []);

  return (
    <header
      className={`${styles.hero} ${imageStatus === "loading" ? styles.loading : ""}`}
      id="landing"
    >
      <Image
        ref={imageRef}
        className={styles.background}
        src="https://www.dropbox.com/s/iugm23ankc88e1e/landingImage_test2.jpg?raw=1"
        alt=""
        aria-hidden="true"
        data-testid="landing-image"
        width={1920}
        height={1080}
        sizes="100vw"
        unoptimized
        preload
        onLoad={() => setImageStatus("loaded")}
        onError={() => setImageStatus("failed")}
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
