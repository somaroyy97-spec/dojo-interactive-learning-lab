import type { ProgramDef, SubjectId } from '../types/lab';
import { C_PROGRAMS } from './cPrograms';
import { PYTHON_PROGRAMS } from './pythonPrograms';
import { DSA_PROGRAMS } from './dsaPrograms';
import { DBMS_PROGRAMS } from './dbmsSeed';
import { WEB_DEV_PROGRAMS } from './webDevPrograms';

export const ALL_PROGRAMS: ProgramDef[] = [
  ...C_PROGRAMS,
  ...PYTHON_PROGRAMS,
  ...DSA_PROGRAMS,
  ...DBMS_PROGRAMS,
  ...WEB_DEV_PROGRAMS,
];

export function isProgramImplemented(program: ProgramDef): boolean {
  if (program.kind === 'web-playground') {
    return program.availability === 'ready';
  }
  return true;
}

export const IMPLEMENTED_PROGRAMS: ProgramDef[] = ALL_PROGRAMS.filter(isProgramImplemented);

export const REGISTERED_ONLY_PROGRAMS: ProgramDef[] = ALL_PROGRAMS.filter(
  (program) => !isProgramImplemented(program)
);

export function getProgramsBySubject(subjectId: SubjectId): ProgramDef[] {
  return ALL_PROGRAMS.filter((program) => program.subjectId === subjectId).sort(
    (a, b) => a.order - b.order
  );
}

export function getImplementedProgramsBySubject(subjectId: SubjectId): ProgramDef[] {
  return getProgramsBySubject(subjectId).filter(isProgramImplemented);
}

export function getProgramById(programId: string): ProgramDef | undefined {
  return ALL_PROGRAMS.find((program) => program.id === programId);
}

export function getAdjacentPrograms(programId: string): {
  previous: ProgramDef | null;
  next: ProgramDef | null;
} {
  const current = getProgramById(programId);
  if (!current) return { previous: null, next: null };
  const list = getProgramsBySubject(current.subjectId);
  const idx = list.findIndex((item) => item.id === programId);
  return {
    previous: idx > 0 ? list[idx - 1] : null,
    next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
  };
}
