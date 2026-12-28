"use client";

import { useEffect, useState } from "react";
import { useActiveSection } from "@/scripts/useActiveSection";
import styles from "./SiteHeader.module.css";

const navigation = [
  { label: "Landing", id: "landing" },
  { label: "Resume", id: "resume" },
  { label: "Portfolio", id: "portfolio" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

const sectionIds = navigation.map(({ id }) => id);

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const updateScrolledState = () => {
      const landing = document.getElementById("landing");
      const landingRect = landing?.getBoundingClientRect();
      const solidThreshold = landingRect
        ? landingRect.top + window.scrollY + landingRect.height / 2
        : window.innerHeight / 2;

      setScrolled(window.scrollY > solidThreshold);
    };

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });
    window.addEventListener("resize", updateScrolledState);

    return () => {
      window.removeEventListener("scroll", updateScrolledState);
      window.removeEventListener("resize", updateScrolledState);
    };
  }, []);

  return (
    <nav
      className={`${styles.siteHeader} ${
        scrolled ? styles.siteHeaderScrolled : ""
      }`}
      aria-label="Main navigation"
    >
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href="#landing"
          onClick={() => setMenuOpen(false)}
          aria-label="Amaka Anikwe, home"
        >
          AA
        </a>
        <button
          className={styles.menuToggle}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span className="visually-hidden">
            {menuOpen ? "Close navigation" : "Open navigation"}
          </span>
          <span className={styles.menuToggleLine} aria-hidden="true" />
          <span className={styles.menuToggleLine} aria-hidden="true" />
          <span className={styles.menuToggleLine} aria-hidden="true" />
        </button>
        <ul
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          id="primary-navigation"
        >
          {navigation.map(({ label, id }) => (
            <li key={id}>
              <a
                className={styles.navLink}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
