"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./ParallaxBackground.module.css";

type ImageStatus = "loaded" | "failed";

type ParallaxBackgroundProps = {
  src: string;
  imageTestId?: string;
  objectPosition?: string;
  preload?: boolean;
  onImageStatusChange?: (status: ImageStatus) => void;
};

const BACKGROUND_SCROLL_FACTOR = 0.8;

export default function ParallaxBackground({
  src,
  imageTestId,
  objectPosition = "center",
  preload = false,
  onImageStatusChange,
}: ParallaxBackgroundProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const statusCallbackRef = useRef(onImageStatusChange);

  useEffect(() => {
    statusCallbackRef.current = onImageStatusChange;
  }, [onImageStatusChange]);

  useEffect(() => {
    const section = layerRef.current?.parentElement;
    const image = imageRef.current;
    if (!section || !image) {
      return;
    }

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );
    let frameId: number | null = null;
    let timeoutId: number | null = null;

    const updatePosition = () => {
      frameId = null;
      timeoutId = null;

      const maxOffset = window.innerHeight * 0.5;
      const desiredOffset = reducedMotion?.matches
        ? 0
        : -section.getBoundingClientRect().top *
          (1 - BACKGROUND_SCROLL_FACTOR);
      const offset = Math.round(
        Math.max(-maxOffset, Math.min(maxOffset, desiredOffset)),
      );

      image.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (frameId !== null || timeoutId !== null) {
        return;
      }

      if (typeof window.requestAnimationFrame === "function") {
        frameId = window.requestAnimationFrame(updatePosition);
      } else {
        timeoutId = window.setTimeout(updatePosition, 16);
      }
    };

    updatePosition();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion?.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion?.removeEventListener("change", scheduleUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete) {
      statusCallbackRef.current?.(
        image.naturalWidth > 0 ? "loaded" : "failed",
      );
    }
  }, []);

  return (
    <div ref={layerRef} className={styles.layer} aria-hidden="true">
      <Image
        ref={imageRef}
        className={styles.image}
        src={src}
        alt=""
        fill
        style={{ objectPosition }}
        sizes="100vw"
        unoptimized
        preload={preload}
        data-testid={imageTestId}
        onLoad={() => statusCallbackRef.current?.("loaded")}
        onError={() => statusCallbackRef.current?.("failed")}
      />
    </div>
  );
}
