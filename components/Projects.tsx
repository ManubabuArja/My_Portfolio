"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, AlertCircle } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 03_projects"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Featured Projects
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl glass p-6 transition-colors hover:border-accent-violet/40"
            >
              {project.placeholder && (
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-accent-amber/30 bg-accent-amber/10 px-3 py-2 font-mono text-xs text-accent-amber">
                  <AlertCircle size={14} />
                  Placeholder — add real project details
                </div>
              )}

              <div className="mb-4 flex h-36 items-center justify-center rounded-xl bg-grad-radial-violet bg-base-raised">
                <span className="font-display text-3xl font-bold text-ink/10">
                  {project.title
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-ink">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-ink-faint"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full glass px-4 py-2 text-xs font-medium text-ink hover:border-accent-cyan/50"
                  >
                    <Github size={14} />
                    Code
                  </a>
                )}
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-grad-primary px-4 py-2 text-xs font-semibold text-base"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-xs text-ink-faint">
                    demo: add link
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
