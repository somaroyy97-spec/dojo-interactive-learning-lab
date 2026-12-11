import type { DbmsProgramDef } from '../types/lab';

export const DBMS_SEED_SQL = `
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS STUD_MEMBER;
DROP TABLE IF EXISTS DEPARTMENT;

CREATE TABLE DEPARTMENT (
  Dept_id INTEGER PRIMARY KEY,
  Dept_name TEXT NOT NULL,
  Dept_loc TEXT NOT NULL
);

CREATE TABLE STUD_MEMBER (
  Roll_no INTEGER PRIMARY KEY,
  Name TEXT NOT NULL,
  Dept_id INTEGER NOT NULL,
  Semester INTEGER NOT NULL CHECK (Semester BETWEEN 1 AND 8),
  Contact_no TEXT NOT NULL,
  Gender TEXT NOT NULL CHECK (Gender IN ('F', 'M', 'Other')),
  FOREIGN KEY (Dept_id) REFERENCES DEPARTMENT(Dept_id)
);

INSERT INTO DEPARTMENT (Dept_id, Dept_name, Dept_loc) VALUES
  (1, 'Computer Applications', 'Barasat'),
  (2, 'Electrical', 'Barasat'),
  (3, 'Electronics', 'Madhyamgram'),
  (4, 'Mechanical', 'Salt Lake'),
  (5, 'Civil', 'Kalyani');

INSERT INTO STUD_MEMBER (Roll_no, Name, Dept_id, Semester, Contact_no, Gender) VALUES
  (101, 'Aarav Chatterjee', 1, 3, '9830112201', 'M'),
  (102, 'Meera Banerjee', 2, 4, '9830112202', 'F'),
  (103, 'Diya Sen', 1, 5, '9830112203', 'F'),
  (104, 'Kabir Mukherjee', 2, 2, '9830112204', 'M'),
  (105, 'Rhea Saha', 3, 4, '9830112205', 'F'),
  (106, 'Ishaan Roy', 2, 6, '9830112206', 'M'),
  (107, 'Nandini Bose', 1, 1, '9830112207', 'F'),
  (108, 'Devansh Dutta', 4, 3, '9830112208', 'M'),
  (109, 'Tanya Pal', 3, 2, '9830112209', 'F'),
  (110, 'Ritam Ghosh', 2, 5, '9830112210', 'M'),
  (111, 'Sohini Das', 1, 4, '9830112211', 'F'),
  (112, 'Pranav Mandal', 3, 6, '9830112212', 'M'),
  (113, 'Koyel Biswas', 4, 2, '9830112213', 'F'),
  (114, 'Sayan Kar', 5, 3, '9830112214', 'M');
`;

export interface TableSchemaSummary {
  tableName: string;
  description: string;
  columns: { name: string; type: string; notes: string }[];
}

export const DBMS_SCHEMA_SUMMARY: TableSchemaSummary[] = [
  {
    tableName: 'DEPARTMENT',
    description: 'Academic departments (5 seeded rows, including Dept_id = 2 Electrical in Barasat).',
    columns: [
      { name: 'Dept_id', type: 'INTEGER', notes: 'Primary key' },
      { name: 'Dept_name', type: 'TEXT', notes: 'Department name' },
      { name: 'Dept_loc', type: 'TEXT', notes: 'Campus / city location' },
    ],
  },
  {
    tableName: 'STUD_MEMBER',
    description: 'Fictional student roster (14 seeded rows linked via Dept_id).',
    columns: [
      { name: 'Roll_no', type: 'INTEGER', notes: 'Primary key' },
      { name: 'Name', type: 'TEXT', notes: 'Student full name' },
      { name: 'Dept_id', type: 'INTEGER', notes: 'Foreign key → DEPARTMENT(Dept_id)' },
      { name: 'Semester', type: 'INTEGER', notes: '1 through 8' },
      { name: 'Contact_no', type: 'TEXT', notes: 'Synthetic 10-digit contact' },
      { name: 'Gender', type: 'TEXT', notes: "'F', 'M', or 'Other'" },
    ],
  },
];

