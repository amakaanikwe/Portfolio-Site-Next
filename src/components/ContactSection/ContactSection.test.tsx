import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContactSection from "./ContactSection";

describe("ContactSection", () => {
  it("shows centered contact details without a form", () => {
    render(<ContactSection />);

    expect(
      screen.getByRole("region", { name: "Contact" }),
    ).not.toBeNull();
    const linkedInLink = screen.getByRole("link", {
      name: "LinkedIn (opens in a new tab)",
    });
    expect(linkedInLink.getAttribute("href")).toBe(
      "https://www.linkedin.com/in/amaka-anikwe-63828333/",
    );
    const emailLink = screen.getByRole("link", {
      name: "amakaanikwe@gmail.com",
    });
    expect(
      linkedInLink.compareDocumentPosition(emailLink) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).not.toBe(0);
    expect(emailLink.getAttribute("href")).toBe("mailto:amakaanikwe@gmail.com");
    expect(screen.queryByRole("textbox")).toBeNull();
  });
});
