import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectDiagram } from '../ui/ProjectDiagram';
import { ProjectModal } from '../ui/ProjectModal';
import { SectionHeading } from '../ui/SectionHeading';
import { GithubIcon } from '../ui/SocialIcons';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const categories = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Enterprise systems & real-world engineering."
          description="Production applications architected for retail PIM, real-time reverse bidding, insurance policy analytics, and workflow automation. Diagrams below represent conceptual system architecture."
        />

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Showcases */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="surface-card surface-card-hover group grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Text & Details Column */}
                <div className={`lg:col-span-7 ${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-500">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <Lock className="h-3 w-3" />
                      {project.visibility}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-emerald-500">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    Role: {project.role}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.overview}
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5">
                      <p className="font-mono text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Problem Solved
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.problemSolved}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5">
                      <p className="font-mono text-[10px] font-semibold tracking-wider text-emerald-500 uppercase">
                        Solution &amp; Contribution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.solutionImplementation}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 7).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 7 && (
                      <span className="rounded-md border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        +{project.technologies.length - 7} more
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500 transition-colors hover:text-emerald-400"
                    >
                      Inspect Architecture &amp; Outcomes
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub`}
                          className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} Live Demo`}
                          className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Conceptual Architecture Diagram Column */}
                <div className={`space-y-3 lg:col-span-5 ${!isEven ? 'lg:order-1' : ''}`}>
                  <ProjectDiagram
                    type={project.diagramType}
                    label={project.diagramLabel}
                  />

                  {project.impactMetrics.length > 0 && (
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
                      <p className="font-mono text-[10px] font-semibold tracking-wider text-emerald-500 uppercase">
                        Documented Outcomes
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-secondary)]">
                        {project.impactMetrics.slice(0, 2).map((metric) => (
                          <li key={metric}>• {metric}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
