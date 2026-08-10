import { siteConfig } from "@/app/_lib/siteConfig";
import Reveal from "@/app/_components/motion/Reveal";
import StaggerGroup from "@/app/_components/motion/StaggerGroup";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" className="font-mono text-sm text-lime-400">
          02 — Skills
        </Reveal>
        <Reveal as="h2" className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Tools I reach for on every build.
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.skills.map((group) => (
            <div
              key={group.group}
              data-reveal
              className="rounded-2xl border border-white/5 bg-ink-900/60 p-6"
            >
              <p className="text-sm font-medium text-lime-400">{group.group}</p>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-ink-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
