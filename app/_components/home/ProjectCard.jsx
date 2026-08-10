"use client";

import Link from "next/link";
import TiltCard from "@/app/_components/motion/TiltCard";

export default function ProjectCard({ project }) {
  return (
    <div data-reveal>
      <TiltCard className="group relative h-full rounded-2xl border border-white/5 bg-ink-900/60 p-8 transition-colors hover:border-lime-400/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-ink-400">
              {project.year} · {project.role}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink-50">{project.name}</h3>
          </div>
          {project.featured && (
            <span className="shrink-0 rounded-full bg-lime-400/10 px-3 py-1 text-xs text-lime-400">
              Featured
            </span>
          )}
        </div>

        <p className="mt-4 text-ink-200">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-ink-200"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-5 text-sm">
          <Link
            href={`/projects/${project.slug}`}
            className="text-lime-400 transition-colors hover:text-lime-500"
          >
            Case study →
          </Link>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="text-ink-400 transition-colors hover:text-ink-50"
          >
            View repo ↗
          </a>
        </div>
      </TiltCard>
    </div>
  );
}
