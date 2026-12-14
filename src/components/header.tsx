"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const nav = [
  { name: "home", href: "/" },
  { name: "projects", href: "/projects" },
  { name: "socials", href: "/socials" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The underline sits under the active page, and follows the pointer while
  // hovering the nav so you can see where it would take you.
  const underlined = hovered ?? pathname;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-background/75 backdrop-blur-xl"
          : "border-transparent bg-background"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-4xl items-center justify-center px-6">
        <ul
          className="flex items-center gap-2 text-sm sm:gap-4"
          onMouseLeave={() => setHovered(null)}
        >
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  draggable={false}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(item.href)}
                  onFocus={() => setHovered(item.href)}
                  onBlur={() => setHovered(null)}
                  className={`relative block px-3 py-2 transition-colors duration-200 ${
                    active ? "text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.name}
                  {underlined === item.href && (
                    <motion.span
                      layoutId="nav-underline"
                      aria-hidden
                      className="absolute inset-x-3 -bottom-px h-px rounded-full bg-foreground"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
