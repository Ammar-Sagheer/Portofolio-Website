"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

/**
 * Cursor-following hover effect using Framer Motion springs. Falls back
 * to a plain hover state on touch devices (no pointer movement to track).
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 18,
  as = "button",
  ...props
}) {
  const MotionTag = motion[as] ?? motion.button;
  const ref = useRef(null);

  function handleMouseMove(event) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    el.style.setProperty("--mx", `${(x / rect.width) * strength}px`);
    el.style.setProperty("--my", `${(y / rect.height) * strength}px`);
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "0px");
    el.style.setProperty("--my", "0px");
  }

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      style={{ translate: "var(--mx, 0px) var(--my, 0px)" }}
      className={`transition-[translate] duration-200 ease-out ${className}`}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
