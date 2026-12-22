import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'block'; value: string };

/**
 * Merender teks dengan dukungan blok $$...$$ dan inline $...$ menggunakan KaTeX.
 * Nominal uang seperti "$500" atau "$13.000" yang hanya memiliki satu tanda '$'
 * tidak akan terdeteksi sebagai pembuka ekspresi matematika yang tidak tertutup.
 */
function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    // Lewati hanya jika tampak seperti dua nominal uang dolar dalam satu kalimat (mis. "$100 ... $200")
    // Jangan lewati ekspresi matematika seperti "$16 = 2^4$" atau "$2 + 3 = 5$".
    if (
      match[2] !== undefined &&
      !/[=^_\\+\-*/<>]/.test(match[2]) &&
      /^\d+(?:[.,]\d{3})*(?:[.,]\d{1,2})?\s+[\s\S]*\d$/.test(match[2])
    ) {
      continue;
    }

    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }

    if (match[1] !== undefined) {
      segments.push({ kind: 'block', value: match[1] });
    } else if (match[2] !== undefined) {
      segments.push({ kind: 'inline', value: match[2] });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  // Mendukung **bold**, *italic* (tidak memotong spasi atau simbol perkalian), dan `code`
  const tokenRegex = /(\*\*[^*\n]+?\*\*|\*[^*\s][^*\n]*?\*|`[^`\n]+?`)/g;
  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    const tok = match[0];
    if (tok.startsWith('**') && tok.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="font-semibold text-[#102A43]">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else if (tok.startsWith('*') && tok.endsWith('*')) {
      parts.push(
        <em key={match.index} className="italic text-[#334E68]">
          {tok.slice(1, -1)}
        </em>,
      );
    } else if (tok.startsWith('`') && tok.endsWith('`')) {
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded-md bg-[#EBF4FA] border border-[#C9DFEF] text-[0.88em] font-mono text-[#102A43]"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    }
    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts;
}

export function MathText({ text, className = '' }: MathTextProps) {
  const segments = parseMathSegments(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return (
            <span key={idx} className="whitespace-pre-line">
              {renderInlineMarkdown(seg.value)}
            </span>
          );
        }

        const html = katex.renderToString(seg.value, {
          displayMode: seg.kind === 'block',
          throwOnError: false,
          strict: false,
        });

        if (seg.kind === 'block') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        const isLongFormula = seg.value.length > 42;
        return (
          <span
            key={idx}
            className={
              isLongFormula
                ? 'block max-w-full overflow-x-auto py-1 my-0.5'
                : 'inline whitespace-nowrap align-baseline'
            }
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
