import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <p>aditya atyam</p>
        <a
          href={`mailto:${site.email}`}
          className="transition-colors hover:text-foreground"
        >
          {site.email}
        </a>
      </div>
    </footer>
  );
}
