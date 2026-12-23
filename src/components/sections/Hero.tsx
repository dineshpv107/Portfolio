import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Cloud,
  Code2,
  Download,
  Mail,
  MapPin,
  Radio,
  Server,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { downloadResume } from '../../utils/resumeDownload';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

const WORKSPACE_TABS = [
  {
    id: 'backend',
    label: 'Backend & APIs',
    icon: Server,
    headline: 'C# · ASP.NET Core · .NET Web API',
    details: [
      'RESTful APIs with Entity Framework Core & Dapper',
      'LINQ data querying & SQL Server / Azure SQL tuning',
      'End-to-end order tracking & policy comparison workflows',
    ],
    appliedIn: 'Landmark HC-PIM · Reverse Bidding · Exdion',
  },
  {
    id: 'realtime',
    label: 'Real-Time & Jobs',
    icon: Radio,
    headline: 'SignalR · WebSockets · Hangfire',
    details: [
      'Live reverse bidding console with instant supplier rankings',
      'Automated event timing, slot management & winner finalization',
      'Scheduled background email notifications via Hangfire & FluentEmail',
    ],
    appliedIn: 'Reverse Bidding Platform · Exdion',
  },
  {
    id: 'frontend',
    label: 'Frontend UI',
    icon: Code2,
    headline: 'React.js · Angular · TypeScript',
    details: [
      'Reusable React functional components (25% less duplication)',
      'Enterprise UIs with Fluent UI, Material UI, Angular Material & Ant Design',
      'Spreadsheet-style policy diff interface with LuckySheet',
    ],
    appliedIn: 'Landmark HC-PIM · Exdion · Timesheet Automation',
  },
  {
    id: 'cloud',
    label: 'Cloud & Quality',
    icon: Cloud,
    headline: 'Microsoft Azure · Docker · SonarQube',
    details: [
      'Azure SQL, Azure Key Vault & Azure AD B2C integration',
      'Unit testing with NUnit & static quality gates via SonarQube',
      'Containerized workflows with Docker & CI/CD pipelines',
    ],
    appliedIn: 'Landmark HC-PIM · Timesheet Automation',
  },
] as const;

export function Hero() {
  const [activeTabId, setActiveTabId] = useState<string>('backend');
  const prefersReducedMotion = useReducedMotion();

  const activeTab =
    WORKSPACE_TABS.find((t) => t.id === activeTabId) ?? WORKSPACE_TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-28 left-1/3 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/8 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Editorial Left Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-2.5 text-xl font-semibold text-emerald-500 sm:text-2xl">
            {PROFILE.role}{' '}
            <span className="font-mono text-sm font-normal text-[var(--text-muted)]">
              · {PROFILE.experienceYears} Experience
            </span>
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.summary}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/15 transition-colors hover:bg-emerald-400"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={downloadResume}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              Contact Me
            </a>

            <div className="flex items-center gap-2 sm:ml-1">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email to Dinesh P"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              )}

              {PROFILE.githubUrl && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Interactive Workspace Inspector */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="surface-card overflow-hidden rounded-2xl shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                  engineering.workspace
                </span>
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                interactive
              </span>
            </div>

            {/* Interactive Tabs */}
            <div
              role="tablist"
              aria-label="Engineering focus areas"
              className="grid grid-cols-2 gap-1 border-b border-[var(--border-subtle)] p-2 sm:grid-cols-4"
            >
              {WORKSPACE_TABS.map((tab) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`rounded-lg px-2 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      isSelected
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Panel Content */}
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                  <ActiveIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {activeTab.headline}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Production Stack
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {activeTab.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <p className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                  Applied In Projects
                </p>
                <p className="mt-1 font-mono text-xs text-emerald-500">
                  {activeTab.appliedIn}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
