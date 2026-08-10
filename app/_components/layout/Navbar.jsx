"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/app/_lib/siteConfig";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink-950/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="font-mono text-sm tracking-tight text-ink-50">
          owais<span className="text-lime-400">.</span>dev
        </a>

        <ul className="hidden items-center gap-8 text-sm text-ink-200 md:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-ink-50">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full border border-white/10 px-4 py-2 text-sm text-ink-50 transition-colors hover:border-lime-400 hover:text-lime-400"
        >
          Let&rsquo;s talk
        </a>
      </nav>
    </motion.header>
  );
}
