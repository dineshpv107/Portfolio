import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Philosophy"
          title={ABOUT.headline}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-7"
          >
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {ABOUT.highlights.map((item) => (
                <div key={item.label} className="surface-card rounded-xl p-4">
                  <p className="font-mono text-[11px] text-[var(--text-muted)] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-base font-bold text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-3 lg:col-span-5"
          >
            <h3 className="mb-3 font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              How I Approach Software
            </h3>
            {ABOUT.engineeringPrinciples.map((principle, idx) => (
              <div
                key={principle.title}
                className="surface-card surface-card-hover rounded-xl p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-emerald-500">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {principle.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {principle.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
