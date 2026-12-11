import type { DecisionBranchNode, StandardProgramDef } from '../types/lab';
import {
  formatCurrency,
  formatNum,
  parseFiniteNumber,
  parseIntegerInRange,
  parseIntegerList,
  parseNonEmptyText,
} from '../lib/validation';

/**
 * Nested conditional leap year check without using && or || logical operators.
 * Matches the exact BCA39106 requirement (1900 -> false, 2000 -> true).
 */
export function evaluateLeapYearNested(year: number): {
  isLeap: boolean;
  path: DecisionBranchNode[];
} {
  const path: DecisionBranchNode[] = [];
  let isLeap = false;

  if (year % 4 === 0) {
    path.push({
      condition: `${year} % 4 == 0`,
      outcome: 'true',
      detail: 'Divisible by 4; enter century check.',
    });
    if (year % 100 === 0) {
      path.push({
        condition: `${year} % 100 == 0`,
        outcome: 'true',
        detail: 'Century year detected; must also be divisible by 400.',
      });
      if (year % 400 === 0) {
        path.push({
          condition: `${year} % 400 == 0`,
          outcome: 'true',
          detail: 'Divisible by 400 → Leap year.',
        });
        isLeap = true;
      } else {
        path.push({
          condition: `${year} % 400 == 0`,
          outcome: 'false',
          detail: 'Century year not divisible by 400 → Not a leap year.',
        });
        isLeap = false;
      }
    } else {
      path.push({
        condition: `${year} % 100 == 0`,
        outcome: 'false',
        detail: 'Not a century year and divisible by 4 → Leap year.',
      });
      isLeap = true;
    }
  } else {
    path.push({
      condition: `${year} % 4 == 0`,
      outcome: 'false',
      detail: 'Not divisible by 4 → Not a leap year.',
    });
    isLeap = false;
  }

  return { isLeap, path };
}

export function findSecondDistinctLargest(values: number[]): {
  ok: true;
  largest: number;
  secondLargest: number;
  distinctSortedDesc: number[];
} | {
  ok: false;
  reason: string;
} {
  const unique = Array.from(new Set(values)).sort((a, b) => b - a);
  if (unique.length < 2) {
    return {
      ok: false,
      reason: 'Need at least two distinct integers to identify a second distinct largest value.',
    };
  }
  return {
    ok: true,
    largest: unique[0],
    secondLargest: unique[1],
    distinctSortedDesc: unique,
  };
}

