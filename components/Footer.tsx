import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-line px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink">
            <span className="text-gradient">{siteConfig.initials}</span>.dev
          </p>
          <p className="mt-1 text-xs text-ink-faint">
            © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js
            &amp; Tailwind CSS.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-5">
          {navLinks.slice(0, 5).map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs text-ink-muted hover:text-accent-cyan"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-ink-muted hover:text-accent-cyan"
          >
            <Github size={18} />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-ink-muted hover:text-accent-cyan"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="text-ink-muted hover:text-accent-cyan"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
