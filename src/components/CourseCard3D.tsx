import { useRef, useState } from 'react';
import { ArrowRight, Function as FunctionIcon } from '@phosphor-icons/react';
import type { CourseDefinition } from '../types/quiz';
import type { CourseThemeMeta } from '../utils/courseThemes';

interface CourseCard3DProps {
  course: CourseDefinition;
  theme: CourseThemeMeta;
  answeredCount: number;
  totalQuestions: number;
  accuracy: number;
  onOpenPractice: () => void;
  onOpenFormulas: () => void;
}

export function CourseCard3D({
  course,
  theme,
  answeredCount,
  totalQuestions,
  accuracy,
  onOpenPractice,
  onOpenFormulas,
}: CourseCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const pct = Math.round((answeredCount / Math.max(1, totalQuestions)) * 100);

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    return !reduced && !coarse;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 11;
    const rx = (0.5 - py) * 11;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      className="card-3d-stage h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        style={{
          borderColor: tilt.active ? theme.accentHex : theme.pastelBorder,
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-3px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          boxShadow: tilt.active
            ? '0 22px 36px -18px rgba(16, 42, 67, 0.24), 0 4px 10px -4px rgba(16, 42, 67, 0.08)'
            : '0 10px 24px -16px rgba(16, 42, 67, 0.14), 0 2px 6px -2px rgba(16, 42, 67, 0.06)',
        }}
        className="card-3d-inner relative h-full rounded-[24px] bg-white border p-3.5 flex flex-col overflow-hidden"
      >
        {tilt.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] z-20"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.42), transparent 55%)`,
            }}
          />
        )}

        <button
          type="button"
          onClick={onOpenPractice}
          style={{ backgroundColor: theme.pastelBg, borderColor: theme.pastelBorder }}
          className="relative w-full aspect-[4/3] rounded-[18px] border overflow-hidden mb-3.5 block group text-left"
          aria-label={`Buka mata kuliah ${course.name}`}
        >
          <img
            src={theme.artPath}
            alt={`Ilustrasi 3D ${course.name}`}
            width={320}
            height={240}
            className="card-3d-lift w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span
            style={{ backgroundColor: '#FFFFFF', color: theme.tintText, borderColor: theme.pastelBorder }}
            className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border shadow-sm tabular-nums"
          >
            {course.topics.length} bab
          </span>
        </button>

        <div className="flex-1 flex flex-col px-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display text-[19px] font-semibold text-[#102A43] leading-snug truncate">
                {theme.cardTitle}
              </h3>
              <p className="text-xs font-medium text-[#486581] truncate mt-0.5">
                {theme.cardSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-3 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#334E68] tabular-nums">
              <span>{answeredCount}/{totalQuestions} soal</span>
              <span>{answeredCount > 0 ? `Akurasi ${accuracy}%` : 'Belum mulai'}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#E6F0F8] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: theme.accentHex }}
              />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EBF2F8] flex items-center gap-2 mt-auto">
            <button
              type="button"
              onClick={onOpenPractice}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#145399] hover:bg-[#104580] text-white px-3 text-xs font-bold transition-colors"
            >
              <span>Mulai</span>
              <ArrowRight className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenFormulas}
              aria-label={`Buka rumus ${course.shortName}`}
              className="min-h-[44px] px-3 rounded-xl border border-[#8EB3D1] bg-[#F4FAFF] hover:bg-[#E6F4FF] text-[#102A43] text-xs font-semibold inline-flex items-center gap-1 transition-colors"
            >
              <FunctionIcon className="w-4 h-4 text-[#145399]" weight="duotone" aria-hidden="true" />
              <span>Rumus</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
