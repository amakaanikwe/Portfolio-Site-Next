import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { resumeProfile } from "@/data/portfolio";
import ResumeSection from "./ResumeSection";
import styles from "./ResumeSection.module.css";

describe("ResumeSection", () => {
  it("renders resume profile details, experience, and certifications", () => {
    render(<ResumeSection />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Resume" }),
    ).not.toBeNull();
    const downloadLink = screen.getByRole("link", {
      name: "Download resume as PDF",
    });
    expect(downloadLink.getAttribute("href")).toBe("/resume.pdf");
    expect(downloadLink.getAttribute("download")).toBe(
      "Amaka-Anikwe-Resume.pdf",
    );
    expect(screen.getByText(resumeProfile.name)).not.toBeNull();
    expect(
      screen.getAllByRole("heading", { level: 4, name: "Experience" }),
    ).toHaveLength(1);
    expect(
      screen.queryByRole("heading", { level: 4, name: "Technical Skills" }),
    ).toBeNull();
    expect(
      screen
        .getAllByRole("heading", { level: 5 })
        .map((heading) => heading.textContent),
    ).toEqual(resumeProfile.experience.map((item) => item.title));
    resumeProfile.experience.forEach((item) => {
      expect(
        screen.getByText((content) => content.startsWith(item.organization)),
      ).not.toBeNull();
      expect(screen.getByText(new RegExp(item.period))).not.toBeNull();
      item.details.forEach((detail) => {
        expect(screen.getAllByText(detail).length).toBeGreaterThan(0);
      });
    });
    expect(
      screen.getAllByRole("listitem"),
    ).toHaveLength(
      resumeProfile.certifications.length +
        resumeProfile.experience.reduce(
          (total, item) => total + item.details.length,
          0,
        ),
    );
    const profileLink = screen.getByRole("link", {
      name: "View LinkedIn profile (opens in a new tab)",
    });
    const certificationsHeading = screen.getByRole("heading", {
      level: 4,
      name: "Certifications & Training",
    });
    expect(profileLink.getAttribute("href")).toBe(resumeProfile.linkedinUrl);
    expect(profileLink.parentElement?.contains(certificationsHeading)).toBe(
      true,
    );
    expect(
      screen.getByText(resumeProfile.certifications[0].name),
    ).not.toBeNull();
  });

  it("expands and collapses the resume from its bottom control", () => {
    render(<ResumeSection />);

    const expandButton = screen.getByRole("button", {
      name: "Show full resume",
    });
    const toggleBar = expandButton.parentElement;
    const outline = toggleBar?.parentElement;

    expect(expandButton.getAttribute("aria-expanded")).toBe("false");
    expect(toggleBar?.previousElementSibling?.id).toBe("resume-content");
    expect(outline?.classList.contains(styles.expanded)).toBe(false);

    fireEvent.click(expandButton);

    const collapseButton = screen.getByRole("button", {
      name: "Show less resume",
    });
    expect(collapseButton.getAttribute("aria-expanded")).toBe("true");
    expect(outline?.classList.contains(styles.expanded)).toBe(true);

    fireEvent.click(collapseButton);

    expect(
      screen
        .getByRole("button", { name: "Show full resume" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
    expect(outline?.classList.contains(styles.expanded)).toBe(false);
  });
});
