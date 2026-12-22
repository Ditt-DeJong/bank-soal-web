import { useEffect, useMemo, useState } from 'react';
import { FileText, MagnifyingGlass, X } from '@phosphor-icons/react';
import type { CourseDefinition } from '../types/quiz';
import { getCourseFormulaSheet } from '../data/formulas';
import { COURSE_THEMES } from '../utils/courseThemes';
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
      <div className="space-y-3">
        <div className="relative">
          <MagnifyingGlass
            className="w-4 h-4 text-[#486581] pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
            weight="bold"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari rumus, istilah, atau nama hukum..."
            aria-label="Cari rumus atau istilah materi"
            className="w-full min-h-[44px] rounded-xl border border-[#8EB3D1] bg-white pl-10 pr-11 py-2.5 text-sm text-[#102A43] placeholder:text-[#627D98] focus:border-[#145399] focus:ring-2 focus:ring-[#145399]/20 focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus kata kunci pencarian"
              className="w-11 h-11 absolute right-0 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#486581] hover:text-[#102A43]"
            >
              <X className="w-4 h-4" weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>

        {isSearching ? (
          <p className="text-xs text-[#486581]">
            Menampilkan hasil pencarian di semua bab untuk{' '}
            <strong className="text-[#102A43]">&ldquo;{query.trim()}&rdquo;</strong>
          </p>
        ) : (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bab materi">
            <button
              type="button"
              onClick={() => setSelectedTopic('all')}
              aria-pressed={selectedTopic === 'all'}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                selectedTopic === 'all'
                  ? 'bg-[#145399] text-white border-[#145399]'
                  : 'bg-white border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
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
                  onClick={() => setSelectedTopic(group.topic)}
                  aria-pressed={selected}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-2 text-left ${
                    selected
                      ? 'bg-[#145399] text-white border-[#145399]'
                      : 'bg-white border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
                  }`}
                >
                  <span>{group.topic}</span>
                  {isCurrentQuestionTopic && (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                        selected
                          ? 'bg-[#F9C846] text-[#102A43]'
                          : 'bg-[#FFFBEB] text-[#92400E] border border-[#FCD34D]'
                      }`}
                    >
                      Aktif
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {visibleGroups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#8EB3D1] bg-white p-6 text-center space-y-3">
          <p className="text-sm text-[#486581]">
            Tidak ada rumus atau istilah yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedTopic('all');
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#145399] text-white text-xs font-bold"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {visibleGroups.map((group) => (
            <section
              key={group.topic}
              className="card-daylight rounded-2xl p-4 sm:p-5 space-y-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#102A43]">{group.topic}</h3>
                  {activeTopic === group.topic && (
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border border-[#D5E6F3]"
                      style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                    >
                      Bab Soal Aktif
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#486581] leading-relaxed">{group.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {group.sourceFiles.map((file) => (
                    <span
                      key={file}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#F4FAFF] border border-[#D5E6F3] px-2.5 py-1 text-[11px] font-mono text-[#334E68]"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0 text-[#145399]" weight="duotone" aria-hidden="true" />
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
                    className="rounded-xl border border-[#D5E6F3] bg-[#F8FBFF] p-4 space-y-2.5 min-w-0"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#102A43] leading-snug">
                        {entry.title}
                      </h4>
                      <span className="shrink-0 rounded-md bg-white border border-[#D5E6F3] px-2 py-0.5 text-[10px] font-mono text-[#486581] max-w-[160px] truncate">
                        {entry.sourceFile}
                      </span>
                    </div>

                    <div className="rounded-lg bg-white border border-[#BFD4E6] px-3.5 py-2.5 text-xs sm:text-sm text-[#102A43] leading-relaxed overflow-x-auto">
                      <MathText text={entry.formula} />
                    </div>

                    <div className="text-xs text-[#334E68] leading-relaxed">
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
