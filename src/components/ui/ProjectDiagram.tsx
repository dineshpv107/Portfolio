import { Bot, Cloud, Database, FileSpreadsheet, Lock, Radio, Server, ShieldCheck } from 'lucide-react';
import type { ProjectDiagramType } from '../../types/portfolio';

interface ProjectDiagramProps {
  type: ProjectDiagramType;
  label: string;
}

export function ProjectDiagram({ type, label }: ProjectDiagramProps) {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-emerald-500 uppercase">
          {label}
        </span>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">
          Schematic View
        </span>
      </div>

      {type === 'pim-ai' && (
        <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[11px]">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">React + Fluent</div>
            <div className="text-[10px] text-[var(--text-muted)]">Azure AD B2C</div>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5">
            <Server className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">.NET + Dapper</div>
            <div className="text-[10px] text-emerald-500">REST APIs</div>
          </div>
          <div className="space-y-1.5">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5">
              <Database className="mx-auto mb-0.5 h-3.5 w-3.5 text-cyan-400" />
              <span className="text-[10px] text-[var(--text-primary)]">Azure SQL &amp; Vault</span>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5">
              <Bot className="mx-auto mb-0.5 h-3.5 w-3.5 text-emerald-500" />
              <span className="text-[10px] text-[var(--text-primary)]">AI Chatbot</span>
            </div>
          </div>
        </div>
      )}

      {type === 'realtime-bidding' && (
        <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[11px]">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <Radio className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">Angular UI</div>
            <div className="text-[10px] text-[var(--text-muted)]">Live Console</div>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5">
            <Radio className="mx-auto mb-1 h-4 w-4 animate-pulse text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">SignalR Hub</div>
            <div className="text-[10px] text-emerald-500">WebSockets</div>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <Server className="mx-auto mb-1 h-4 w-4 text-cyan-400" />
            <div className="font-semibold text-[var(--text-primary)]">.NET + EF Core</div>
            <div className="text-[10px] text-[var(--text-muted)]">Hangfire Jobs</div>
          </div>
        </div>
      )}

      {type === 'policy-diff' && (
        <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[11px]">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <FileSpreadsheet className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">LuckySheet</div>
            <div className="text-[10px] text-[var(--text-muted)]">React Diff UI</div>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5">
            <Server className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">ASP.NET Core</div>
            <div className="text-[10px] text-emerald-500">Policy APIs</div>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <Database className="mx-auto mb-1 h-4 w-4 text-cyan-400" />
            <div className="font-semibold text-[var(--text-primary)]">SQL Server</div>
            <div className="text-[10px] text-[var(--text-muted)]">Order Tracking</div>
          </div>
        </div>
      )}

      {type === 'timesheet-azure' && (
        <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[11px]">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <Lock className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">React + AntD</div>
            <div className="text-[10px] text-[var(--text-muted)]">NSwag Client</div>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5">
            <Server className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
            <div className="font-semibold text-[var(--text-primary)]">.NET REST API</div>
            <div className="text-[10px] text-emerald-500">NUnit Tested</div>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5">
            <Cloud className="mx-auto mb-1 h-4 w-4 text-cyan-400" />
            <div className="font-semibold text-[var(--text-primary)]">Microsoft Azure</div>
            <div className="text-[10px] text-[var(--text-muted)]">Azure SQL</div>
          </div>
        </div>
      )}
    </div>
  );
}
