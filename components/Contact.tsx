"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/data";

const contactLinks = [
  { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.linkedin },
  { icon: Github, label: "GitHub", href: siteConfig.github },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // NOTE: No backend is wired up yet. Replace this with a real submit handler —
    // e.g. a Next.js Route Handler at app/api/contact/route.ts that emails you,
    // or a service like Formspree / Resend. For now this falls back to mailto.
    window.location.href = `mailto:${siteConfig.email}?subject=Portfolio contact from ${encodeURIComponent(
      form.name
    )}&body=${encodeURIComponent(form.message + "\n\nReply to: " + form.email)}`;
    setTimeout(() => setStatus("sent"), 600);
  };

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">{"// 09_contact"}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Let&apos;s Build Something
          </h2>
          <p className="mt-3 max-w-xl text-ink-muted">
            Open to Software Engineer, Full Stack, AI/ML, and Cloud Engineer
            roles. Reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass flex items-center gap-3 rounded-xl p-4 transition-colors hover:border-accent-cyan/40"
              >
                <link.icon size={18} className="text-accent-violet" />
                <span className="text-sm text-ink">{link.label}</span>
              </a>
            ))}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-strong space-y-4 rounded-2xl p-6"
          >
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-mono text-ink-muted">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-line bg-base-surface/60 px-4 py-2.5 text-sm text-ink outline-none focus:border-accent-cyan/60"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-mono text-ink-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-line bg-base-surface/60 px-4 py-2.5 text-sm text-ink outline-none focus:border-accent-cyan/60"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-mono text-ink-muted">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-lg border border-line bg-base-surface/60 px-4 py-2.5 text-sm text-ink outline-none focus:border-accent-cyan/60"
                placeholder="What are you building?"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-grad-primary px-6 py-3 text-sm font-semibold text-base transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              {status === "sent" ? (
                <>
                  <CheckCircle2 size={16} /> Opened your mail app
                </>
              ) : (
                <>
                  <Send size={16} />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
