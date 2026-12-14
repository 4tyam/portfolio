import FadeIn from "@/components/fade-in";
import { ProjectCard, projects } from "@/components/projects";

const SIZES = "(min-width: 896px) 848px, 100vw";

export default function Home() {
  const [first, ...rest] = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto w-full max-w-4xl px-6">
      {/* Intro + first project never take more than one screen (minus the 4rem header). */}
      <div className="flex max-h-[calc(100svh-4rem)] flex-col pb-10">
        <section className="shrink-0 pb-10 pt-8 text-center sm:pb-12 sm:pt-10">
          <FadeIn>
            <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
              Aditya Atyam
            </h1>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="mt-4 text-balance text-lg leading-relaxed text-muted sm:text-xl">
              I study electronics and finance at bits pilani and build stuff in my free
              time
            </p>
          </FadeIn>
        </section>

        {first && (
          <FadeIn delay={0.16} className="flex min-h-0 flex-col">
            <ProjectCard project={first} priority sizes={SIZES} fit />
          </FadeIn>
        )}
      </div>

      {rest.length > 0 && (
        <section className="pb-24 pt-10 sm:pb-32 sm:pt-14">
          <div className="grid gap-16 sm:gap-20">
            {rest.map((project) => (
              <ProjectCard key={project.title} project={project} sizes={SIZES} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
