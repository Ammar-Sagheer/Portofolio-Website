"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { siteConfig } from "@/app/_lib/siteConfig";
import MagneticButton from "@/app/_components/motion/MagneticButton";

export default function Hero() {
  const headlineRef = useRef(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    const words = el.querySelectorAll("[data-word]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { autoAlpha: 0, y: 40, rotateX: -40 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.06,
          delay: 0.15,
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const plainWords = ["Building", "products", "people"];
  const gradientWords = ["enjoy", "using."];

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent-500/20 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-lime-500/10 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-6 font-mono text-sm text-lime-400"
        >
          {siteConfig.role} — {siteConfig.location}
        </motion.p>

        <h1
          ref={headlineRef}
          className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ perspective: 600 }}
        >
          {plainWords.map((word) => (
            <span key={word} className="mr-4 inline-block overflow-hidden">
              <span data-word className="inline-block">
                {word}
              </span>
            </span>
          ))}
          {gradientWords.map((word) => (
            <span key={word} className="mr-4 inline-block overflow-hidden last:mr-0">
              <span data-word className="inline-block text-lime-400">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 max-w-xl text-lg text-ink-200"
        >
          {siteConfig.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full bg-lime-400 px-6 py-3 text-sm font-medium text-ink-950 hover:bg-lime-500"
          >
            View my work
          </MagneticButton>
          <a
            href="#contact"
            className="rounded-full border border-white/15 px-6 py-3 text-sm text-ink-50 transition-colors hover:border-lime-400 hover:text-lime-400"
          >
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
