import type { ProgramDef, SubjectInfo } from '../types/lab';

export interface CatalogSearchResults {
  subjects: SubjectInfo[];
  programs: ProgramDef[];
  totalMatches: number;
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function searchCatalog(
  rawQuery: string,
  subjects: SubjectInfo[],
  programs: ProgramDef[]
): CatalogSearchResults {
  const query = normalize(rawQuery);
  if (!query) {
    return {
      subjects,
      programs: [],
      totalMatches: subjects.length,
    };
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  const subjectById = new Map(subjects.map((s) => [s.id, s]));

  const scoredSubjects = subjects
    .map((subject) => {
      const haystack = [
        subject.title,
        subject.shortTitle,
        subject.courseCode,
        subject.subtitle,
        subject.runtimeLabel,
        subject.referenceLanguage,
      ]
        .join(' ')
        .toLowerCase();

      if (!tokens.every((token) => haystack.includes(token))) {
        return null;
      }

      let score = 0;
      const titleLower = subject.title.toLowerCase();
      const codeLower = subject.courseCode.toLowerCase();
      if (titleLower === query || codeLower === query) score += 100;
      else if (titleLower.startsWith(query) || codeLower.startsWith(query)) score += 60;
      else if (titleLower.includes(query)) score += 40;
      else score += 20;

      return { subject, score };
    })
    .filter((entry): entry is { subject: SubjectInfo; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score);

  const scoredPrograms = programs
    .map((program) => {
      const subject = subjectById.get(program.subjectId);
      const orderStr = String(program.order).padStart(2, '0');
      const webExtras =
        program.kind === 'web-playground'
          ? [program.category, program.libraries.join(' '), program.focusTags.join(' ')]
          : [];
      const haystack = [
        program.title,
        program.shortDescription,
        program.conceptNote,
        program.referenceLanguage,
        ...webExtras,
        orderStr,
        String(program.order),
        subject?.title ?? '',
        subject?.shortTitle ?? '',
        subject?.courseCode ?? '',
      ]
        .join(' ')
        .toLowerCase();

      if (!tokens.every((token) => haystack.includes(token))) {
        return null;
      }

      let score = 0;
      const titleLower = program.title.toLowerCase();
      if (titleLower === query) score += 120;
      else if (titleLower.startsWith(query)) score += 80;
      else if (titleLower.includes(query)) score += 55;
      else if (
        program.kind === 'web-playground' &&
        (program.category.toLowerCase().includes(query) ||
          program.focusTags.some((t) => t.toLowerCase().includes(query)))
      ) {
        score += 42;
      } else {
        score += 20;
      }

      return { program, score };
    })
    .filter((entry): entry is { program: ProgramDef; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score || a.program.order - b.program.order);

  return {
    subjects: scoredSubjects.map((s) => s.subject),
    programs: scoredPrograms.map((p) => p.program),
    totalMatches: scoredSubjects.length + scoredPrograms.length,
  };
}
