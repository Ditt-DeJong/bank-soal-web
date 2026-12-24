import type { CourseDefinition, CourseId } from '../types/quiz';
import { agamaCourse } from './agama';
import { akuntansiCourse } from './akuntansi';
import { dtiCourse } from './dti';
import { ekonomiCourse } from './ekonomi';
import { englishCourse } from './english';
import { manajemenCourse } from './manajemen';
import { matpemCourse } from './matpem';
import { pancasilaCourse } from './pancasila';
import { simCourse } from './sim';

export const COURSES: CourseDefinition[] = [
  agamaCourse,
  akuntansiCourse,
  dtiCourse,
  ekonomiCourse,
  englishCourse,
  manajemenCourse,
  matpemCourse,
  pancasilaCourse,
  simCourse,
];

export function getCourseById(id: CourseId): CourseDefinition | undefined {
  return COURSES.find((c) => c.id === id);
}
