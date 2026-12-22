import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outCourses = path.join(rootDir, '.tmp-vv-courses.mjs');
const outVariants = path.join(rootDir, '.tmp-vv-variants.mjs');
const outGrading = path.join(rootDir, '.tmp-vv-grading.mjs');

const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;

function checkText(label, text, errors) {
  if (typeof text !== 'string') return;
  if (/\bNaN\b|\bInfinity\b|\bundefined\b/.test(text)) {
    errors.push(`[${label}] Mengandung NaN/Infinity/undefined`);
  }
  if (text.includes('\u2014')) {
    errors.push(`[${label}] Mengandung em dash`);
  }
  if (emojiRegex.test(text)) {
    errors.push(`[${label}] Mengandung emoji`);
  }
  mathRegex.lastIndex = 0;
  let m;
  while ((m = mathRegex.exec(text)) !== null) {
    const expr = m[1] ?? m[2];
    const isBlock = m[1] !== undefined;
    try {
      katex.renderToString(expr, { displayMode: isBlock, throwOnError: true, strict: false });
    } catch (err) {
      errors.push(`[${label}] KaTeX error: ${err.message} | Expr: ${expr}`);
    }
  }
}

try {
  await Promise.all([
    build({
      entryPoints: [path.join(rootDir, 'src/data/courses.ts')],
      outfile: outCourses,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
    }),
    build({
      entryPoints: [path.join(rootDir, 'src/utils/variants/index.ts')],
      outfile: outVariants,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
    }),
    build({
      entryPoints: [path.join(rootDir, 'src/utils/grading.ts')],
      outfile: outGrading,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
    }),
  ]);

  const { COURSES } = await import(pathToFileURL(outCourses).href);
  const {
    MAX_NUMBER_VARIANTS,
    getQuestionVariant,
    getVariantSupportedIds,
    hasNumberVariants,
  } = await import(pathToFileURL(outVariants).href);
  const { createExampleAnswer, gradeQuestion } = await import(pathToFileURL(outGrading).href);

  const errors = [];
  const allQuestions = new Map();
  for (const c of COURSES) {
    for (const q of c.questions) {
      allQuestions.set(q.id, q);
    }
  }

  const supportedIds = getVariantSupportedIds().sort();
  let totalVariantsChecked = 0;
  const byCourse = {};

  for (const id of supportedIds) {
    const base = allQuestions.get(id);
    if (!base) {
      errors.push(`[${id}] ID terdaftar di variants namun tidak ada di COURSES`);
      continue;
    }
    byCourse[base.courseId] = (byCourse[base.courseId] ?? 0) + 1;

    const fingerprints = new Set([JSON.stringify({ prompt: base.prompt, visual: base.visual })]);

    for (let v = 1; v <= MAX_NUMBER_VARIANTS; v++) {
      totalVariantsChecked++;
      const variant = getQuestionVariant(base, v);
      const label = `${id}#v${v}`;

      if (variant.id !== base.id || variant.type !== base.type || variant.topic !== base.topic) {
        errors.push(`[${label}] Metadata id/type/topic berubah`);
      }

      const fp = JSON.stringify({ prompt: variant.prompt, visual: variant.visual });
      if (fingerprints.has(fp)) {
        errors.push(`[${label}] Duplikat prompt+visual dengan versi sebelumnya`);
      }
      fingerprints.add(fp);

      checkText(`${label}.prompt`, variant.prompt, errors);
      checkText(`${label}.explanation`, variant.explanation, errors);
      if (variant.type === 'mcq') {
        const optSet = new Set(variant.options.map((o) => o.trim()));
        if (optSet.size !== variant.options.length) {
          errors.push(`[${label}] Opsi MCQ tidak unik`);
        }
        if (variant.correctIndex < 0 || variant.correctIndex >= variant.options.length) {
          errors.push(`[${label}] correctIndex di luar batas`);
        }
        variant.options.forEach((o, i) => checkText(`${label}.opt${i}`, o, errors));
      }

      if (variant.type === 'journal-entry') {
        let debitSum = 0;
        let creditSum = 0;
        for (const e of variant.expectedEntries) {
          if (!Number.isFinite(e.amount) || e.amount <= 0) {
            errors.push(`[${label}] Nominal jurnal tidak valid: ${e.amount}`);
          }
          if (e.side === 'debit') debitSum += e.amount;
          else creditSum += e.amount;
        }
        if (Math.abs(debitSum - creditSum) > 0.01) {
          errors.push(`[${label}] Jurnal tidak seimbang: D=${debitSum} K=${creditSum}`);
        }
      }

      const exampleAns = createExampleAnswer(variant);
      const grade = gradeQuestion(variant, exampleAns);
      if (!grade.isCorrect) {
        errors.push(`[${label}] Gagal auto-grading kunci jawaban sendiri: ${grade.feedback ?? ''}`);
      }
    }

    if (!hasNumberVariants(id)) {
      errors.push(`[${id}] hasNumberVariants mengembalikan false`);
    }
  }

  console.log('\n=== VALIDASI VARIAN ANGKA ===');
  for (const [cid, count] of Object.entries(byCourse)) {
    console.log(`- ${cid.padEnd(10)} | ${count} soal berangka (${count * MAX_NUMBER_VARIANTS} varian)`);
  }
  console.log(`Total: ${supportedIds.length} soal didukung, ${totalVariantsChecked} varian diuji.`);

  if (errors.length > 0) {
    console.error(`\nDITEMUKAN ${errors.length} ERROR:`);
    errors.slice(0, 60).forEach((e) => console.error('  ' + e));
    if (errors.length > 60) console.error(`  ... +${errors.length - 60} error lainnya`);
    process.exitCode = 1;
  } else {
    console.log('VALIDASI VARIAN PASS: 0 error.');
  }
} finally {
  for (const f of [outCourses, outVariants, outGrading]) {
    fs.rmSync(f, { force: true });
  }
}
