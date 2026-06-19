"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Sparkles } from "lucide-react";
import { siteConfig, education } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 01_about"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            About Me
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-ink-muted">
              {siteConfig.about.summary}
            </p>

            <div className="glass flex items-start gap-3 rounded-xl p-5">
              <Target className="mt-1 shrink-0 text-accent-violet" size={20} />
              <div>
                <p className="font-display text-sm font-semibold text-ink">
                  Career Objective
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {siteConfig.about.objective}
                </p>
              </div>
            </div>

            <div className="glass flex items-start gap-3 rounded-xl p-5">
              <Sparkles className="mt-1 shrink-0 text-accent-cyan" size={20} />
              <div>
                <p className="font-display text-sm font-semibold text-ink">
                  Technical Interests
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {siteConfig.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-muted"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap size={20} className="text-accent-violet" />
              <p className="font-display text-sm font-semibold text-ink">
                Education
              </p>
            </div>
            <ol className="space-y-6 border-l border-line pl-5">
              {education.map((edu) => (
                <li key={edu.school} className="relative">
                  <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-grad-primary" />
                  <p className="font-mono text-xs text-accent-cyan">
                    {edu.period}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink">
                    {edu.school}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {edu.degree} · {edu.detail}
                  </p>
                  <p className="text-xs text-ink-faint">{edu.location}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
