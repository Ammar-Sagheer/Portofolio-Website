import { projects } from "@/app/_lib/projects";
import Reveal from "@/app/_components/motion/Reveal";
import StaggerGroup from "@/app/_components/motion/StaggerGroup";
import ProjectCard from "@/app/_components/home/ProjectCard";

export default function Projects() {
  return (
    <section id="work" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" className="font-mono text-sm text-lime-400">
          03 — Selected work
        </Reveal>
        <Reveal as="h2" className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Shipped in 2026, across solo builds and collaborations.
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2" stagger={0.1}>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
