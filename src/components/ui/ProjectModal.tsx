import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Lock, X } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectDiagram } from './ProjectDiagram';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-500">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]">
                <Lock className="h-3 w-3" />
                {project.visibility}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="text-2xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {project.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
              Role: {project.role}
            </p>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <ProjectDiagram
                type={project.diagramType}
                label={project.diagramLabel}
              />

              <div>
                <h4 className="mb-1.5 font-semibold text-[var(--text-primary)]">
                  Project Overview
                </h4>
                <p>{project.overview}</p>
              </div>

              <div>
                <h4 className="mb-1.5 font-semibold text-[var(--text-primary)]">
                  Problem It Solves
                </h4>
                <p>{project.problemSolved}</p>
              </div>

              <div>
                <h4 className="mb-1.5 font-semibold text-[var(--text-primary)]">
                  My Contribution
                </h4>
                <p>{project.contribution}</p>
              </div>

              <div>
                <h4 className="mb-2 font-semibold text-[var(--text-primary)]">
                  Key Features
                </h4>
                <ul className="space-y-1.5">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.impactMetrics.length > 0 && (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <h4 className="mb-2 font-mono text-xs font-semibold tracking-wider text-emerald-500 uppercase">
                    Impact & Outcomes
                  </h4>
                  <ul className="space-y-1 text-xs text-[var(--text-primary)] sm:text-sm">
                    {project.impactMetrics.map((metric) => (
                      <li key={metric}>• {metric}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="mb-2 font-semibold text-[var(--text-primary)]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-emerald-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
