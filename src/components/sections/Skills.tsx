import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  Boxes,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import type { SkillCategoryId } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  frameworks: Boxes,
  cloud: Cloud,
  tools: Wrench,
  ai: Bot,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState<SkillCategoryId>('languages');
  const prefersReducedMotion = useReducedMotion();

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedId) ?? SKILL_CATEGORIES[0];
  const ActiveIcon = CATEGORY_ICONS[activeCategory.id];

  return (
    <section id="skills" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="Production stack & engineering capabilities."
          description="Explore each domain to see where technologies are used across my primary stack versus project-specific implementations—no inflated proficiency bars."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Domain Selector Sidebar */}
          <div
            role="tablist"
            aria-label="Technical skill domains"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-1"
          >
            {SKILL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(category.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                    isSelected
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-emerald-500' : 'text-[var(--text-muted)]'
                      }`}
                    />
                    <span className="truncate">{category.title}</span>
                  </span>
                  <span className="hidden font-mono text-[11px] text-[var(--text-muted)] lg:inline">
                    {category.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Domain Detail Matrix */}
          <motion.div
            key={activeCategory.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                  <ActiveIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                    {activeCategory.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {activeCategory.items.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {skill.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-medium ${
                        skill.usage === 'Primary Stack'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'border border-[var(--border-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      {skill.usage}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    {skill.context}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
