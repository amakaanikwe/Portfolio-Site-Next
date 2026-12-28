import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SiteFooter from "./SiteFooter";

describe("SiteFooter", () => {
  it("keeps only the back-to-top link in the footer", () => {
    render(<SiteFooter />);

    expect(
      screen.getByRole("link", { name: /Back to top/ }).getAttribute("href"),
    ).toBe("#landing");
    expect(
      screen.queryByRole("link", { name: /LinkedIn/ }),
    ).toBeNull();
  });
});
