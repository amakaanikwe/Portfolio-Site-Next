import { fireEvent, render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ParallaxBackground from "./ParallaxBackground";

describe("ParallaxBackground", () => {
  it("moves the background more slowly than its section during scroll", async () => {
    let sectionTop = 100;
    const container = document.createElement("section");
    const getBoundingClientRect = vi
      .spyOn(container, "getBoundingClientRect")
      .mockImplementation(
        () =>
          ({
            top: sectionTop,
            bottom: sectionTop + 500,
            left: 0,
            right: 500,
            width: 500,
            height: 500,
            x: 0,
            y: sectionTop,
            toJSON: () => ({}),
          }) as DOMRect,
      );
    document.body.append(container);

    try {
      const { getByTestId } = render(
        <ParallaxBackground
          src="/background.jpg"
          imageTestId="parallax-image"
        />,
        { container },
      );
      const image = getByTestId("parallax-image");

      expect(image.style.transform).toBe("translate3d(0, -20px, 0)");

      sectionTop = 0;
      fireEvent.scroll(window);

      await waitFor(() => {
        expect(image.style.transform).toBe("translate3d(0, 0px, 0)");
      });
    } finally {
      getBoundingClientRect.mockRestore();
      container.remove();
    }
  });
});
