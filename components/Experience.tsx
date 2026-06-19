"use client";

import { motion } from "framer-motion";
import { Briefcase, Trophy, Users } from "lucide-react";
import { experience } from "@/lib/data";

const iconFor = {
  experience: Briefcase,
  hackathon: Trophy,
  extracurricular: Users,
  certification: Trophy,
};

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 05_experience"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Experience &amp; Involvement
          </h2>
        </motion.div>

        <div className="relative mt-14 space-y-10 border-l border-line pl-8">
          {experience.map((item, i) => {
            const Icon = iconFor[item.type];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[41px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-grad-primary text-base">
                  <Icon size={14} />
                </span>
                <p className="font-mono text-xs text-accent-cyan">
                  {item.period}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-muted">{item.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
