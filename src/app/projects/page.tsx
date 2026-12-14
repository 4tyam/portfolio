import type { Metadata } from "next";
import FadeIn from "@/components/fade-in";
import { ProjectRow, projects } from "@/components/projects";

export const metadata: Metadata = {
  title: "projects",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pb-24 pt-8 sm:pb-32 sm:pt-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
          projects
        </h1>
      </FadeIn>
      <FadeIn delay={0.1}>
        <ul className="mt-10 flex flex-col gap-8 sm:mt-14 sm:gap-12">
          {projects.map((project, i) => (
            <li key={project.title}>
              <ProjectRow project={project} priority={i < 3} />
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  );
}
