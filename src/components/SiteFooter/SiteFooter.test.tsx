import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SiteFooter from "./SiteFooter";

describe("SiteFooter", () => {
  it("links back to the landing section and the LinkedIn profile", () => {
    render(<SiteFooter />);

    expect(
      screen.getByRole("link", { name: /Back to top/ }).getAttribute("href"),
    ).toBe("#landing");
    expect(
      screen
        .getByRole("link", { name: "LinkedIn (opens in a new tab)" })
        .getAttribute("href"),
    ).toBe("https://www.linkedin.com/in/amaka-anikwe-63828333/");
  });
});
