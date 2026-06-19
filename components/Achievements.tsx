"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 06_achievements"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Achievements
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass flex items-start gap-4 rounded-2xl p-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-grad-primary text-base">
                <Award size={18} />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-ink">
                  {ach.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
