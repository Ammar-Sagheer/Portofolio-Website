import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/_lib/projects";
import Reveal from "@/app/_components/motion/Reveal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <section className="px-6 pb-28 pt-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Link href="/#work" className="text-sm text-lime-400 hover:text-lime-500">
            ← Back to work
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="mt-6">
          <p className="font-mono text-sm text-ink-400">
            {project.year} · {project.role}
          </p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{project.name}</h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 text-lg text-ink-200">
          {project.summary}
        </Reveal>

        <Reveal delay={0.15} className="mt-6 leading-relaxed text-ink-200">
          {project.description}
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-ink-200"
            >
              {tag}
            </span>
          ))}
        </Reveal>

        <Reveal delay={0.25} className="mt-10">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full bg-lime-400 px-6 py-3 text-sm font-medium text-ink-950 hover:bg-lime-500"
          >
            View repository ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
