import { useEffect } from 'react';
import { Function as FunctionIcon, X } from '@phosphor-icons/react';
import type { CourseDefinition } from '../types/quiz';
import { getCourseFormulaSheet } from '../data/formulas';
import { COURSE_THEMES } from '../utils/gamification';
import { playClick } from '../utils/sound';
import { FormulaSheetContent } from './FormulaSheetContent';

interface FormulaDrawerModalProps {
  course: CourseDefinition;
  activeTopic?: string;
  onClose: () => void;
}

export function FormulaDrawerModal({
  course,
  activeTopic,
  onClose,
}: FormulaDrawerModalProps) {
  const sheet = getCourseFormulaSheet(course.id);
  const theme = COURSE_THEMES[course.id];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="formula-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playClick();
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl h-full bg-[#161820] border-l border-white/15 flex flex-col shadow-2xl">
        {/* Header Sticky */}
        <div className="shrink-0 px-4 sm:px-6 py-4 border-b border-white/10 bg-[#161820] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={theme.artPath}
              alt={course.shortName}
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl object-cover border border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-300">
                <FunctionIcon className="w-3.5 h-3.5 shrink-0" weight="duotone" aria-hidden="true" />
                <span>Bantuan Rumus &amp; Kaidah • Gratis</span>
              </div>
              <h2
                id="formula-drawer-title"
                className="text-sm sm:text-base font-extrabold text-[#F4F5F8] truncate"
              >
                {sheet.sheetTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Tutup bantuan rumus"
            className="w-11 h-11 shrink-0 rounded-xl border border-white/15 bg-[#121319] hover:bg-[#1F222D] text-[#F4F5F8] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Sub-info Bab Aktif */}
        {activeTopic && (
          <div className="shrink-0 px-4 sm:px-6 py-2.5 border-b border-white/[0.06] bg-[#121319] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#A1A8B8]">
              Fokus bab soal saat ini:{' '}
              <strong style={{ color: theme.tintText }}>{activeTopic}</strong>
            </span>
            <span className="text-[11px] font-mono text-[#A1A8B8]">Sumber: folder Materi/</span>
          </div>
        )}

        {/* Konten Rumus Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <FormulaSheetContent course={course} activeTopic={activeTopic} compact />
        </div>
      </div>
    </div>
  );
}
