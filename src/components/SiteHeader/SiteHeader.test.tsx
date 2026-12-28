import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SiteHeader from "./SiteHeader";
import styles from "./SiteHeader.module.css";

describe("SiteHeader", () => {
  it("toggles the mobile navigation and closes it after a section is chosen", () => {
    render(<SiteHeader />);

    const openButton = screen.getByRole("button", { name: "Open navigation" });
    expect(openButton.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(openButton);
    const closeButton = screen.getByRole("button", { name: "Close navigation" });
    expect(closeButton.getAttribute("aria-expanded")).toBe("true");

    fireEvent.click(screen.getByRole("link", { name: "Resume" }));
    expect(
      screen.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("marks the landing link as the initial active section", () => {
    render(<SiteHeader />);

    expect(
      screen.getByRole("link", { name: "Landing" }).getAttribute("aria-current"),
    ).toBe("location");
  });

  it("uses a transparent background through the first half of the hero", () => {
    let scrollPosition = 0;
    const scrollY = vi
      .spyOn(window, "scrollY", "get")
      .mockImplementation(() => scrollPosition);
    const landing = document.createElement("header");
    landing.id = "landing";
    const getBoundingClientRect = vi
      .spyOn(landing, "getBoundingClientRect")
      .mockImplementation(
        () =>
          ({
            top: -scrollPosition,
            bottom: 800 - scrollPosition,
            left: 0,
            right: 1440,
            width: 1440,
            height: 800,
            x: 0,
            y: -scrollPosition,
            toJSON: () => ({}),
          }) as DOMRect,
      );
    document.body.append(landing);

    const { unmount } = render(<SiteHeader />);
    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });

    try {
      expect(navigation.classList.contains(styles.siteHeaderScrolled)).toBe(
        false,
      );

      scrollPosition = 401;
      fireEvent.scroll(window);
      expect(navigation.classList.contains(styles.siteHeaderScrolled)).toBe(
        true,
      );

      scrollPosition = 399;
      fireEvent.scroll(window);
      expect(navigation.classList.contains(styles.siteHeaderScrolled)).toBe(
        false,
      );
    } finally {
      unmount();
      landing.remove();
      getBoundingClientRect.mockRestore();
      scrollY.mockRestore();
    }
  });
});
