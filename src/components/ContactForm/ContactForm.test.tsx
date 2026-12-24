import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactForm from "./ContactForm";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("submits valid form values and announces success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: "Thanks for reaching out." }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
      target: { value: "Amaka" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Email" }), {
      target: { value: "amaka@example.com" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Message" }), {
      target: { value: "Hello" },
    });
    const form = screen
      .getByRole("button", { name: "Send message" })
      .closest("form");
    if (!form) {
      throw new Error("Contact form was not rendered.");
    }
    fireEvent.submit(form);

    expect(await screen.findByRole("status")).not.toBeNull();
    expect(screen.getByRole("status").textContent).toContain(
      "Thanks for reaching out.",
    );
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          name: "Amaka",
          email: "amaka@example.com",
          message: "Hello",
        }),
      }),
    );
    expect(
      (screen.getByRole("textbox", { name: "Name" }) as HTMLInputElement).value,
    ).toBe("");
  });

  it("announces server errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ message: "The contact form is unavailable." }),
      }),
    );
    render(<ContactForm />);

    const form = screen
      .getByRole("button", { name: "Send message" })
      .closest("form");
    if (!form) {
      throw new Error("Contact form was not rendered.");
    }
    fireEvent.submit(form);

    expect(await screen.findByRole("alert")).not.toBeNull();
    expect(screen.getByRole("alert").textContent).toContain(
      "The contact form is unavailable.",
    );
  });
});
