import type { Metadata } from "next";
import FadeIn from "@/components/fade-in";
import { socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "socials",
};

export default function Socials() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pb-24 pt-8 sm:pb-32 sm:pt-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
          socials
        </h1>
      </FadeIn>

      <ul className="mx-auto mt-8 max-w-md divide-y divide-border sm:mt-10">
        {socials.map((s, i) => {
          return (
            <li key={s.name}>
              <FadeIn delay={0.08 + i * 0.05}>
                <a
                  href={s.url}
                  {...(s.name === "email"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center justify-between gap-4 py-5"
                  draggable={false}
                >
                  <span className="text-lg font-medium tracking-tight">{s.name}</span>
                  <span className="min-w-0 truncate text-[15px] text-muted transition-all duration-300 sm:-translate-x-2 sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-x-0 sm:group-focus-visible:opacity-100">
                    {s.username}
                  </span>
                </a>
              </FadeIn>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
