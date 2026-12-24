import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContactSection from "./ContactSection";

describe("ContactSection", () => {
  it("shows contact details and the labeled contact form", () => {
    render(<ContactSection />);

    expect(
      screen.getByRole("region", { name: "Contact" }),
    ).not.toBeNull();
    expect(screen.getByRole("link", { name: "amakaanikwe@gmail.com" }).getAttribute("href"))
      .toBe("mailto:amakaanikwe@gmail.com");
    expect(screen.getByRole("textbox", { name: "Name" })).not.toBeNull();
    expect(screen.getByRole("textbox", { name: "Email" })).not.toBeNull();
    expect(screen.getByRole("textbox", { name: "Message" })).not.toBeNull();
  });
});
