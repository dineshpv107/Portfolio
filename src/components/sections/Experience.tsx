import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/experience';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Building production software across the full SDLC."
          description="Hands-on experience delivering enterprise web applications, real-time systems, and cloud deployments."
        />

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-[var(--border-strong)] md:before:left-6">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-12 md:pl-16"
            >
              {/* Timeline Node */}
              <div className="absolute top-1.5 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-emerald-500 bg-[var(--bg-primary)] md:left-3.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>

              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-500">
                        {item.type}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                        <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] sm:self-auto">
                    {item.duration}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Core Responsibilities
                    </h4>
                    <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                      {item.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-muted)]" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-emerald-500 uppercase">
                      Key Contributions &amp; Impact
                    </h4>
                    <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                      {item.contributions.map((contrib) => (
                        <li key={contrib} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{contrib}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