export function computeWordFrequency(text: string): {
  totalWords: number;
  uniqueWords: number;
  entries: { word: string; count: number; percentage: number }[];
} {
  const tokens = text
    .toLowerCase()
    .match(/[a-z0-9']+/g);
  const words = tokens ?? [];
  const counts = new Map<string, number>();
  for (const w of words) {
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const totalWords = words.length;
  const entries = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([word, count]) => ({
      word,
      count,
      percentage: totalWords > 0 ? Number(((count / totalWords) * 100).toFixed(1)) : 0,
    }));
  return {
    totalWords,
    uniqueWords: entries.length,
    entries,
  };
}

export const PYTHON_PROGRAMS: StandardProgramDef[] = [
  {
    id: 'py-leap-year',
    subjectId: 'python',
    order: 1,
    title: 'Leap Year (Nested Conditionals)',
    shortDescription: 'Determine leap years without logical operators (and/or) using nested if/else.',
    conceptNote:
      'Every decision is strictly nested: check divisibility by 4, then 100, then 400. Century years like 1900 are rejected while 2000 passes.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'year',
        label: 'Calendar Year',
        type: 'integer',
        defaultValue: '2000',
        min: 1,
        max: 9999,
        helperText: 'Test boundary years such as 1900 (False), 2000 (True), 2024 (True), 2025 (False).',
      },
    ],
    run(inputs) {
      const yRes = parseIntegerInRange(inputs.year, 'Year', 1, 9999);
      if (!yRes.ok) {
        return { ok: false, fieldErrors: { year: yRes.error }, message: 'Enter a calendar year between 1 and 9999.' };
      }

      const year = yRes.value;
      const { isLeap, path } = evaluateLeapYearNested(year);
      return {
        ok: true,
        output: {
          headline: isLeap ? `${year} is a Leap Year` : `${year} is Not a Leap Year`,
          summary: `Evaluated in ${path.length} nested branch check${path.length === 1 ? '' : 's'} with zero logical operators (no and/or).`,
          decisionPath: path,
          equations: [
            {
              label: 'Result',
              expression: `is_leap_year(${year})`,
              result: isLeap ? 'True (366 days)' : 'False (365 days)',
              highlight: true,
            },
          ],
        },
      };
    },
    referenceCode: `year = int(input("Enter a year (1-9999): "))

if year % 4 == 0:
    if year % 100 == 0:
        if year % 400 == 0:
            is_leap = True
        else:
            is_leap = False
    else:
        is_leap = True
else:
    is_leap = False

if is_leap:
    print(f"{year} is a leap year.")
else:
    print(f"{year} is not a leap year.")`,
  },
  {
    id: 'py-swap-single-assignment',
    subjectId: 'python',
    order: 2,
    title: 'Swap via Single Assignment',
    shortDescription: 'Exchange two values cleanly using Python tuple unpacking: a, b = b, a.',
    conceptNote:
      'Python evaluates the entire right-hand tuple (b, a) before unpacking it onto the left-hand targets, eliminating the need for a temporary variable.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'a',
        label: 'Value of a',
        type: 'text',
        defaultValue: '10',
        placeholder: 'Number or text',
      },
      {
        key: 'b',
        label: 'Value of b',
        type: 'text',
        defaultValue: '25',
        placeholder: 'Number or text',
      },
    ],
    run(inputs) {
      const aRes = parseNonEmptyText(inputs.a, 'Value of a', 80);
      const bRes = parseNonEmptyText(inputs.b, 'Value of b', 80);
      const fieldErrors: Record<string, string> = {};
      if (!aRes.ok) fieldErrors.a = aRes.error;
      if (!bRes.ok) fieldErrors.b = bRes.error;
      if (Object.keys(fieldErrors).length > 0 || !aRes.ok || !bRes.ok) {
        return { ok: false, fieldErrors, message: 'Provide both values to swap.' };
      }

      const beforeA = aRes.value;
      const beforeB = bRes.value;
      const [afterA, afterB] = [beforeB, beforeA];

      return {
        ok: true,
        output: {
          headline: `a = ${afterA} · b = ${afterB}`,
          summary: `Tuple packing packs (${beforeB}, ${beforeA}) and unpacks into (a, b) in a single statement.`,
          equations: [
            {
              label: 'Single Assignment',
              expression: `a, b = b, a  →  (${beforeB}, ${beforeA})`,
              result: `a = ${afterA}, b = ${afterB}`,
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Binding State Before & After',
              columns: ['Variable', 'Before Swap', 'Tuple Evaluated', 'After Swap'],
              rows: [
                ['a', beforeA, `(${beforeB}, ${beforeA})[0]`, afterA],
                ['b', beforeB, `(${beforeB}, ${beforeA})[1]`, afterB],
              ],
            },
          ],
        },
      };
    },
    referenceCode: `a = input("Enter value for a: ")
b = input("Enter value for b: ")

print(f"Before swap: a = {a}, b = {b}")
a, b = b, a
print(f"After swap:  a = {a}, b = {b}")`,
  },
  {
    id: 'py-salary',
    subjectId: 'python',
    order: 3,
    title: 'Salary (HRA, DA, PF, Gross & Net)',
    shortDescription: 'Calculate HRA 20%, DA 15%, PF 10% of basic salary with gross and net pay.',
    conceptNote:
      'Distinguishes earnings (Basic + HRA + DA = Gross) from deductions (PF = 10% of Basic) to compute Net Salary = Gross − PF.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'basic',
        label: 'Basic Salary',
        type: 'number',
        defaultValue: '32000',
        unit: 'INR',
        min: 0,
        max: 100000000,
        step: 'any',
      },
    ],
    run(inputs) {
      const bRes = parseFiniteNumber(inputs.basic, 'Basic salary', { min: 0, max: 100000000 });
      if (!bRes.ok) {
        return { ok: false, fieldErrors: { basic: bRes.error }, message: 'Basic salary must be zero or positive.' };
      }

      const basic = bRes.value;
      const hra = basic * 0.2;
      const da = basic * 0.15;
      const pf = basic * 0.1;
      const gross = basic + hra + da;
      const net = gross - pf;

      return {
        ok: true,
        output: {
          headline: `Net Salary = ₹${formatCurrency(net)} · Gross = ₹${formatCurrency(gross)}`,
          summary: `HRA (20%) and DA (15%) raise basic pay to ₹${formatCurrency(gross)}; deducting PF (10% of basic) leaves ₹${formatCurrency(net)}.`,
          equations: [
            {
              label: 'Gross Salary',
              expression: `Basic + HRA (20%) + DA (15%)`,
              result: `₹${formatCurrency(gross)}`,
            },
            {
              label: 'Net Salary',
              expression: `Gross − PF (10% of Basic)`,
              result: `₹${formatCurrency(net)}`,
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Itemized Salary Statement',
              columns: ['Component', 'Rule', 'Type', 'Amount (INR)'],
              rows: [
                ['Basic Pay', '100% of Basic', 'Base', formatCurrency(basic)],
                ['HRA', '20% of Basic', 'Addition', `+${formatCurrency(hra)}`],
                ['DA', '15% of Basic', 'Addition', `+${formatCurrency(da)}`],
                ['Gross Salary', 'Basic + HRA + DA', 'Subtotal', formatCurrency(gross)],
                ['Provident Fund (PF)', '10% of Basic', 'Deduction', `-${formatCurrency(pf)}`],
                ['Net Salary', 'Gross − PF', 'Take-Home', formatCurrency(net)],
              ],
              alignRightColumns: [3],
            },
          ],
        },
      };
    },
    referenceCode: `basic = float(input("Enter basic salary: "))
if basic < 0:
    raise ValueError("Basic salary cannot be negative.")

hra = 0.20 * basic
da = 0.15 * basic
pf = 0.10 * basic
gross = basic + hra + da
net = gross - pf

print(f"HRA (20%)    : {hra:.2f}")
print(f"DA (15%)     : {da:.2f}")
print(f"PF (10%)     : {pf:.2f}")
print(f"Gross Salary : {gross:.2f}")
print(f"Net Salary   : {net:.2f}")`,
  },
  {
    id: 'py-five-marks',
    subjectId: 'python',
    order: 4,
    title: 'Five Subject Marks & Percentage',
    shortDescription: 'Sum five marks out of 100 and format the overall percentage to 2 decimals.',
    conceptNote:
      'Validates each subject score inside [0, 100], aggregates total out of 500, and computes percentage = (total / 500) × 100 rounded to 2 decimal places.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      { key: 'm1', label: 'Subject 1 Mark', type: 'number', defaultValue: '86', unit: '/ 100', min: 0, max: 100, step: 'any' },
      { key: 'm2', label: 'Subject 2 Mark', type: 'number', defaultValue: '91', unit: '/ 100', min: 0, max: 100, step: 'any' },
      { key: 'm3', label: 'Subject 3 Mark', type: 'number', defaultValue: '78.5', unit: '/ 100', min: 0, max: 100, step: 'any' },
      { key: 'm4', label: 'Subject 4 Mark', type: 'number', defaultValue: '84', unit: '/ 100', min: 0, max: 100, step: 'any' },
      { key: 'm5', label: 'Subject 5 Mark', type: 'number', defaultValue: '93', unit: '/ 100', min: 0, max: 100, step: 'any' },
    ],
    run(inputs) {
      const keys = ['m1', 'm2', 'm3', 'm4', 'm5'] as const;
      const marks: number[] = [];
      const fieldErrors: Record<string, string> = {};

      keys.forEach((key, idx) => {
        const res = parseFiniteNumber(inputs[key], `Subject ${idx + 1}`, { min: 0, max: 100 });
        if (!res.ok) {
          fieldErrors[key] = res.error;
        } else {
          marks.push(res.value);
        }
      });

      if (Object.keys(fieldErrors).length > 0) {
        return { ok: false, fieldErrors, message: 'Each of the five subject marks must be between 0 and 100.' };
      }

      const total = marks.reduce((sum, m) => sum + m, 0);
      const percentage = (total / 500) * 100;
      const pctFormatted = percentage.toFixed(2);

      return {
        ok: true,
        output: {
          headline: `Total = ${formatNum(total, 2)} / 500 · Percentage = ${pctFormatted}%`,
          summary: `Average score across 5 subjects is ${pctFormatted}% (${formatNum(total, 2)} out of 500 maximum marks).`,
          equations: [
            {
              label: 'Total Marks',
              expression: marks.map((m) => formatNum(m, 2)).join(' + '),
              result: `${formatNum(total, 2)} / 500`,
            },
            {
              label: 'Percentage (2 decimals)',
              expression: `(${formatNum(total, 2)} / 500) × 100`,
              result: `${pctFormatted}%`,
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Subject-wise Score Sheet',
              columns: ['Subject', 'Obtained', 'Maximum', 'Share'],
              rows: marks.map((m, i) => [`Subject ${i + 1}`, formatNum(m, 2), 100, `${m.toFixed(2)}%`]),
              alignRightColumns: [1, 2, 3],
            },
          ],
        },
      };
    },
    referenceCode: `marks = []
for i in range(1, 6):
    score = float(input(f"Enter marks for subject {i} (0-100): "))
    if score < 0 or score > 100:
        raise ValueError("Marks must be between 0 and 100.")
    marks.append(score)

total = sum(marks)
percentage = (total / 500) * 100

print(f"Total Marks : {total:.2f} / 500")
print(f"Percentage  : {percentage:.2f}%")`,
  },
  {
    id: 'py-palindrome',
    subjectId: 'python',
    order: 5,
    title: 'Palindrome Check',
    shortDescription: 'Inspect whether a string or number reads identically forward and backward.',
    conceptNote:
      'Compares mirrored characters from both ends (or checks text == text[::-1]). Supports exact matching or case-insensitive alphanumeric mode.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'text',
        label: 'Input Text or Number',
        type: 'text',
        defaultValue: 'Madam',
        placeholder: 'e.g. radar, 12321, Madam',
      },
      {
        key: 'mode',
        label: 'Comparison Mode',
        type: 'select',
        defaultValue: 'ignore-case',
        options: [
          { value: 'ignore-case', label: 'Ignore case & spaces (phrase friendly)' },
          { value: 'exact', label: 'Exact character match (case-sensitive)' },
        ],
      },
    ],
    run(inputs) {
      const textRes = parseNonEmptyText(inputs.text, 'Input text', 120);
      if (!textRes.ok) {
        return { ok: false, fieldErrors: { text: textRes.error }, message: 'Enter text or digits to check.' };
      }

      const raw = textRes.value;
      const mode = inputs.mode === 'exact' ? 'exact' : 'ignore-case';
      const normalized =
        mode === 'exact' ? raw : raw.toLowerCase().replace(/[^a-z0-9]/g, '');

      if (!normalized) {
        return {
          ok: false,
          fieldErrors: { text: 'Enter at least one letter or digit.' },
          message: 'Normalized text is empty; include letters or digits.',
        };
      }

      const reversed = normalized.split('').reverse().join('');
      const isPalindrome = normalized === reversed;
      const pairCount = Math.ceil(normalized.length / 2);
      const pairs = Array.from({ length: pairCount }, (_, leftIndex) => {
        const rightIndex = normalized.length - 1 - leftIndex;
        const leftChar = normalized[leftIndex];
        const rightChar = normalized[rightIndex];
        return {
          leftIndex,
          rightIndex,
          leftChar,
          rightChar,
          matched: leftChar === rightChar,
        };
      });

      return {
        ok: true,
        output: {
          headline: isPalindrome ? `"${raw}" is a Palindrome` : `"${raw}" is Not a Palindrome`,
          summary: `Forward "${normalized}" vs reversed "${reversed}" (${mode === 'exact' ? 'exact mode' : 'case/space-insensitive mode'}).`,
          palindromeVisual: {
            original: raw,
            normalized,
            isPalindrome,
            pairs,
          },
          equations: [
            {
              label: 'Slice Comparison',
              expression: `"${normalized}" == "${reversed}"`,
              result: isPalindrome ? 'True' : 'False',
              highlight: true,
            },
          ],
        },
      };
    },
    referenceCode: `text = input("Enter text or number: ").strip()
cleaned = "".join(ch.lower() for ch in text if ch.isalnum())

if cleaned == cleaned[::-1]:
    print(f"'{text}' is a palindrome.")
else:
    print(f"'{text}' is not a palindrome.")`,
  },
  {
    id: 'py-separate-odd-even',
    subjectId: 'python',
    order: 6,
    title: 'Separate Odd & Even Numbers',
    shortDescription: 'Partition a list of integers into even (n % 2 == 0) and odd (n % 2 != 0) lists.',
    conceptNote:
      'Iterates once through the input sequence in O(N) time and routes each integer by its remainder modulo 2.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'numbers',
        label: 'Integer List',
        type: 'numberList',
        defaultValue: '12, 7, 19, 4, 0, -3, 28, 15',
        helperText: 'Comma- or space-separated integers (1 to 30 items).',
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.numbers, 'Integer list', { minItems: 1, maxItems: 30 });
      if (!listRes.ok) {
        return { ok: false, fieldErrors: { numbers: listRes.error }, message: listRes.error };
      }

      const nums = listRes.value;
      const even: number[] = [];
      const odd: number[] = [];
      for (const n of nums) {
        if (n % 2 === 0) {
          even.push(n);
        } else {
          odd.push(n);
        }
      }

      return {
        ok: true,
        output: {
          headline: `${even.length} Even · ${odd.length} Odd`,
          summary: `Partitioned ${nums.length} integers while preserving original order inside each bucket.`,
          paritySplit: { even, odd },
          tables: [
            {
              caption: 'Parity Trace',
              columns: ['Index', 'Value', 'Modulo 2', 'Bucket'],
              rows: nums.map((n, i) => [i, n, `${n} % 2 = ${Math.abs(n % 2)}`, n % 2 === 0 ? 'Even' : 'Odd']),
              alignRightColumns: [0, 1],
            },
          ],
        },
      };
    },
    referenceCode: `raw = input("Enter integers separated by spaces: ")
numbers = [int(token) for token in raw.split()]

even_numbers = [n for n in numbers if n % 2 == 0]
odd_numbers = [n for n in numbers if n % 2 != 0]

print("Even numbers:", even_numbers)
print("Odd numbers :", odd_numbers)`,
  },
  {
    id: 'py-second-distinct-largest',
    subjectId: 'python',
    order: 7,
    title: 'Second Distinct Largest Number',
    shortDescription: 'Find the second highest unique integer, ignoring duplicate maximums.',
    conceptNote:
      'Deduplicates values using a set (or two-variable single-pass tracking) so inputs like [9, 9, 4] correctly return 4 rather than 9.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'numbers',
        label: 'Integer List',
        type: 'numberList',
        defaultValue: '18, 42, 42, 9, 31, 31, 5',
        helperText: 'Enter at least 2 integers (duplicates are handled automatically).',
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.numbers, 'Integer list', { minItems: 2, maxItems: 30 });
      if (!listRes.ok) {
        return { ok: false, fieldErrors: { numbers: listRes.error }, message: listRes.error };
      }

      const result = findSecondDistinctLargest(listRes.value);
      if (!result.ok) {
        return {
          ok: false,
          fieldErrors: { numbers: result.reason },
          message: result.reason,
        };
      }

      return {
        ok: true,
        output: {
          headline: `Second Distinct Largest = ${result.secondLargest}`,
          summary: `Out of ${result.distinctSortedDesc.length} unique values, the maximum is ${result.largest} and the runner-up is ${result.secondLargest}.`,
          equations: [
            {
              label: 'Largest Unique Value',
              expression: 'distinct_sorted[0]',
              result: String(result.largest),
            },
            {
              label: 'Second Distinct Largest',
              expression: 'distinct_sorted[1]',
              result: String(result.secondLargest),
              highlight: true,
            },
          ],
          sequenceStrip: {
            label: 'Unique Values (Descending)',
            values: result.distinctSortedDesc.map(String),
          },
        },
      };
    },
    referenceCode: `raw = input("Enter integers separated by spaces: ")
numbers = [int(token) for token in raw.split()]

unique_sorted = sorted(set(numbers), reverse=True)
if len(unique_sorted) < 2:
    print("At least two distinct integers are required.")
else:
    print("Largest                :", unique_sorted[0])
    print("Second distinct largest:", unique_sorted[1])`,
  },
  {
    id: 'py-word-frequency',
    subjectId: 'python',
    order: 8,
    title: 'Dictionary Word Frequency',
    shortDescription: 'Count occurrences of every word in a passage using a Python dictionary.',
    conceptNote:
      'Normalizes words to lowercase, strips surrounding punctuation, and increments counts with dict.get(word, 0) + 1.',
    kind: 'standard',
    referenceLanguage: 'Python',
    fields: [
      {
        key: 'passage',
        label: 'Text Passage',
        type: 'textarea',
        defaultValue: 'Practice shapes form, form guides focus, and focus sharpens practice every day.',
        helperText: 'Up to 600 characters. Words are matched case-insensitively.',
      },
    ],
    run(inputs) {
      const textRes = parseNonEmptyText(inputs.passage, 'Text passage', 600);
      if (!textRes.ok) {
        return { ok: false, fieldErrors: { passage: textRes.error }, message: textRes.error };
      }

      const { totalWords, uniqueWords, entries } = computeWordFrequency(textRes.value);
      if (totalWords === 0) {
        return {
          ok: false,
          fieldErrors: { passage: 'Include at least one word with letters or digits.' },
          message: 'No countable words were found in the passage.',
        };
      }

      return {
        ok: true,
        output: {
          headline: `${uniqueWords} Unique Word${uniqueWords === 1 ? '' : 's'} · ${totalWords} Total`,
          summary: `Most frequent token: "${entries[0].word}" (${entries[0].count} occurrence${entries[0].count === 1 ? '' : 's'}).`,
          frequencyBars: entries.slice(0, 14),
          tables: [
            {
              caption: 'Word Frequency Dictionary',
              columns: ['Rank', 'Key (word)', 'Count', 'Share'],
              rows: entries.map((e, i) => [i + 1, e.word, e.count, `${e.percentage.toFixed(1)}%`]),
              alignRightColumns: [0, 2, 3],
            },
          ],
        },
      };
    },
    referenceCode: `import re

text = input("Enter a sentence or paragraph: ")
words = re.findall(r"[a-z0-9']+", text.lower())

freq = {}
for word in words:
    freq[word] = freq.get(word, 0) + 1

for word, count in sorted(freq.items(), key=lambda item: (-item[1], item[0])):
    print(f"{word}: {count}")`,
  },
];
