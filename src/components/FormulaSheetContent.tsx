import { useEffect, useMemo, useState } from 'react';
import { FileText, MagnifyingGlass, X } from '@phosphor-icons/react';
import type { CourseDefinition } from '../types/quiz';
import { getCourseFormulaSheet } from '../data/formulas';
import { COURSE_THEMES } from '../utils/gamification';
import { playClick } from '../utils/sound';
import { MathText } from './MathText';

interface FormulaSheetContentProps {
  course: CourseDefinition;
  activeTopic?: string;
  compact?: boolean;
}

export function FormulaSheetContent({
  course,
  activeTopic,
  compact = false,
}: FormulaSheetContentProps) {
  const sheet = getCourseFormulaSheet(course.id);
  const theme = COURSE_THEMES[course.id];

  const resolveInitialTopic = (topic?: string) =>
    topic && sheet.groups.some((g) => g.topic === topic) ? topic : 'all';

  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>(() =>
    resolveInitialTopic(activeTopic),
  );

  useEffect(() => {
    setSelectedTopic(resolveInitialTopic(activeTopic));
  }, [activeTopic, course.id]);

  const normalizedQuery = query.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const visibleGroups = useMemo(() => {
    return sheet.groups
      .filter((group) => {
        if (isSearching) return true;
        return selectedTopic === 'all' || group.topic === selectedTopic;
      })
      .map((group) => {
        if (!isSearching) return group;
        const topicMatches =
          group.topic.toLowerCase().includes(normalizedQuery) ||
          group.summary.toLowerCase().includes(normalizedQuery);
        if (topicMatches) return group;

        const filteredEntries = group.entries.filter((entry) =>
          [entry.title, entry.formula, entry.note, entry.sourceFile]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery),
        );
        return { ...group, entries: filteredEntries };
      })
      .filter((group) => group.entries.length > 0);
  }, [isSearching, normalizedQuery, selectedTopic, sheet.groups]);

  return (
    <div className="space-y-4">
      {/* Bar Pencarian & Filter Bab */}
      <div className="space-y-3">
        <div className="relative">
          <MagnifyingGlass
            className="w-4 h-4 text-[#A1A8B8] pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
            weight="bold"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari rumus, istilah, atau nama hukum..."
            aria-label="Cari rumus atau istilah materi"
            className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#121319] pl-10 pr-11 py-2.5 text-sm text-[#F4F5F8] placeholder:text-[#8E95A6] focus:border-[#F59E0B] focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                playClick();
                setQuery('');
              }}
              aria-label="Hapus kata kunci pencarian"
              className="w-11 h-11 absolute right-0 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#A1A8B8] hover:text-[#F4F5F8]"
            >
              <X className="w-4 h-4" weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>

        {isSearching ? (
          <p className="text-xs text-[#A1A8B8]">
            Menampilkan hasil pencarian di semua bab untuk{' '}
            <strong className="text-[#F4F5F8]">&ldquo;{query.trim()}&rdquo;</strong>
          </p>
        ) : (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bab materi">
            <button
              type="button"
              onClick={() => {
                playClick();
                setSelectedTopic('all');
              }}
              aria-pressed={selectedTopic === 'all'}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                selectedTopic === 'all'
                  ? 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]'
                  : 'bg-[#121319] border-white/10 text-[#A1A8B8] hover:text-[#F4F5F8] hover:border-white/25'
              }`}
            >
              Semua Bab ({sheet.groups.length})
            </button>
            {sheet.groups.map((group) => {
              const selected = selectedTopic === group.topic;
              const isCurrentQuestionTopic = activeTopic === group.topic;
              return (
                <button
                  key={group.topic}
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedTopic(group.topic);
                  }}
                  aria-pressed={selected}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-2 text-left ${
                    selected
                      ? 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]'
                      : 'bg-[#121319] border-white/10 text-[#D1D5DB] hover:text-[#F4F5F8] hover:border-white/25'
                  }`}
                >
                  <span>{group.topic}</span>
                  {isCurrentQuestionTopic && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                        selected
                          ? 'bg-[#0D0E12] text-[#FCD34D]'
                          : 'bg-amber-400/15 text-[#FCD34D] border border-amber-400/35'
                      }`}
                    >
                      Soal Aktif
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Daftar Kelompok Rumus & Kaidah */}
      {visibleGroups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#121319] p-6 text-center space-y-3">
          <p className="text-sm text-[#A1A8B8]">
            Tidak ada rumus atau istilah yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              playClick();
              setQuery('');
              setSelectedTopic('all');
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F4F5F8] text-[#0D0E12] text-xs font-bold"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {visibleGroups.map((group) => (
            <section
              key={group.topic}
              className="console-surface rounded-2xl p-4 sm:p-5 space-y-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#F4F5F8]">{group.topic}</h3>
                  {activeTopic === group.topic && (
                    <span
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold"
                      style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                    >
                      Bab Soal Aktif
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#A1A8B8] leading-relaxed">{group.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {group.sourceFiles.map((file) => (
                    <span
                      key={file}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#121319] border border-white/10 px-2.5 py-1 text-[11px] font-mono text-[#A1A8B8]"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" weight="duotone" aria-hidden="true" />
                      {file}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={
                  compact
                    ? 'grid grid-cols-1 gap-3'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-3.5'
                }
              >
                {group.entries.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-xl border border-white/10 bg-[#121319] p-4 space-y-2.5 min-w-0"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#F4F5F8] leading-snug">
                        {entry.title}
                      </h4>
                      <span className="shrink-0 rounded-md bg-[#1F222D] border border-white/10 px-2 py-0.5 text-[10px] font-mono text-[#A1A8B8] max-w-[160px] truncate">
                        {entry.sourceFile}
                      </span>
                    </div>

                    <div className="rounded-lg bg-[#0D0E12] border border-white/[0.08] px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F5F8] leading-relaxed overflow-x-auto">
                      <MathText text={entry.formula} />
                    </div>

                    <div className="text-xs text-[#D1D5DB] leading-relaxed">
                      <MathText text={entry.note} />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
