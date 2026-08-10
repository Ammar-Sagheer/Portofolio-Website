import { siteConfig } from "@/app/_lib/siteConfig";
import Reveal from "@/app/_components/motion/Reveal";

export default function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" className="font-mono text-sm text-lime-400">
          01 — About
        </Reveal>

        <div className="mt-6 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="text-2xl leading-relaxed text-ink-100 sm:text-3xl">
              I&rsquo;m {siteConfig.name}, a full-stack developer who ships across the whole
              stack — offline-first desktop apps, e-commerce storefronts, and client
              consulting sites — all built on Next.js and React, and finished with motion
              that makes an interface feel considered rather than static.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div>
              <p className="text-sm text-ink-400">Currently</p>
              <p className="text-ink-50">Available for freelance &amp; contract work</p>
            </div>
            <div>
              <p className="text-sm text-ink-400">Based in</p>
              <p className="text-ink-50">{siteConfig.location}</p>
            </div>
            <div>
              <p className="text-sm text-ink-400">Focus</p>
              <p className="text-ink-50">Product engineering, interface motion, clean architecture</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
