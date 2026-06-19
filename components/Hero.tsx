"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, FolderGit2, Mail } from "lucide-react";
import { siteConfig } from "@/lib/data";

function useTypedRoles(roles: string[]) {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 35 : 65;

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles]);

  return text;
}

export default function Hero() {
  const typed = useTypedRoles(siteConfig.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 -z-10 bg-grad-radial-violet" />
      <div className="absolute inset-0 -z-10 bg-grad-radial-cyan" />
      <div className="absolute inset-0 -z-10 grid-bg" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="section-eyebrow mb-4">{"// hello, world"}</p>
          <h1 className="font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            I&apos;m{" "}
            <span className="text-gradient">{siteConfig.name}</span>
          </h1>
          <div className="mt-4 h-9 font-mono text-lg text-accent-cyan sm:text-xl">
            {typed}
            <span className="animate-blink">|</span>
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteConfig.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={siteConfig.resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-grad-primary px-6 py-3 text-sm font-semibold text-base shadow-[0_0_30px_rgba(124,92,255,0.35)] transition-transform hover:scale-105"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent-cyan/50"
            >
              <FolderGit2 size={16} />
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink-muted transition-colors hover:text-accent-cyan"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md animate-float"
        >
          <div className="glass-strong rounded-2xl p-1 shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-xs text-ink-faint">
                whoami.sh
              </span>
            </div>
            <div className="space-y-2 px-5 py-6 font-mono text-sm leading-relaxed">
              <p className="text-ink-muted">
                <span className="text-accent-green">$</span> whoami
              </p>
              <p className="text-ink">manu_babu_arja</p>
              <p className="mt-3 text-ink-muted">
                <span className="text-accent-green">$</span> cat role.txt
              </p>
              <p className="text-ink">
                final-year CS student @ VRSEC, CGPA 9.1
              </p>
              <p className="mt-3 text-ink-muted">
                <span className="text-accent-green">$</span> ls stack/
              </p>
              <p className="text-accent-cyan">
                python react.js flask selenium sql
              </p>
              <p className="mt-3 text-ink-muted">
                <span className="text-accent-green">$</span> ./status
              </p>
              <p className="text-accent-amber">
                open_to_work: true
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
