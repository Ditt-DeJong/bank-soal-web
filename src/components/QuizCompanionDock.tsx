import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowsClockwise,
  CaretDown,
  CaretUp,
  Function as FunctionIcon,
  Lightbulb,
  Scissors,
} from '@phosphor-icons/react';
import type { QuestionTypeId, QuizMode } from '../types/quiz';
import { getCompanionState } from '../utils/gamification';

interface QuizCompanionDockProps {
  mode: QuizMode;
  questionType: QuestionTypeId;
  isChecked: boolean;
  isCorrect: boolean | undefined;
  currentIndex: number;
  total: number;
  eliminatedUsedOnCurrent: boolean;
  hintUsedOnCurrent: boolean;
  canChangeNumbers: boolean;
  numberVariantCount: number;
  maxNumberVariants: number;
  onUseFiftyFifty: () => void;
  onUseHint: () => void;
  onOpenFormulaHelper: () => void;
  onChangeNumbers: () => void;
}

export function QuizCompanionDock({
  mode,
  questionType,
  isChecked,
  isCorrect,
  currentIndex,
  total,
  eliminatedUsedOnCurrent,
  hintUsedOnCurrent,
  canChangeNumbers,
  numberVariantCount,
  maxNumberVariants,
  onUseFiftyFifty,
  onUseHint,
  onOpenFormulaHelper,
  onChangeNumbers,
}: QuizCompanionDockProps) {
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const reduced = useReducedMotion();

  const companion = getCompanionState({
    mode,
    isChecked,
    isCorrect,
    currentIndex,
    total,
  });

  const canFiftyFifty =
    mode === 'practice' &&
    questionType === 'mcq' &&
    !isChecked &&
    !eliminatedUsedOnCurrent;

  const canHint = mode === 'practice' && !isChecked && !hintUsedOnCurrent;

  const studyHelperButtons = (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#F4F5F8]">Bantuan Belajar</span>
        {mode === 'practice' && (
          <span className="rounded-md bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
            Semua Gratis
          </span>
        )}
      </div>

      {mode === 'exam' ? (
        <p className="rounded-xl border border-white/10 bg-[#121319] px-3 py-2.5 text-xs text-[#A1A8B8] leading-relaxed">
          Nonaktif di Mode Ujian agar simulasi tetap adil.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={onOpenFormulaHelper}
            className="min-h-[44px] rounded-xl border border-sky-400/35 bg-[#121319] hover:border-sky-400/70 hover:bg-[#1F222D] px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <FunctionIcon className="w-4 h-4 text-[#7DD3FC] shrink-0" weight="duotone" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#F4F5F8] truncate">
                Rumus &amp; Kaidah
              </span>
            </span>
            <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-300">
              Gratis
            </span>
          </button>

          {canChangeNumbers && (
            <button
              type="button"
              disabled={numberVariantCount >= maxNumberVariants}
              onClick={onChangeNumbers}
              className="min-h-[44px] rounded-xl border border-sky-400/35 bg-[#121319] hover:border-sky-400/70 hover:bg-[#1F222D] disabled:opacity-50 px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <ArrowsClockwise className="w-4 h-4 text-[#7DD3FC] shrink-0" weight="duotone" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#F4F5F8] truncate">
                  {numberVariantCount >= maxNumberVariants ? 'Batas Angka Tercapai' : 'Ganti Angka'}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[11px] font-bold text-[#7DD3FC] tabular-nums">
                {numberVariantCount}/{maxNumberVariants}
              </span>
            </button>
          )}

          <button
            type="button"
            disabled={!canHint}
            onClick={onUseHint}
            className="min-h-[44px] rounded-xl border border-white/10 bg-[#121319] hover:border-white/25 hover:bg-[#1F222D] disabled:opacity-50 px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Lightbulb className="w-4 h-4 text-[#FCD34D] shrink-0" weight="duotone" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#F4F5F8] truncate">
                {hintUsedOnCurrent ? 'Petunjuk Terbuka' : 'Petunjuk Konsep'}
              </span>
            </span>
            <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-300">
              Gratis
            </span>
          </button>

          <button
            type="button"
            disabled={!canFiftyFifty}
            onClick={onUseFiftyFifty}
            className="min-h-[44px] rounded-xl border border-white/10 bg-[#121319] hover:border-white/25 hover:bg-[#1F222D] disabled:opacity-50 px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Scissors className="w-4 h-4 text-[#7DD3FC] shrink-0" weight="duotone" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#F4F5F8] truncate">
                {eliminatedUsedOnCurrent
                  ? '50:50 Aktif'
                  : questionType !== 'mcq'
                  ? '50:50 (Khusus PG)'
                  : '50:50 Hapus 2 Opsi'}
              </span>
            </span>
            <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-300">
              Gratis
            </span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Panel Pendamping Desktop (Sticky di Kolom Kanan) */}
      <aside className="hidden lg:block sticky top-24 space-y-4">
        <div className="console-surface rounded-2xl p-4 space-y-4">
          <div className="relative rounded-xl overflow-hidden bg-[#121319] border border-white/[0.08] aspect-square">
            <AnimatePresence mode="wait">
              <motion.img
                key={companion.artPath}
                src={companion.artPath}
                alt={`Ilustrasi pendamping: ${companion.badgeLabel}`}
                width={260}
                height={260}
                initial={reduced ? false : { opacity: 0.65, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0.7 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <span className="absolute left-3 top-3 px-2.5 py-1 rounded-lg bg-[#0D0E12]/85 border border-white/15 text-[11px] font-mono font-bold text-[#F4F5F8]">
              {companion.badgeLabel}
            </span>
          </div>

          <p className="rounded-xl bg-[#1F222D] border border-white/[0.08] p-3 text-xs text-[#E5E7EB] leading-relaxed">
            {companion.message}
          </p>

          <div className="pt-2 border-t border-white/[0.08]">{studyHelperButtons}</div>
        </div>
      </aside>

      {/* Bar Pendamping Ringkas Mobile & Tablet */}
      <div className="lg:hidden console-surface rounded-2xl p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={companion.artPath}
              alt={`Ilustrasi pendamping: ${companion.badgeLabel}`}
              width={48}
              height={48}
              className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10"
            />
            <div className="min-w-0">
              <span className="text-xs font-mono font-bold text-[#FCD34D] block truncate">
                {companion.badgeLabel}
              </span>
              <p className="text-xs text-[#A1A8B8] leading-snug mt-0.5 line-clamp-2">
                {companion.message}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {mode === 'practice' && (
              <button
                type="button"
                onClick={onOpenFormulaHelper}
                className="min-h-[44px] shrink-0 px-2.5 py-2 rounded-xl bg-[#121319] border border-sky-400/40 text-xs font-semibold text-[#F4F5F8] inline-flex items-center gap-1"
              >
                <FunctionIcon className="w-4 h-4 text-[#7DD3FC]" weight="duotone" aria-hidden="true" />
                <span>Rumus</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileToolsOpen((prev) => !prev)}
              aria-expanded={mobileToolsOpen}
              className="min-h-[44px] shrink-0 px-2.5 py-2 rounded-xl bg-[#1F222D] border border-white/10 text-xs font-semibold text-[#F4F5F8] inline-flex items-center gap-1"
            >
              <span>Bantuan</span>
              {mobileToolsOpen ? (
                <CaretUp className="w-4 h-4" weight="bold" aria-hidden="true" />
              ) : (
                <CaretDown className="w-4 h-4" weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileToolsOpen && <div className="pt-2 border-t border-white/[0.08]">{studyHelperButtons}</div>}
      </div>
    </>
  );
}
