"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/data";

const username = siteConfig.github.split("/").pop() ?? "ManubabuArja";

export default function GithubStats() {
  return (
    <section id="github" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 07_github_analytics"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            GitHub Analytics
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="glass overflow-hidden rounded-2xl p-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&hide_border=true&title_color=22D3EE&icon_color=7C5CFF&text_color=8B92A8`}
              alt={`${username} GitHub stats`}
              className="w-full"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass overflow-hidden rounded-2xl p-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&hide_border=true&title_color=22D3EE&text_color=8B92A8`}
              alt={`${username} most used languages`}
              className="w-full"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="glass overflow-hidden rounded-2xl p-2 lg:col-span-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=transparent&hide_border=true&ring=7C5CFF&fire=22D3EE&currStreakLabel=22D3EE`}
              alt={`${username} contribution streak`}
              className="w-full"
              loading="lazy"
            />
          </motion.div>
        </div>

        <p className="mt-4 text-center text-xs text-ink-faint">
          Live stats pulled from{" "}
          <a
            href="https://github.com/anuraghazra/github-readme-stats"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-accent-cyan"
          >
            github-readme-stats
          </a>{" "}
          — replace the username constant once your GitHub activity history
          grows.
        </p>
      </div>
    </section>
  );
}
