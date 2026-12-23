import { CheckCircle, MinusCircle, Robot, WarningCircle, XCircle } from '@phosphor-icons/react';
import type { EssayQuestion as EssayQuestionType, EssayUserAnswer } from '../../types/quiz';
import { MathText } from '../MathText';

interface Props {
  question: EssayQuestionType;
  value: EssayUserAnswer | undefined;
  onChange: (val: EssayUserAnswer) => void;
  mode: 'interactive' | 'review' | 'example';
  isGrading?: boolean;
}

const PROVIDER_META: Record<'gemini' | 'groq' | 'local', { label: string; cls: string }> = {
  gemini: {
    label: 'Dinilai dengan Gemini AI',
    cls: 'bg-[#E6F4FF] text-[#145399] border-[#BFDFF5]',
  },
  groq: {
    label: 'Dinilai dengan Groq AI',
    cls: 'bg-[#EDE9FE] text-[#5B21B6] border-[#D8C7FF]',
  },
  local: {
    label: 'Penilaian Rubrik Lokal',
    cls: 'bg-[#F8FBFF] text-[#334E68] border-[#CBDCEB]',
  },
};

export function EssayQuestion({
  question,
  value,
  onChange,
  mode,
  isGrading = false,
}: Props) {
  const locked = mode !== 'interactive';
  const text = value?.text ?? '';
  const grade = value?.grade;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  if (!locked) {
    return (
      <div className="space-y-3">
        <div className="relative">
          <label htmlFor={`essay-${question.id}`} className="sr-only">
            Jawaban esai
          </label>
          <textarea
            id={`essay-${question.id}`}
            disabled={isGrading}
            value={text}
            onChange={(e) => onChange({ text: e.target.value })}
            rows={6}
            placeholder={
              question.placeholder ??
              'Tulis jawaban uraian Anda dengan jelas dan terstruktur di sini...'
            }
            className="w-full min-h-[160px] rounded-2xl border border-[#8EB3D1] bg-white px-4 py-3.5 text-sm sm:text-[15px] leading-relaxed text-[#102A43] placeholder:text-[#627D98] focus:border-[#145399] focus:ring-2 focus:ring-[#145399]/20 focus:outline-none disabled:bg-[#F8FBFF] disabled:opacity-70 resize-y"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#486581]">
          <span className="font-mono font-semibold text-[#334E68] tabular-nums">
            {wordCount} kata
            {question.minWords ? ` (disarankan minimal ${question.minWords} kata)` : ''}
          </span>
          <span>
            {isGrading
              ? 'Sedang menilai jawaban esai dengan rubrik...'
              : 'Dinilai otomatis sesuai rubrik materi saat diperiksa atau diselesaikan.'}
          </span>
        </div>
      </div>
    );
  }

  const providerInfo = grade ? PROVIDER_META[grade.provider] : null;
  const isPassing = grade ? grade.isCorrect : false;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#D5E6F3] bg-[#F8FBFF] p-4 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-semibold text-[#334E68]">
          <span>{mode === 'example' ? 'Contoh Jawaban Model' : 'Jawaban Anda'}</span>
          <span className="tabular-nums text-[#486581]">{wordCount} kata</span>
        </div>
        {text.trim() ? (
          <div className="text-sm sm:text-[15px] leading-relaxed text-[#102A43] whitespace-pre-line">
            {mode === 'example' ? <MathText text={text} /> : text}
          </div>
        ) : (
          <p className="text-sm italic text-[#64748B]">Tidak ada jawaban yang ditulis.</p>
        )}
      </div>

      {grade && (
        <div className="rounded-2xl border border-[#D5E6F3] bg-white p-4 sm:p-5 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[#E6F0F8]">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border tabular-nums ${
                  isPassing
                    ? 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7]'
                    : grade.score >= 40
                    ? 'bg-[#FFFBEB] text-[#92400E] border-[#FCD34D]'
                    : 'bg-[#FFF1F2] text-[#9F1239] border-[#FDA4AF]'
                }`}
              >
                {isPassing ? (
                  <CheckCircle className="w-4 h-4 text-[#059669]" weight="fill" aria-hidden="true" />
                ) : (
                  <WarningCircle
                    className={`w-4 h-4 ${grade.score >= 40 ? 'text-[#B45309]' : 'text-[#E11D48]'}`}
                    weight="fill"
                    aria-hidden="true"
                  />
                )}
                <span>Skor Rubrik: {grade.score}/100</span>
              </span>

              {providerInfo && mode !== 'example' && (
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${providerInfo.cls}`}
                >
                  <Robot className="w-3.5 h-3.5 shrink-0" weight="duotone" aria-hidden="true" />
                  <span>{providerInfo.label}</span>
                </span>
              )}
            </div>

            <span className="text-[11px] font-medium text-[#486581]">
              Batas tuntas: 70/100
            </span>
          </div>

          <div className="space-y-2.5">
            {grade.criteria.map((item) => {
              const statusBadge =
                item.status === 'full'
                  ? {
                      icon: CheckCircle,
                      iconCls: 'text-[#059669]',
                      boxCls: 'bg-[#ECFDF5] border-[#A7F3D0]',
                      label: 'Terpenuhi',
                      textCls: 'text-[#065F46]',
                    }
                  : item.status === 'partial'
                  ? {
                      icon: MinusCircle,
                      iconCls: 'text-[#B45309]',
                      boxCls: 'bg-[#FFFBEB] border-[#FCD34D]',
                      label: 'Sebagian',
                      textCls: 'text-[#92400E]',
                    }
                  : {
                      icon: XCircle,
                      iconCls: 'text-[#E11D48]',
                      boxCls: 'bg-[#FFF1F2] border-[#FDA4AF]',
                      label: 'Belum',
                      textCls: 'text-[#9F1239]',
                    };
              const StatusIcon = statusBadge.icon;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 ${statusBadge.boxCls}`}
                >
                  <StatusIcon
                    className={`w-4 h-4 shrink-0 mt-0.5 ${statusBadge.iconCls}`}
                    weight="fill"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#102A43]">{item.label}</span>
                      <span className={`font-mono font-semibold tabular-nums shrink-0 ${statusBadge.textCls}`}>
                        {statusBadge.label} ({item.weight} poin)
                      </span>
                    </div>
                    <p className="text-xs text-[#334E68] leading-relaxed">{item.reason}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {grade.feedback && mode !== 'example' && (
            <div className="rounded-xl bg-[#F4FAFF] border border-[#D5E6F3] px-3.5 py-2.5 text-xs sm:text-sm text-[#102A43] leading-relaxed">
              <span className="font-mono font-bold text-[#145399] block text-xs mb-0.5">
                Ulasan evaluator
              </span>
              {grade.feedback}
            </div>
          )}
        </div>
      )}

      {mode === 'review' && (
        <div className="rounded-2xl border border-[#BFD4E6] bg-[#F4FAFF] p-4 space-y-1.5">
          <p className="text-xs font-mono font-bold text-[#145399]">
            Jawaban model (referensi materi)
          </p>
          <div className="text-sm leading-relaxed text-[#102A43]">
            <MathText text={question.modelAnswer} />
          </div>
        </div>
      )}
    </div>
  );
}
