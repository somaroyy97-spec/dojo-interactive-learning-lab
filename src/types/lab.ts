export type SubjectId = 'c' | 'python' | 'dsa' | 'dbms' | 'webdev';

export type ReferenceLanguage = 'C' | 'Python' | 'SQL' | 'HTML/CSS/JS';

export type AssignmentStatus = 'implemented' | 'registered';

export interface SubjectInfo {
  id: SubjectId;
  title: string;
  shortTitle: string;
  courseCode: string;
  subtitle: string;
  runtimeLabel: string;
  referenceLanguage: ReferenceLanguage;
}

export type InputFieldType = 'number' | 'integer' | 'text' | 'textarea' | 'numberList' | 'select';

export interface InputFieldSpec {
  key: string;
  label: string;
  type: InputFieldType;
  defaultValue: string;
  placeholder?: string;
  helperText?: string;
  unit?: string;
  min?: number;
  max?: number;
  step?: string;
  options?: { value: string; label: string }[];
}

export interface EquationItem {
  label: string;
  expression: string;
  result: string;
  highlight?: boolean;
}

export interface ResultTable {
  caption?: string;
  columns: string[];
  rows: (string | number)[][];
  alignRightColumns?: number[];
}

export interface GeometryDiagram {
  kind: 'rectangle' | 'circle';
  primaryValue: number;
  secondaryValue?: number;
  primaryLabel: string;
  secondaryLabel?: string;
  areaLabel: string;
  perimeterLabel?: string;
}

export interface DecisionBranchNode {
  condition: string;
  outcome: 'true' | 'false';
  detail: string;
}

export interface PalindromeVisual {
  original: string;
  normalized: string;
  isPalindrome: boolean;
  pairs: {
    leftIndex: number;
    rightIndex: number;
    leftChar: string;
    rightChar: string;
    matched: boolean;
  }[];
}

export interface FrequencyBarItem {
  word: string;
  count: number;
  percentage: number;
}

export interface SequenceStrip {
  label: string;
  values: string[];
}

export interface ParitySplitVisual {
  even: number[];
  odd: number[];
}

export type ArrayCellState =
  | 'default'
  | 'active'
  | 'compare'
  | 'swap'
  | 'found'
  | 'duplicate'
  | 'sorted'
  | 'inserted'
  | 'deleted'
  | 'discarded'
  | 'key';

export interface ArrayPointer {
  index: number;
  label: string;
}

export interface ArrayStep {
  title: string;
  description: string;
  values: (number | string)[];
  cellStates: ArrayCellState[];
  pointers?: ArrayPointer[];
  highlightNote?: string;
}

export interface SimulationOutput {
  headline: string;
  summary: string;
  equations?: EquationItem[];
  tables?: ResultTable[];
  diagram?: GeometryDiagram;
  decisionPath?: DecisionBranchNode[];
  palindromeVisual?: PalindromeVisual;
  frequencyBars?: FrequencyBarItem[];
  sequenceStrip?: SequenceStrip;
  paritySplit?: ParitySplitVisual;
  arraySteps?: ArrayStep[];
  notes?: string[];
}

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export type SimulationResult =
  | { ok: true; output: SimulationOutput }
  | { ok: false; fieldErrors: Record<string, string>; message: string };

export type ProgramKind =
  | 'standard'
  | 'dsa-steps'
  | 'dsa-stack'
  | 'dsa-queue'
  | 'dbms-sql'
  | 'web-playground';

export type WebDevCategory =
  | 'JavaScript DOM'
  | 'jQuery'
  | 'Vanilla JavaScript'
  | 'Bootstrap';

export type WebPlaygroundLibrary = 'jquery' | 'bootstrap';

export interface BaseProgramDef {
  id: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  shortDescription: string;
  conceptNote: string;
  kind: ProgramKind;
  referenceLanguage: ReferenceLanguage;
  referenceCode: string;
}

export interface StandardProgramDef extends BaseProgramDef {
  kind: 'standard' | 'dsa-steps';
  fields: InputFieldSpec[];
  run: (inputs: Record<string, string>) => SimulationResult;
}

export interface InteractiveStructureProgramDef extends BaseProgramDef {
  kind: 'dsa-stack' | 'dsa-queue';
}

export interface DbmsProgramDef extends BaseProgramDef {
  kind: 'dbms-sql';
  defaultSql: string;
  taskPrompt: string;
}

export interface WebPlaygroundProgramDef extends BaseProgramDef {
  kind: 'web-playground';
  availability: 'ready';
  category: WebDevCategory;
  libraries: WebPlaygroundLibrary[];
  assignmentQuestion: string;
  sourceNote: string;
  focusTags: string[];
  starterHtml: string;
  starterCss: string;
  starterJs: string;
}

export type ProgramDef =
  | StandardProgramDef
  | InteractiveStructureProgramDef
  | DbmsProgramDef
  | WebPlaygroundProgramDef;

export interface LabProgressState {
  completedIds: string[];
  favoriteIds: string[];
  recentProgramId: string | null;
  recentProgramIds: string[];
  lastUpdatedAt: string | null;
}
