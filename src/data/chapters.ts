import type { ProgramDef, SubjectId } from '../types/lab';

export interface ChapterDefinition {
  id: string;
  subjectId: SubjectId;
  number: string;
  title: string;
  objective: string;
  programIds: string[];
}

export const SUBJECT_CHAPTERS: Record<SubjectId, ChapterDefinition[]> = {
  c: [
    {
      id: 'c-ch1',
      subjectId: 'c',
      number: 'Chapter 01',
      title: 'Foundations & Geometry',
      objective: 'Standard numeric input, formulas, and positive-domain validation.',
      programIds: ['c-add-two-numbers', 'c-rectangle-metrics', 'c-circle-area'],
    },
    {
      id: 'c-ch2',
      subjectId: 'c',
      number: 'Chapter 02',
      title: 'Applied Formulas & Conversions',
      objective: 'Linear temperature transformations and percentage-based payroll calculations.',
      programIds: ['c-celsius-converter', 'c-salary'],
    },
    {
      id: 'c-ch3',
      subjectId: 'c',
      number: 'Chapter 03',
      title: 'Iteration & Number Theory',
      objective: 'Loops, trial division, exact 64-bit factorials, and digit extraction.',
      programIds: ['c-prime-check', 'c-factorial', 'c-armstrong-number'],
    },
    {
      id: 'c-ch4',
      subjectId: 'c',
      number: 'Chapter 04',
      title: 'Sequences & Recursion',
      objective: 'Iterative recurrences and Euclidean recursive call stacks.',
      programIds: ['c-fibonacci', 'c-recursive-gcd'],
    },
  ],
  python: [
    {
      id: 'py-ch1',
      subjectId: 'python',
      number: 'Chapter 01',
      title: 'Control Flow & Assignment',
      objective: 'Nested conditionals without logical operators and single-statement tuple swapping.',
      programIds: ['py-leap-year', 'py-swap-single-assignment'],
    },
    {
      id: 'py-ch2',
      subjectId: 'python',
      number: 'Chapter 02',
      title: 'Payroll & Score Computations',
      objective: 'Allowance/deduction statements and multi-subject percentage formatting.',
      programIds: ['py-salary', 'py-five-marks'],
    },
    {
      id: 'py-ch3',
      subjectId: 'python',
      number: 'Chapter 03',
      title: 'Strings, Lists & Dictionaries',
      objective: 'Two-pointer text inspection, parity partitioning, distinct ranking, and frequency maps.',
      programIds: [
        'py-palindrome',
        'py-separate-odd-even',
        'py-second-distinct-largest',
        'py-word-frequency',
      ],
    },
  ],
  dsa: [
    {
      id: 'dsa-ch1',
      subjectId: 'dsa',
      number: 'Chapter 01',
      title: 'Linear Array Manipulation',
      objective: 'Duplicate scanning and index-based shifting for insertions and deletions.',
      programIds: ['dsa-duplicate-detection', 'dsa-array-insert', 'dsa-array-delete'],
    },
    {
      id: 'dsa-ch2',
      subjectId: 'dsa',
      number: 'Chapter 02',
      title: 'Searching & Sorting Algorithms',
      objective: 'Logarithmic interval halving and comparison-based sorting step traces.',
      programIds: ['dsa-binary-search', 'dsa-bubble-sort', 'dsa-insertion-sort'],
    },
    {
      id: 'dsa-ch3',
      subjectId: 'dsa',
      number: 'Chapter 03',
      title: 'Abstract Data Types (LIFO & FIFO)',
      objective: 'Bounded stack overflow/underflow handling and FIFO waiting-list promotion.',
      programIds: ['dsa-book-stack', 'dsa-railway-queue'],
    },
  ],
  dbms: [
    {
      id: 'dbms-ch1',
      subjectId: 'dbms',
      number: 'Chapter 01',
      title: 'Projection, Selection & Ordering',
      objective: 'Reading relations, filtering rows with WHERE, and sorting with ORDER BY.',
      programIds: ['dbms-display-students', 'dbms-filter-dept2', 'dbms-order-by-name'],
    },
    {
      id: 'dbms-ch2',
      subjectId: 'dbms',
      number: 'Chapter 02',
      title: 'Aggregation, Joins & HAVING',
      objective: 'Grouping records, resolving foreign keys via INNER JOIN, and filtering group aggregates.',
      programIds: ['dbms-group-counts', 'dbms-join-departments', 'dbms-having-gt2'],
    },
  ],
  webdev: [
    {
      id: 'web-ch1',
      subjectId: 'webdev',
      number: 'Chapter 01',
      title: 'JavaScript DOM',
      objective:
        'Client-side validation, multi-step forms, dynamic rendering, list filtering, and CSS filter manipulation.',
      programIds: [
        'web-registration-form',
        'web-multi-step-survey',
        'web-calculator-history',
        'web-dynamic-product-display',
        'web-filter-sort-list',
        'web-image-upload-filters',
      ],
    },
    {
      id: 'web-ch2',
      subjectId: 'webdev',
      number: 'Chapter 02',
      title: 'jQuery',
      objective:
        'Selector chaining, interactive galleries, accordions, tabbed interfaces, and queued toast notifications.',
      programIds: [
        'web-jquery-image-gallery',
        'web-jquery-accordion-tabs',
        'web-jquery-notification-queue',
      ],
    },
    {
      id: 'web-ch3',
      subjectId: 'webdev',
      number: 'Chapter 03',
      title: 'Vanilla JavaScript',
      objective:
        'Framework-free state management, localStorage persistence, theme switching, and delegated table events.',
      programIds: [
        'web-vanilla-todo-list',
        'web-vanilla-theme-switcher',
        'web-vanilla-table-delegation',
      ],
    },
    {
      id: 'web-ch4',
      subjectId: 'webdev',
      number: 'Chapter 04',
      title: 'Bootstrap',
      objective:
        'Mobile-first 12-column layouts, responsive storefronts, and administrative dashboard shells.',
      programIds: [
        'web-bootstrap-portfolio',
        'web-bootstrap-ecommerce',
        'web-bootstrap-dashboard',
      ],
    },
  ],
};

export function groupProgramsByChapter(
  subjectId: SubjectId,
  programs: ProgramDef[]
): { chapter: ChapterDefinition; programs: ProgramDef[] }[] {
  const byId = new Map(programs.map((p) => [p.id, p]));
  return SUBJECT_CHAPTERS[subjectId]
    .map((chapter) => ({
      chapter,
      programs: chapter.programIds
        .map((id) => byId.get(id))
        .filter((p): p is ProgramDef => Boolean(p)),
    }))
    .filter((group) => group.programs.length > 0);
}
