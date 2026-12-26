import localFont from "next/font/local";
import Image from "next/image";

const dynaPuff = localFont({
  src: "../fonts/DynaPuff_500Medium.ttf",
  weight: "500",
  display: "swap",
});

/** HyperEdit's blue bolt, traced from its app icon. */
function HyperEditBolt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="380 262 266 504"
      aria-hidden
      className={className}
      fill="#24A6FE"
      stroke="#24A6FE"
      strokeWidth="10"
      strokeLinejoin="round"
    >
      <path d="M597 268 L387 528 L505 538 L421 760 L641 474 L522 466 Z" />
    </svg>
  );
}

interface Project {
  title: string;
  titleClassName?: string;
  /** Small logo mark shown before the title. */
  icon?: React.ReactNode;
  description: string;
  link?: string;
  image: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "everyday",
    titleClassName: dynaPuff.className,
    description: "a photo diary with a calendar and shared collections",
    link: "https://geteveryday.app/",
    image: "/project/everyday-hero-light.webp",
    featured: true,
  },
  {
    title: "HyperEdit",
    icon: <HyperEditBolt className="h-[0.95em] w-auto" />,
    description: "edit images like a photoshop pro",
    link: "https://hyperedit.co",
    image: "/project/hyperedit-demo.png",
    featured: true,
  },
  {
    title: "ai playground",
    description: "chat with every ai model",
    link: "https://aipg.vercel.app/",
    image: "/project/aipg.png",
  },
  {
    title: "ReviewBlocks",
    description: "read reviews and choose your electives better",
    link: "https://reviewblocks.com",
    image: "/project/reviewblocks.png",
  },
  {
    title: "Xeno Events",
    description:
      "events platform where you can create, manage and register for events. includes a qr based ticketing system",
    image: "/project/xenoevents.png",
  },
];

const domain = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function ProjectImage({
  project,
  priority,
  sizes,
  fit = false,
}: {
  project: Project;
  priority: boolean;
  sizes: string;
  fit?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-surface ring-1 ring-border sm:rounded-2xl ${
        fit ? "min-h-[200px] shrink" : "aspect-[1.655]"
      }`}
      // When fitting, start at the screenshot's natural height and let the parent's
      // max-height shrink it (cropping from the bottom) on shorter screens.
      style={fit ? { height: "calc((min(100vw, 56rem) - 3rem) / 1.655)" } : undefined}
    >
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        className="object-cover object-top"
      />
    </div>
  );
}

function DomainLink({ link, className = "" }: { link: string; className?: string }) {
  return (
    <span
      className={`items-center gap-1 text-sm text-muted transition-colors group-hover:text-foreground ${className}`}
    >
      {domain(link)}
    </span>
  );
}

function Wrapper({
  link,
  className,
  children,
}: {
  link?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return link ? (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${className ?? ""}`}
      draggable={false}
    >
      {children}
    </a>
  ) : (
    <div className={`group ${className ?? ""}`}>{children}</div>
  );
}

/** Large stacked card, used for featured work on the home page. */
export function ProjectCard({
  project,
  priority = false,
  sizes,
  fit = false,
}: {
  project: Project;
  priority?: boolean;
  sizes: string;
  /** Shrink the screenshot so the whole card fits in the remaining viewport height. */
  fit?: boolean;
}) {
  return (
    <Wrapper
      link={project.link}
      className={fit ? "flex min-h-0 flex-col" : "block"}
    >
      <ProjectImage project={project} priority={priority} sizes={sizes} fit={fit} />
      <div className="mt-4 flex shrink-0 items-start justify-between gap-6">
        <div>
          <h3
            className={`flex items-center gap-1 text-lg font-medium tracking-tight ${project.titleClassName ?? ""}`}
          >
            {project.icon}
            {project.title}
          </h3>
          <p className="mt-1 text-[15px] leading-relaxed text-muted">
            {project.description}
          </p>
        </div>
        {project.link && (
          <DomainLink link={project.link} className="mt-1 hidden shrink-0 sm:inline-flex" />
        )}
      </div>
    </Wrapper>
  );
}

/** Compact row: small thumbnail beside title and description. Used on /projects. */
export function ProjectRow({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <Wrapper link={project.link} className="flex items-center gap-5 sm:gap-8">
      <div className="relative aspect-[1.6] w-28 shrink-0 overflow-hidden rounded-md bg-surface ring-1 ring-border sm:w-52">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 640px) 208px, 112px"
          priority={priority}
          draggable={false}
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <h3
          className={`flex items-center gap-1 text-base font-medium tracking-tight transition-opacity group-hover:opacity-80 sm:text-lg ${project.titleClassName ?? ""}`}
        >
          {project.icon}
          {project.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>
      </div>
    </Wrapper>
  );
}
