"use client";

import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { cpProfiles } from "@/lib/data";

export default function CompetitiveProgramming() {
  return (
    <section id="competitive-programming" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 04_competitive_programming"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Competitive Programming
          </h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Profile links and stats below are placeholders — connect your real
            handles to surface live solve counts and ratings.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {cpProfiles.map((profile, i) => (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass flex flex-col items-start gap-3 rounded-2xl p-6 transition-colors hover:border-accent-cyan/40"
            >
              <div className="flex w-full items-center justify-between">
                <Code2 className="text-accent-violet" size={22} />
                <ExternalLink
                  size={14}
                  className="text-ink-faint transition-colors group-hover:text-accent-cyan"
                />
              </div>
              <p className="font-display text-lg font-semibold text-ink">
                {profile.platform}
              </p>
              <p className="font-mono text-xs text-ink-faint">
                {profile.username}
              </p>
              <p className="rounded-full border border-line px-3 py-1 font-mono text-xs text-accent-cyan">
                {profile.stat}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
