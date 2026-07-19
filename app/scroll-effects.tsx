"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const book = document.querySelector(".book-cover");
    const onFlip = () => {
      const flipped = book?.classList.toggle("flipped");
      book?.setAttribute("aria-pressed", String(Boolean(flipped)));
      book?.setAttribute(
        "aria-label",
        flipped ? "Flip the book back to the front cover" : "Flip the book to read the back cover",
      );
    };
    book?.addEventListener("click", onFlip);

    const elements = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer: IntersectionObserver | undefined;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
    } else {
      // Only hide reveal targets once JS is running, so content stays visible without it.
      document.documentElement.classList.add("reveal-ready");
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      elements.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      book?.removeEventListener("click", onFlip);
      observer?.disconnect();
    };
  }, []);

  return null;
}
