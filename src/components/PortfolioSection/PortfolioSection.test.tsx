import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { projects } from "@/data/portfolio";
import PortfolioSection from "./PortfolioSection";

vi.mock("next/image", () => ({
  default: (props: { alt: string }) => (
    <span role="img" aria-label={props.alt} />
  ),
}));

describe("PortfolioSection", () => {
  it("renders project cards with descriptive images and destination links", () => {
    render(<PortfolioSection />);

    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
    expect(
      screen.getByRole("heading", { level: 2, name: "Portfolio" }),
    ).not.toBeNull();

    for (const project of projects) {
      expect(
        screen.getByRole("heading", { level: 3, name: project.name }),
      ).not.toBeNull();
      expect(
        screen.getByRole("img", { name: project.imageAlt }),
      ).not.toBeNull();
    }

    const sourceLink = screen.getByRole("link", {
      name: "Source code for Brooklyn Brew (opens in a new tab)",
    });
    expect(sourceLink.getAttribute("href")).toBe(projects[0].sourceUrl);
    expect(sourceLink.className).toContain("sourceLink");
    expect(sourceLink.querySelector(".visually-hidden")?.textContent).toBe(
      "Source code",
    );

    const liveLink = screen.getByRole("link", {
      name: "Live project Brooklyn Brew (opens in a new tab)",
    });
    expect(liveLink.getAttribute("href")).toBe(projects[0].liveUrl);
    expect(liveLink.className).toContain("liveLink");
    expect(liveLink.querySelector(".visually-hidden")?.textContent).toBe(
      "Live project",
    );
  });
});
