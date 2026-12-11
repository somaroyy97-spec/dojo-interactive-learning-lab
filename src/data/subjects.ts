import type { SubjectId, SubjectInfo } from '../types/lab';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'c',
    title: 'Programming in C',
    shortTitle: 'C Lab',
    courseCode: 'BCA19102',
    subtitle: 'Foundational arithmetic, control flow, number theory, and recursion.',
    runtimeLabel: 'TypeScript Interactive Simulation',
    referenceLanguage: 'C',
  },
  {
    id: 'python',
    title: 'Python',
    shortTitle: 'Python Lab',
    courseCode: 'BCA39106',
    subtitle: 'Nested conditionals, tuple assignment, collections, and text analysis.',
    runtimeLabel: 'TypeScript Interactive Simulation',
    referenceLanguage: 'Python',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    shortTitle: 'DSA Lab',
    courseCode: 'BCA39105',
    subtitle: 'Step-by-step array operations, searching, sorting, LIFO stack, and FIFO queue.',
    runtimeLabel: 'TypeScript Interactive Simulation',
    referenceLanguage: 'C',
  },
  {
    id: 'dbms',
    title: 'Database Management Systems',
    shortTitle: 'DBMS Lab',
    courseCode: 'BCA27103',
    subtitle: 'Real local SQLite queries over student and department tables in a worker.',
    runtimeLabel: 'Local SQLite (sql.js WebAssembly)',
    referenceLanguage: 'SQL',
  },
  {
    id: 'webdev',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    courseCode: 'WEB-DEV',
    subtitle: 'JavaScript · jQuery · Bootstrap',
    runtimeLabel: 'Sandboxed Browser Playground (JS · jQuery · Bootstrap)',
    referenceLanguage: 'HTML/CSS/JS',
  },
];

export function getSubjectById(id: string): SubjectInfo | undefined {
  return SUBJECTS.find((subject) => subject.id === (id as SubjectId));
}
