import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outFile = path.join(rootDir, '.tmp-validate-courses.mjs');

try {
  await build({
    entryPoints: [path.join(rootDir, 'src/data/courses.ts')],
    outfile: outFile,
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });

  const { COURSES } = await import(pathToFileURL(outFile).href);

  const errors = [];
  const seenIds = new Set();

  if (COURSES.length !== 9) {
    errors.push(`Expected 9 courses, got ${COURSES.length}`);
  }

  console.log('\n=== RINGKASAN VALIDASI BANK SOAL ===');
  for (const course of COURSES) {
    const qCount = course.questions.length;
    if (qCount !== 110) {
      errors.push(`[${course.id}] Jumlah soal harus 110 (100 reguler + 10 esai), ditemukan ${qCount}`);
    }

    const typeCounts = new Map();
    const topicCounts = new Map();

    for (const q of course.questions) {
      if (seenIds.has(q.id)) {
        errors.push(`ID duplikat: ${q.id}`);
      }
      seenIds.add(q.id);

      if (q.courseId !== course.id) {
        errors.push(`[${q.id}] courseId tidak cocok (${q.courseId} != ${course.id})`);
      }
      if (!q.instruction || !q.instruction.trim()) {
        errors.push(`[${q.id}] instruction kosong`);
      }
      if (!q.prompt || !q.prompt.trim()) {
        errors.push(`[${q.id}] prompt kosong`);
      }
      if (!q.explanation || !q.explanation.trim()) {
        errors.push(`[${q.id}] explanation kosong`);
      }

      typeCounts.set(q.type, (typeCounts.get(q.type) ?? 0) + 1);
      topicCounts.set(q.topic, (topicCounts.get(q.topic) ?? 0) + 1);

      // Validasi integritas jawaban per tipe
      switch (q.type) {
        case 'mcq':
          if (!Array.isArray(q.options) || q.options.length < 2) {
            errors.push(`[${q.id}] mcq options kurang`);
          } else if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
            errors.push(`[${q.id}] mcq correctIndex di luar batas`);
          }
          break;
        case 'multi-select':
          if (!Array.isArray(q.correctIndices) || q.correctIndices.length < 1) {
            errors.push(`[${q.id}] multi-select correctIndices kosong`);
          } else {
            const u = new Set(q.correctIndices);
            if (u.size !== q.correctIndices.length) {
              errors.push(`[${q.id}] multi-select correctIndices duplikat`);
            }
            for (const i of q.correctIndices) {
              if (i < 0 || i >= q.options.length) {
                errors.push(`[${q.id}] multi-select indeks di luar batas`);
              }
            }
          }
          break;
        case 'true-false':
          if (typeof q.correctAnswer !== 'boolean' || !q.statement?.trim()) {
            errors.push(`[${q.id}] true-false statement/correctAnswer tidak valid`);
          }
          break;
        case 'matching':
          if (!Array.isArray(q.pairs) || q.pairs.length < 3) {
            errors.push(`[${q.id}] matching pairs < 3`);
          } else if (q.pairs.some((p) => !p.left?.trim() || !p.right?.trim())) {
            errors.push(`[${q.id}] matching pair ada yang kosong`);
          }
          break;
        case 'fill-blank':
          if (!Array.isArray(q.blanks) || q.blanks.length < 1) {
            errors.push(`[${q.id}] fill-blank blanks kosong`);
          } else if (q.blanks.some((b) => !b.acceptedAnswers || b.acceptedAnswers.length === 0)) {
            errors.push(`[${q.id}] fill-blank acceptedAnswers kosong`);
          }
          break;
        case 'journal-entry': {
          const d = q.expectedEntries
            .filter((e) => e.side === 'debit')
            .reduce((s, e) => s + e.amount, 0);
          const k = q.expectedEntries
            .filter((e) => e.side === 'credit')
            .reduce((s, e) => s + e.amount, 0);
          if (d <= 0 || Math.abs(d - k) > 0.01) {
            errors.push(`[${q.id}] journal-entry tidak seimbang (D=${d}, K=${k})`);
          }
          const avail = new Set(q.availableAccounts);
          for (const e of q.expectedEntries) {
            if (!avail.has(e.account)) {
              errors.push(`[${q.id}] akun "${e.account}" tidak ada di availableAccounts`);
            }
          }
          break;
        }
        case 'truth-table':
          if (!Array.isArray(q.rows) || q.rows.length < 2) {
            errors.push(`[${q.id}] truth-table rows < 2`);
          } else {
            for (const r of q.rows) {
              if (!q.valueLabels.includes(r.expected)) {
                errors.push(`[${q.id}] truth-table expected "${r.expected}" bukan bagian dari ${q.valueLabels}`);
              }
            }
          }
          break;
        case 'ordering':
          if (!Array.isArray(q.items) || q.items.length < 3) {
            errors.push(`[${q.id}] ordering items < 3`);
          }
          break;
        case 'essay':
          if (!q.modelAnswer || !q.modelAnswer.trim()) {
            errors.push(`[${q.id}] essay modelAnswer kosong`);
          }
          if (!Array.isArray(q.rubric) || q.rubric.length < 3) {
            errors.push(`[${q.id}] essay rubric harus punya minimal 3 poin`);
          } else {
            const rubricIds = new Set();
            let weightSum = 0;
            for (const r of q.rubric) {
              if (!r.id?.trim() || rubricIds.has(r.id)) {
                errors.push(`[${q.id}] essay rubric id kosong/duplikat: ${r.id}`);
              }
              rubricIds.add(r.id);
              if (!r.label?.trim()) {
                errors.push(`[${q.id}] essay rubric label kosong (${r.id})`);
              }
              if (!Number.isInteger(r.weight) || r.weight <= 0) {
                errors.push(`[${q.id}] essay rubric weight tidak valid (${r.id}: ${r.weight})`);
              }
              if (!Array.isArray(r.keywords) || r.keywords.length < 2) {
                errors.push(`[${q.id}] essay rubric keywords < 2 (${r.id})`);
              }
              weightSum += r.weight;
            }
            if (weightSum !== 100) {
              errors.push(`[${q.id}] essay total bobot rubrik harus 100, ditemukan ${weightSum}`);
            }
          }
          break;
        default:
          errors.push(`[${q.id}] tipe tidak dikenal: ${q.type}`);
      }
    }

    // Cek setiap meta type punya >= 10 soal & punya solvedExample
    const exampleTypes = new Set(course.solvedExamples.map((e) => e.type));
    for (const meta of course.questionTypeMeta) {
      const cnt = typeCounts.get(meta.type) ?? 0;
      if (cnt < 10) {
        errors.push(`[${course.id}] bentuk "${meta.type}" hanya punya ${cnt} soal (minimal 10)`);
      }
      if (!exampleTypes.has(meta.type)) {
        errors.push(`[${course.id}] belum ada solvedExample untuk bentuk "${meta.type}"`);
      }
    }

    for (const ex of course.solvedExamples) {
      if (seenIds.has(ex.question.id)) {
        errors.push(`[${course.id}] ID contoh soal ${ex.question.id} bentrok dengan soal bank`);
      }
      seenIds.add(ex.question.id);
    }

    const typeSummary = Array.from(typeCounts.entries())
      .map(([k, v]) => `${k}:${v}`)
      .join(', ');
    console.log(
      `- ${course.id.padEnd(10)} | Total: ${qCount} | Contoh: ${course.solvedExamples.length} | Bentuk: [${typeSummary}]`,
    );
  }

  if (errors.length > 0) {
    console.error('\n❌ VALIDASI GAGAL:');
    for (const err of errors) console.error('  -', err);
    process.exitCode = 1;
  } else {
    console.log(`\n✅ VALIDASI PASS: ${COURSES.length} mata kuliah, ${seenIds.size} item unik terverifikasi.`);
  }
} finally {
  if (fs.existsSync(outFile)) fs.unlinkSync(outFile);
}
