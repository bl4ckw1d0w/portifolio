"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, CircuitBoard, MapPin, Sparkles } from "lucide-react";
import {
  actions,
  certifications,
  contacts,
  experience,
  languages,
  profile,
  projects,
  skills,
  timeline
} from "@/lib/portfolio-data";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55 }
};

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div {...fadeUp} className="mb-6 sm:mb-8">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">
        <Sparkles aria-hidden className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
    </motion.div>
  );
}

function GlassPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`glass holo-border rounded-[28px] ${className}`}>{children}</div>;
}

export default function Portfolio() {
  return (
    <main className="overflow-hidden">
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-2xl">
        <div className="section-shell flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white">
            <CircuitBoard aria-hidden className="h-5 w-5 text-sky-300" />
            LC
          </a>
          <div className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
            {["About", "Experience", "Skills", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-sky-200">
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="rounded-full border border-sky-300/30 px-4 py-2 text-sm font-semibold text-sky-100 transition hover:bg-sky-300/10">
            Hire Luana
          </a>
        </div>
      </nav>

      <section id="top" className="section-shell min-h-screen pt-24 sm:pt-28">
        <div className="grid min-h-[calc(100vh-7rem)] items-center gap-8 pb-10 lg:grid-cols-[1fr_1.08fr]">
          <motion.div {...fadeUp} className="order-2 lg:order-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-400/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
              <MapPin aria-hidden className="h-3.5 w-3.5 text-sky-300" />
              {profile.location}
            </div>
            <h1 className="max-w-3xl text-5xl font-black uppercase leading-none text-white sm:text-6xl lg:text-7xl">
              Luana <span className="block text-sky-300 drop-shadow-[0_0_22px_rgba(56,189,248,0.38)]">Cordeiro</span>
            </h1>
            <div className="mt-6 grid gap-2 text-base font-medium text-slate-200 sm:text-lg">
              {profile.roles.map((role) => (
                <p key={role}>{role}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    download={action.download}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:border-sky-300/60 hover:bg-sky-300/10"
                  >
                    <Icon aria-hidden className="h-4 w-4 text-sky-300" />
                    {action.label}
                    <ArrowUpRight aria-hidden className="h-3.5 w-3.5 opacity-55 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="order-1 flex justify-center lg:order-2">
            <GlassPanel className="relative aspect-square w-full max-w-[450px] p-3">
              <div className="absolute inset-5 rounded-[24px] border border-sky-300/20" />
              <div className="absolute left-8 top-8 z-10 rounded-full border border-sky-300/30 bg-black/40 px-3 py-1 text-xs font-semibold text-sky-100 backdrop-blur-xl">
                NOC // SEC // CLOUD
              </div>
              <Image
                src="/images/luana-portrait.webp"
                alt="Professional portrait of Luana Cordeiro"
                width={1024}
                height={1024}
                priority
                className="h-full w-full rounded-[24px] object-cover"
              />
            </GlassPanel>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-shell py-12 sm:py-16">
        <SectionTitle eyebrow="Profile" title="About Me" />
        <GlassPanel className="p-6 sm:p-8">
          <p className="max-w-4xl text-lg leading-8 text-slate-200">
            Brazilian technology professional with experience in Network Operations Center (NOC), Cybersecurity and Software Development.
            Passionate about automation, cloud infrastructure, networking and information security. Looking for international opportunities
            in Spain and Europe.
          </p>
        </GlassPanel>
      </section>

      <section id="experience" className="section-shell py-12 sm:py-16">
        <SectionTitle eyebrow="Career Signal" title="Professional Experience" />
        <div className="grid gap-5 lg:grid-cols-3">
          {experience.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.company} {...fadeUp}>
                <GlassPanel className="h-full p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{item.company}</h3>
                      <p className="mt-1 text-sm font-semibold text-sky-200">{item.role}</p>
                    </div>
                    <div className="rounded-2xl border border-sky-300/20 bg-sky-300/10 p-3">
                      <Icon aria-hidden className="h-5 w-5 text-sky-200" />
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {item.items.map((line) => (
                      <li key={line} className="flex gap-2">
                        <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </GlassPanel>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="skills" className="section-shell py-12 sm:py-16">
        <SectionTitle eyebrow="Operational Dashboard" title="Technical Skills" />
        <GlassPanel className="p-5 sm:p-7">
          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div key={skill.label} {...fadeUp} className="rounded-3xl border border-white/10 bg-white/[0.035] p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden className="h-5 w-5 text-sky-300" />
                      <span className="font-semibold text-white">{skill.label}</span>
                    </div>
                    <span className="text-sm font-bold text-sky-200">{skill.value}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-200 shadow-[0_0_24px_rgba(56,189,248,0.5)]"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassPanel>
      </section>

      <section className="section-shell py-12 sm:py-16">
        <SectionTitle eyebrow="Credentials" title="Certifications" />
        <div className="flex flex-wrap gap-3">
          {certifications.map((cert) => (
            <motion.span
              key={cert}
              {...fadeUp}
              className="rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-sm font-semibold text-sky-100"
            >
              {cert}
            </motion.span>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell py-12 sm:py-16">
        <SectionTitle eyebrow="Build Evidence" title="Projects" />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <motion.article key={project.title} {...fadeUp}>
              <GlassPanel className="h-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  width={1280}
                  height={800}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.github} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-200">
                    GitHub <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                </div>
              </GlassPanel>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-shell grid gap-5 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle eyebrow="Communication" title="Languages" />
          <GlassPanel className="p-6">
            <div className="grid gap-3">
              {languages.map(([language, level]) => (
                <div key={language} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
                  <span className="font-semibold text-white">{language}</span>
                  <span className="text-sm text-sky-200">{level}</span>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        <div>
          <SectionTitle eyebrow="Relocation Path" title="Why Spain?" />
          <GlassPanel className="p-6">
            <div className="space-y-5">
              {timeline.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div key={step.title} {...fadeUp} className="grid grid-cols-[44px_1fr] gap-4">
                    <div className="relative">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-300/25 bg-sky-300/10">
                        <Icon aria-hidden className="h-5 w-5 text-sky-200" />
                      </div>
                      {index < timeline.length - 1 ? <div className="mx-auto mt-2 h-8 w-px bg-sky-300/25" /> : null}
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-300">{step.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </GlassPanel>
        </div>
      </section>

      <section id="contact" className="section-shell py-12 sm:py-16">
        <SectionTitle eyebrow="International Hiring" title="Contact" />
        <GlassPanel className="p-6 sm:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="group rounded-3xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-sky-300/35 hover:bg-sky-300/10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden className="h-5 w-5 text-sky-300" />
                      <div>
                        <p className="text-sm text-slate-400">{contact.label}</p>
                        <p className="break-all font-semibold text-white">{contact.value}</p>
                      </div>
                    </div>
                    <ArrowUpRight aria-hidden className="h-4 w-4 text-sky-200 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </GlassPanel>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm font-semibold text-slate-300">
        Available for relocation to Spain and Europe
      </footer>
    </main>
  );
}
