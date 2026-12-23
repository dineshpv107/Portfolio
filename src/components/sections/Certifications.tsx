import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { SectionHeading } from '../ui/SectionHeading';

export function Certifications() {
  return (
    <section id="certifications" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning & professional development."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card surface-card-hover flex items-start gap-4 rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                <Award className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {cert.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-emerald-500">
                  {cert.issuer}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cert.description}
                </p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500 hover:text-emerald-400"
                  >
                    View Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
