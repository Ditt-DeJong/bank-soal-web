import type { Question } from '../../types/quiz';
import { akuntansiVariantMap } from './akuntansiVariants';
import { dtiVariantMap } from './dtiVariants';
import { ekonomiVariantMap } from './ekonomiVariants';
import { MAX_NUMBER_VARIANTS, type VariantGenerator } from './helpers';
import { matpemVariantMap } from './matpemVariants';

export { MAX_NUMBER_VARIANTS };

const VARIANT_GENERATORS: Record<string, VariantGenerator> = {
  ...akuntansiVariantMap,
  ...ekonomiVariantMap,
  ...dtiVariantMap,
  ...matpemVariantMap,
};

export function hasNumberVariants(questionId: string): boolean {
  return Boolean(VARIANT_GENERATORS[questionId]);
}

export function getVariantSupportedIds(): string[] {
  return Object.keys(VARIANT_GENERATORS);
}

/**
 * Mengembalikan soal asli untuk variantIndex 0, atau varian angka ke-1..5
 * yang sudah dihitung ulang secara eksak untuk questionId yang didukung.
 */
export function getQuestionVariant(base: Question, variantIndex: number): Question {
  if (variantIndex <= 0) return base;
  const gen = VARIANT_GENERATORS[base.id];
  if (!gen) return base;
  const clamped = Math.min(MAX_NUMBER_VARIANTS, Math.max(1, Math.floor(variantIndex)));
  return gen(clamped, base);
}
