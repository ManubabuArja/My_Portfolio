"use client";

import { motion } from "framer-motion";
import {
  Code2,
  LayoutDashboard,
  Server,
  Database,
  Cloud,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/lib/data";

const categoryIcons: Record<string, React.ElementType> = {
  "Programming Languages": Code2,
  "Frontend": LayoutDashboard,
  "Backend": Server,
  "Databases": Database,
  "Cloud & DevOps": Cloud,
  "AI / ML": BrainCircuit,
  "Tools": Wrench,
};

const skillEmoji: Record<string, string> = {
  Python: "🐍",
  Java: "☕",
  JavaScript: "🟨",
  C: "🔣",
  SQL: "🗃️",
  "React.js": "⚛️",
  "Next.js": "▲",
  "HTML / CSS": "🎨",
  TailwindCSS: "💨",
  Flask: "🧪",
  "Python (APIs)": "🔌",
  Firebase: "🔥",
  Selenium: "🤖",
  MySQL: "🐬",
  SQLite: "💾",
  Linux: "🐧",
  GitHub: "🐙",
  "Firebase Hosting": "🌐",
  Vercel: "▲",
  Pandas: "🐼",
  NumPy: "🔢",
  "Data Automation": "⚙️",
  "Report Summarization": "📊",
  "VS Code": "💻",
  "Jupyter Notebook": "📓",
  Eclipse: "🌑",
  "Canva / Filmora / Photoshop": "🎬",
};

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 02_skills"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Skills &amp; Tools
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, ci) => {
            const Icon = categoryIcons[cat.title] ?? Code2;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: ci * 0.06 }}
                className="glass rounded-2xl p-6 transition-colors hover:border-accent-violet/30"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-grad-primary/15 text-accent-cyan">
                    <Icon size={18} />
                  </span>
                  <p className="font-display text-sm font-semibold text-ink">
                    {cat.title}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-base-raised/40 px-3 py-1.5 text-sm text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
                    >
                      <span aria-hidden="true">
                        {skillEmoji[item.name] ?? "▪️"}
                      </span>
                      {item.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}