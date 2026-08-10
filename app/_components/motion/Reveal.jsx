"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll-triggered fade/rise for a block of content. `[data-reveal]` in
 * globals.css hides the element before hydration so there is no flash of
 * visible content snapping to hidden right before this runs.
 */
export default function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  y = 28,
  once = true,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, y, once]);

  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
