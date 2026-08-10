import { siteConfig } from "@/app/_lib/siteConfig";
import Reveal from "@/app/_components/motion/Reveal";
import MagneticButton from "@/app/_components/motion/MagneticButton";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal as="p" className="font-mono text-sm text-lime-400">
          04 — Contact
        </Reveal>
        <Reveal as="h2" className="mt-4 text-4xl font-semibold sm:text-5xl">
          Have a project in mind?
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-6 max-w-xl text-ink-200">
          I&rsquo;m currently open to freelance and contract work. The fastest way to reach
          me is email — I usually reply within a day.
        </Reveal>

        <Reveal delay={0.2} className="mt-10">
          <MagneticButton
            as="a"
            href={`mailto:${siteConfig.email}`}
            className="inline-block rounded-full bg-lime-400 px-8 py-4 text-base font-medium text-ink-950 hover:bg-lime-500"
          >
            {siteConfig.email}
          </MagneticButton>
        </Reveal>

        <Reveal delay={0.3} className="mt-6">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-ink-400 transition-colors hover:text-ink-50"
          >
            or find me on GitHub ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
