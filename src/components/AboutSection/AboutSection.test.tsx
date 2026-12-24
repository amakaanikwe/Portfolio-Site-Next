import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AboutSection from "./AboutSection";

describe("AboutSection", () => {
  it("renders the about heading and professional story", () => {
    render(<AboutSection />);

    expect(
      screen.getByRole("heading", { level: 2, name: "About Me" }),
    ).not.toBeNull();
    expect(screen.getByText(/My coding journey started/)).not.toBeNull();
  });
});
