import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SiteHeader from "./SiteHeader";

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
});
