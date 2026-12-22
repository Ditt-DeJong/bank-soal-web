import { useEffect } from 'react';
import { Function as FunctionIcon, X } from '@phosphor-icons/react';
import type { CourseDefinition } from '../types/quiz';
import { getCourseFormulaSheet } from '../data/formulas';
import { COURSE_THEMES } from '../utils/courseThemes';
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
      className="fixed inset-0 z-50 bg-[#102A43]/40 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="formula-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl h-full bg-[#F4FAFF] border-l border-[#D5E6F3] flex flex-col shadow-2xl">
        <div className="shrink-0 px-4 sm:px-6 py-4 border-b border-[#D5E6F3] bg-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={theme.artPath}
              alt={course.shortName}
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl object-cover border border-[#D5E6F3] shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#0F766E]">
                <FunctionIcon className="w-3.5 h-3.5 shrink-0" weight="duotone" aria-hidden="true" />
                <span>Bantuan Rumus dan Kaidah</span>
              </div>
              <h2
                id="formula-drawer-title"
                className="font-display text-base font-semibold text-[#102A43] truncate"
              >
                {sheet.sheetTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup bantuan rumus"
            className="w-11 h-11 shrink-0 rounded-xl border border-[#BFD4E6] bg-[#F4FAFF] hover:bg-[#E6F4FF] text-[#102A43] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" weight="bold" aria-hidden="true" />
          </button>
        </div>

        {activeTopic && (
          <div className="shrink-0 px-4 sm:px-6 py-2.5 border-b border-[#D5E6F3] bg-[#E6F4FF] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#334E68]">
              Fokus bab soal saat ini:{' '}
              <strong style={{ color: theme.tintText }}>{activeTopic}</strong>
            </span>
            <span className="text-[11px] font-mono text-[#486581]">Sumber: folder Materi/</span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <FormulaSheetContent course={course} activeTopic={activeTopic} compact />
        </div>
      </div>
    </div>
  );
}
