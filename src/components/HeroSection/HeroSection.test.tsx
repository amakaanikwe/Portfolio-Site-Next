import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HeroSection from "./HeroSection";
import styles from "./HeroSection.module.css";

describe("HeroSection", () => {
  it("waits for the landing image before starting the content animation", async () => {
    const { getByTestId } = render(<HeroSection />);
    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Amaka Anikwe",
    });
    const content = heading.parentElement;
    const hero = screen.getByRole("banner");
    const image = getByTestId("landing-image");

    expect(hero.classList.contains(styles.loading)).toBe(true);
    expect(content?.classList.contains(styles.contentAnimated)).toBe(false);

    fireEvent.load(image);

    await waitFor(() => {
      expect(hero.classList.contains(styles.loading)).toBe(false);
      expect(content?.classList.contains(styles.contentAnimated)).toBe(true);
    });
  });

  it("shows static hero text if the landing image fails to load", () => {
    const { getByTestId } = render(<HeroSection />);
    const content = screen.getByRole("heading", {
      level: 1,
      name: "Amaka Anikwe",
    }).parentElement;
    const hero = screen.getByRole("banner");

    fireEvent.error(getByTestId("landing-image"));

    expect(hero.classList.contains(styles.loading)).toBe(false);
    expect(content?.classList.contains(styles.contentAnimated)).toBe(false);
  });

  it("introduces Amaka and links to the portfolio and contact sections", () => {
    render(<HeroSection />);

    expect(screen.getByRole("heading", { level: 1, name: "Amaka Anikwe" }))
      .not.toBeNull();
    expect(screen.getByRole("link", { name: "Explore my work" }).getAttribute("href"))
      .toBe("#portfolio");
    expect(screen.getByRole("link", { name: "Get in touch" }).getAttribute("href"))
      .toBe("#contact");
    expect(screen.getByRole("link", { name: "Scroll to resume" }).getAttribute("href"))
      .toBe("#resume");
  });
});