export const DBMS_PROGRAMS: DbmsProgramDef[] = [
  {
    id: 'dbms-display-students',
    subjectId: 'dbms',
    order: 1,
    title: 'Display All Students',
    shortDescription: 'Retrieve every column and row from STUD_MEMBER.',
    conceptNote:
      'SELECT * projects all attributes of a relation. Try narrowing the column list or adding a LIMIT clause to inspect subsets.',
    kind: 'dbms-sql',
    referenceLanguage: 'SQL',
    taskPrompt: 'Query the STUD_MEMBER table to display all student records.',
    defaultSql: `SELECT Roll_no, Name, Dept_id, Semester, Contact_no, Gender
FROM STUD_MEMBER;`,
    referenceCode: `SELECT *
FROM STUD_MEMBER;`,
  },
  {
    id: 'dbms-filter-dept2',
    subjectId: 'dbms',
    order: 2,
    title: 'Filter by Department 2 (Electrical)',
    shortDescription: 'Use a WHERE predicate to list students belonging to Dept_id = 2.',
    conceptNote:
      'WHERE filters rows before projection. Department 2 corresponds to Electrical in Barasat.',
    kind: 'dbms-sql',
    referenceLanguage: 'SQL',
    taskPrompt: 'Filter STUD_MEMBER to display only students enrolled in Department 2 (Electrical).',
    defaultSql: `SELECT Roll_no, Name, Dept_id, Semester, Contact_no, Gender
FROM STUD_MEMBER
WHERE Dept_id = 2;`,
    referenceCode: `SELECT Roll_no, Name, Dept_id, Semester, Contact_no, Gender
FROM STUD_MEMBER
WHERE Dept_id = 2;`,
  },
  {
    id: 'dbms-order-by-name',
    subjectId: 'dbms',
    order: 3,
    title: 'Order Students by Name',
    shortDescription: 'Sort the student roster alphabetically using ORDER BY Name ASC.',
    conceptNote:
      'ORDER BY sorts the final result set lexicographically on text columns. Try switching ASC to DESC or sorting by Semester first.',
    kind: 'dbms-sql',
    referenceLanguage: 'SQL',
    taskPrompt: 'Display student records sorted alphabetically by Name in ascending order.',
    defaultSql: `SELECT Roll_no, Name, Dept_id, Semester, Gender
FROM STUD_MEMBER
ORDER BY Name ASC;`,
    referenceCode: `SELECT Roll_no, Name, Dept_id, Semester, Gender
FROM STUD_MEMBER
ORDER BY Name ASC;`,
  },
  {
    id: 'dbms-group-counts',
    subjectId: 'dbms',
    order: 4,
    title: 'Group Counts by Department',
    shortDescription: 'Aggregate total students per Dept_id using GROUP BY and COUNT(*).',
    conceptNote:
      'GROUP BY partitions rows by Dept_id so aggregate functions like COUNT(*) summarize each department independently.',
    kind: 'dbms-sql',
    referenceLanguage: 'SQL',
    taskPrompt: 'Count how many students are enrolled in each department.',
    defaultSql: `SELECT Dept_id, COUNT(*) AS Student_Count
FROM STUD_MEMBER
GROUP BY Dept_id
ORDER BY Dept_id ASC;`,
    referenceCode: `SELECT Dept_id, COUNT(*) AS Student_Count
FROM STUD_MEMBER
GROUP BY Dept_id
ORDER BY Dept_id ASC;`,
  },
  {
    id: 'dbms-join-departments',
    subjectId: 'dbms',
    order: 5,
    title: 'Join Students to Departments',
    shortDescription: 'Combine STUD_MEMBER and DEPARTMENT on Dept_id to show department name and location.',
    conceptNote:
      'INNER JOIN matches foreign key s.Dept_id against primary key d.Dept_id to resolve relational references into readable department attributes.',
    kind: 'dbms-sql',
    referenceLanguage: 'SQL',
    taskPrompt: 'Join STUD_MEMBER with DEPARTMENT to display each student alongside their Dept_name and Dept_loc.',
    defaultSql: `SELECT
  s.Roll_no,
  s.Name,
  d.Dept_name,
  d.Dept_loc,
  s.Semester
FROM STUD_MEMBER s
INNER JOIN DEPARTMENT d
  ON s.Dept_id = d.Dept_id
ORDER BY s.Roll_no ASC;`,
    referenceCode: `SELECT
  s.Roll_no,
  s.Name,
  d.Dept_name,
  d.Dept_loc,
  s.Semester
FROM STUD_MEMBER s
INNER JOIN DEPARTMENT d
  ON s.Dept_id = d.Dept_id
ORDER BY s.Roll_no ASC;`,
  },
  {
    id: 'dbms-having-gt2',
    subjectId: 'dbms',
    order: 6,
    title: 'Department Counts with HAVING > 2',
    shortDescription: 'Filter aggregated department groups to keep only those with more than 2 students.',
    conceptNote:
      'WHERE filters individual rows before grouping; HAVING filters grouped aggregates after COUNT(*) is evaluated.',
    kind: 'dbms-sql',
    referenceLanguage: 'SQL',
    taskPrompt: 'List departments that have strictly more than 2 students using GROUP BY and HAVING.',
    defaultSql: `SELECT
  d.Dept_id,
  d.Dept_name,
  d.Dept_loc,
  COUNT(s.Roll_no) AS Student_Count
FROM DEPARTMENT d
INNER JOIN STUD_MEMBER s
  ON d.Dept_id = s.Dept_id
GROUP BY d.Dept_id, d.Dept_name, d.Dept_loc
HAVING COUNT(s.Roll_no) > 2
ORDER BY Student_Count DESC, d.Dept_id ASC;`,
    referenceCode: `SELECT
  d.Dept_id,
  d.Dept_name,
  d.Dept_loc,
  COUNT(s.Roll_no) AS Student_Count
FROM DEPARTMENT d
INNER JOIN STUD_MEMBER s
  ON d.Dept_id = s.Dept_id
GROUP BY d.Dept_id, d.Dept_name, d.Dept_loc
HAVING COUNT(s.Roll_no) > 2
ORDER BY Student_Count DESC, d.Dept_id ASC;`,
  },
];
