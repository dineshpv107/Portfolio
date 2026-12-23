import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Command,
  Copy,
  Download,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import type { Theme } from '../../hooks/useTheme';
import type { SectionId } from '../../types/portfolio';
import { downloadResume } from '../../utils/resumeDownload';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const jumpToSection = (id: SectionId) => {
    handleClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Ignore if clipboard permission is unavailable
    }
    handleClose();
  };

  const sectionItems = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or run an action..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              <p className="px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)] uppercase">
                Sections
              </p>
              {sectionItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToSection(item.id)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <span>Go to {item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </button>
              ))}

              <p className="mt-2 px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)] uppercase">
                Actions
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  downloadResume();
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Download className="h-4 w-4 text-emerald-500" />
                  Download / Print Resume
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">PDF</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Copy className="h-4 w-4 text-emerald-500" />
                  Copy Email ({PROFILE.email})
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Moon className="h-4 w-4 text-emerald-500" />
                  )}
                  Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Command className="h-3 w-3" />K to toggle
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
