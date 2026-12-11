import type { StandardProgramDef } from '../types/lab';
import {
  formatCurrency,
  formatNum,
  parseFiniteNumber,
  parseIntegerInRange,
} from '../lib/validation';

export function computeFactorialExact(n: number): { value: bigint; steps: { k: number; running: bigint }[] } {
  let acc = 1n;
  const steps: { k: number; running: bigint }[] = [{ k: 0, running: 1n }];
  for (let k = 1; k <= n; k++) {
    acc *= BigInt(k);
    steps.push({ k, running: acc });
  }
  return { value: acc, steps };
}

export function computeRecursiveGcd(
  a: number,
  b: number
): { gcd: number; calls: { depth: number; a: number; b: number; remainder: number | null }[] } {
  const calls: { depth: number; a: number; b: number; remainder: number | null }[] = [];
  function trace(x: number, y: number, depth: number): number {
    if (y === 0) {
      calls.push({ depth, a: x, b: y, remainder: null });
      return x;
    }
    const rem = x % y;
    calls.push({ depth, a: x, b: y, remainder: rem });
    return trace(y, rem, depth + 1);
  }
  const gcd = trace(Math.abs(a), Math.abs(b), 1);
  return { gcd, calls };
}

export function checkArmstrong(n: number): {
  isArmstrong: boolean;
  digits: number[];
  power: number;
  sum: number;
} {
  const digits = String(n)
    .split('')
    .map((d) => Number(d));
  const power = digits.length;
  const sum = digits.reduce((acc, d) => acc + Math.pow(d, power), 0);
  return { isArmstrong: sum === n, digits, power, sum };
}

export const C_PROGRAMS: StandardProgramDef[] = [
  {
    id: 'c-add-two-numbers',
    subjectId: 'c',
    order: 1,
    title: 'Add Two Numbers',
    shortDescription: 'Read two numeric values and compute their exact sum.',
    conceptNote:
      'Demonstrates standard input parsing, floating-point storage with double precision, and formatted arithmetic output in C.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'a',
        label: 'First Number (a)',
        type: 'number',
        defaultValue: '42.5',
        placeholder: 'e.g. 42.5',
        min: -1e12,
        max: 1e12,
        step: 'any',
      },
      {
        key: 'b',
        label: 'Second Number (b)',
        type: 'number',
        defaultValue: '17.25',
        placeholder: 'e.g. 17.25',
        min: -1e12,
        max: 1e12,
        step: 'any',
      },
    ],
    run(inputs) {
      const aRes = parseFiniteNumber(inputs.a, 'First number', { min: -1e12, max: 1e12 });
      const bRes = parseFiniteNumber(inputs.b, 'Second number', { min: -1e12, max: 1e12 });
      const fieldErrors: Record<string, string> = {};
      if (!aRes.ok) fieldErrors.a = aRes.error;
      if (!bRes.ok) fieldErrors.b = bRes.error;
      if (Object.keys(fieldErrors).length > 0 || !aRes.ok || !bRes.ok) {
        return { ok: false, fieldErrors, message: 'Enter two valid numbers within ±1,000,000,000,000.' };
      }

      const sum = aRes.value + bRes.value;
      return {
        ok: true,
        output: {
          headline: `Sum = ${formatNum(sum, 6)}`,
          summary: `Adding ${formatNum(aRes.value, 6)} and ${formatNum(bRes.value, 6)} yields ${formatNum(sum, 6)}.`,
          equations: [
            {
              label: 'Addition Formula',
              expression: `${formatNum(aRes.value, 6)} + ${formatNum(bRes.value, 6)}`,
              result: formatNum(sum, 6),
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Variable State Trace',
              columns: ['Identifier', 'C Type', 'Stored Value'],
              rows: [
                ['a', 'double', formatNum(aRes.value, 6)],
                ['b', 'double', formatNum(bRes.value, 6)],
                ['sum', 'double', formatNum(sum, 6)],
              ],
              alignRightColumns: [2],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    double a, b, sum;

    printf("Enter first number: ");
    if (scanf("%lf", &a) != 1) {
        printf("Invalid input.\\n");
        return 1;
    }

    printf("Enter second number: ");
    if (scanf("%lf", &b) != 1) {
        printf("Invalid input.\\n");
        return 1;
    }

    sum = a + b;
    printf("Sum = %.4lf\\n", sum);
    return 0;
}`,
  },
  {
    id: 'c-rectangle-metrics',
    subjectId: 'c',
    order: 2,
    title: 'Rectangle Area & Perimeter',
    shortDescription: 'Calculate the area and perimeter from positive length and breadth.',
    conceptNote:
      'Applies multiplicative and linear geometry formulas while enforcing positive domain constraints on side lengths.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'length',
        label: 'Length (l)',
        type: 'number',
        defaultValue: '12',
        unit: 'units',
        min: 0.0001,
        max: 100000,
        step: 'any',
      },
      {
        key: 'breadth',
        label: 'Breadth (b)',
        type: 'number',
        defaultValue: '7.5',
        unit: 'units',
        min: 0.0001,
        max: 100000,
        step: 'any',
      },
    ],
    run(inputs) {
      const lRes = parseFiniteNumber(inputs.length, 'Length', { min: 0.0001, max: 100000 });
      const bRes = parseFiniteNumber(inputs.breadth, 'Breadth', { min: 0.0001, max: 100000 });
      const fieldErrors: Record<string, string> = {};
      if (!lRes.ok) fieldErrors.length = lRes.error;
      if (!bRes.ok) fieldErrors.breadth = bRes.error;
      if (Object.keys(fieldErrors).length > 0 || !lRes.ok || !bRes.ok) {
        return { ok: false, fieldErrors, message: 'Length and breadth must be positive numbers.' };
      }

      const area = lRes.value * bRes.value;
      const perimeter = 2 * (lRes.value + bRes.value);
      return {
        ok: true,
        output: {
          headline: `Area = ${formatNum(area, 4)} sq. units · Perimeter = ${formatNum(perimeter, 4)} units`,
          summary: `A ${formatNum(lRes.value, 4)} × ${formatNum(bRes.value, 4)} rectangle covers ${formatNum(area, 4)} square units with boundary length ${formatNum(perimeter, 4)}.`,
          diagram: {
            kind: 'rectangle',
            primaryValue: lRes.value,
            secondaryValue: bRes.value,
            primaryLabel: `l = ${formatNum(lRes.value, 2)}`,
            secondaryLabel: `b = ${formatNum(bRes.value, 2)}`,
            areaLabel: `Area = ${formatNum(area, 4)}`,
            perimeterLabel: `Perimeter = ${formatNum(perimeter, 4)}`,
          },
          equations: [
            {
              label: 'Area',
              expression: `l × b = ${formatNum(lRes.value, 4)} × ${formatNum(bRes.value, 4)}`,
              result: `${formatNum(area, 4)} sq. units`,
              highlight: true,
            },
            {
              label: 'Perimeter',
              expression: `2 × (l + b) = 2 × (${formatNum(lRes.value, 4)} + ${formatNum(bRes.value, 4)})`,
              result: `${formatNum(perimeter, 4)} units`,
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    double length, breadth, area, perimeter;

    printf("Enter length and breadth: ");
    if (scanf("%lf %lf", &length, &breadth) != 2 || length <= 0 || breadth <= 0) {
        printf("Length and breadth must be positive numbers.\\n");
        return 1;
    }

    area = length * breadth;
    perimeter = 2.0 * (length + breadth);

    printf("Area      = %.4lf\\n", area);
    printf("Perimeter = %.4lf\\n", perimeter);
    return 0;
}`,
  },
  {
    id: 'c-circle-area',
    subjectId: 'c',
    order: 3,
    title: 'Area of a Circle',
    shortDescription: 'Compute circular area and circumference from radius r using π.',
    conceptNote:
      'Uses the constant π (3.141592653589793) to evaluate area = πr² and circumference = 2πr for non-negative radii.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'radius',
        label: 'Radius (r)',
        type: 'number',
        defaultValue: '7',
        unit: 'units',
        min: 0,
        max: 100000,
        step: 'any',
      },
    ],
    run(inputs) {
      const rRes = parseFiniteNumber(inputs.radius, 'Radius', { min: 0, max: 100000 });
      if (!rRes.ok) {
        return { ok: false, fieldErrors: { radius: rRes.error }, message: 'Radius must be zero or positive.' };
      }

      const r = rRes.value;
      const area = Math.PI * r * r;
      const circumference = 2 * Math.PI * r;
      return {
        ok: true,
        output: {
          headline: `Area = ${formatNum(area, 4)} sq. units`,
          summary: `For radius r = ${formatNum(r, 4)}, π × r² equals ${formatNum(area, 4)} square units.`,
          diagram: {
            kind: 'circle',
            primaryValue: r,
            primaryLabel: `r = ${formatNum(r, 2)}`,
            areaLabel: `Area = ${formatNum(area, 4)}`,
            perimeterLabel: `Circumference = ${formatNum(circumference, 4)}`,
          },
          equations: [
            {
              label: 'Area',
              expression: `π × r² = 3.141593 × ${formatNum(r, 4)}²`,
              result: `${formatNum(area, 4)} sq. units`,
              highlight: true,
            },
            {
              label: 'Circumference (reference)',
              expression: `2 × π × r = 2 × 3.141593 × ${formatNum(r, 4)}`,
              result: `${formatNum(circumference, 4)} units`,
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

#define PI 3.141592653589793

int main(void) {
    double radius, area;

    printf("Enter radius: ");
    if (scanf("%lf", &radius) != 1 || radius < 0) {
        printf("Radius must be non-negative.\\n");
        return 1;
    }

    area = PI * radius * radius;
    printf("Area of circle = %.4lf\\n", area);
    return 0;
}`,
  },
  {
    id: 'c-celsius-converter',
    subjectId: 'c',
    order: 4,
    title: 'Celsius to Fahrenheit & Kelvin',
    shortDescription: 'Convert Celsius temperatures above absolute zero into Fahrenheit and Kelvin.',
    conceptNote:
      'Applies floating-point linear transformations F = (C × 9/5) + 32 and K = C + 273.15 while guarding against physically impossible temperatures below -273.15 °C.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'celsius',
        label: 'Temperature in Celsius',
        type: 'number',
        defaultValue: '37',
        unit: '°C',
        min: -273.15,
        max: 100000,
        step: 'any',
        helperText: 'Must be ≥ -273.15 °C (absolute zero).',
      },
    ],
    run(inputs) {
      const cRes = parseFiniteNumber(inputs.celsius, 'Celsius temperature', { min: -273.15, max: 100000 });
      if (!cRes.ok) {
        return {
          ok: false,
          fieldErrors: { celsius: cRes.error },
          message: 'Temperature must be at or above absolute zero (-273.15 °C).',
        };
      }

      const c = cRes.value;
      const f = (c * 9) / 5 + 32;
      const k = c + 273.15;
      return {
        ok: true,
        output: {
          headline: `${formatNum(f, 2)} °F · ${formatNum(k, 2)} K`,
          summary: `${formatNum(c, 2)} °C converts to ${formatNum(f, 2)} °F on the Fahrenheit scale and ${formatNum(k, 2)} K on the Kelvin scale.`,
          equations: [
            {
              label: 'Fahrenheit',
              expression: `(${formatNum(c, 2)} × 9 / 5) + 32`,
              result: `${formatNum(f, 2)} °F`,
              highlight: true,
            },
            {
              label: 'Kelvin',
              expression: `${formatNum(c, 2)} + 273.15`,
              result: `${formatNum(k, 2)} K`,
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Scale Comparison',
              columns: ['Scale', 'Freezing Point', 'Boiling Point', 'Converted Value'],
              rows: [
                ['Celsius', '0.00 °C', '100.00 °C', `${formatNum(c, 2)} °C`],
                ['Fahrenheit', '32.00 °F', '212.00 °F', `${formatNum(f, 2)} °F`],
                ['Kelvin', '273.15 K', '373.15 K', `${formatNum(k, 2)} K`],
              ],
              alignRightColumns: [1, 2, 3],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    double celsius, fahrenheit, kelvin;

    printf("Enter temperature in Celsius: ");
    if (scanf("%lf", &celsius) != 1 || celsius < -273.15) {
        printf("Temperature cannot be below -273.15 C.\\n");
        return 1;
    }

    fahrenheit = (celsius * 9.0 / 5.0) + 32.0;
    kelvin = celsius + 273.15;

    printf("Fahrenheit = %.2lf F\\n", fahrenheit);
    printf("Kelvin     = %.2lf K\\n", kelvin);
    return 0;
}`,
  },
  {
    id: 'c-salary',
    subjectId: 'c',
    order: 5,
    title: 'Gross Salary Calculator',
    shortDescription: 'Compute DA (20%), TA (5%), HRA (10%) of basic pay and total gross salary.',
    conceptNote:
      'Models percentage-based payroll allowances derived from basic salary: Gross = Basic + 0.20·Basic + 0.05·Basic + 0.10·Basic.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'basic',
        label: 'Basic Salary',
        type: 'number',
        defaultValue: '25000',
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
      const da = basic * 0.2;
      const ta = basic * 0.05;
      const hra = basic * 0.1;
      const gross = basic + da + ta + hra;

      return {
        ok: true,
        output: {
          headline: `Gross Salary = ₹${formatCurrency(gross)}`,
          summary: `Total allowances (35% of basic) add ₹${formatCurrency(da + ta + hra)} to the basic salary of ₹${formatCurrency(basic)}.`,
          equations: [
            {
              label: 'Gross Salary',
              expression: `Basic + DA (20%) + TA (5%) + HRA (10%)`,
              result: `₹${formatCurrency(gross)}`,
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Payroll Breakdown',
              columns: ['Component', 'Rate', 'Amount (INR)'],
              rows: [
                ['Basic Pay', '100%', formatCurrency(basic)],
                ['Dearness Allowance (DA)', '20% of Basic', formatCurrency(da)],
                ['Travel Allowance (TA)', '5% of Basic', formatCurrency(ta)],
                ['House Rent Allowance (HRA)', '10% of Basic', formatCurrency(hra)],
                ['Gross Salary', '135% of Basic', formatCurrency(gross)],
              ],
              alignRightColumns: [1, 2],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    double basic, da, ta, hra, gross;

    printf("Enter basic salary: ");
    if (scanf("%lf", &basic) != 1 || basic < 0) {
        printf("Basic salary cannot be negative.\\n");
        return 1;
    }

    da = 0.20 * basic;
    ta = 0.05 * basic;
    hra = 0.10 * basic;
    gross = basic + da + ta + hra;

    printf("DA (20%%)     = %.2lf\\n", da);
    printf("TA (5%%)      = %.2lf\\n", ta);
    printf("HRA (10%%)    = %.2lf\\n", hra);
    printf("Gross Salary = %.2lf\\n", gross);
    return 0;
}`,
  },
  {
    id: 'c-prime-check',
    subjectId: 'c',
    order: 6,
    title: 'Prime Number Check',
    shortDescription: 'Test primality by checking integer divisors up to √n.',
    conceptNote:
      'Numbers ≤ 1 are not prime. For n ≥ 2, if no divisor d with 2 ≤ d ≤ √n divides n evenly, then n is prime.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'n',
        label: 'Integer to Test (n)',
        type: 'integer',
        defaultValue: '97',
        min: -1000000,
        max: 100000000,
        helperText: 'Whole integer between -1,000,000 and 100,000,000.',
      },
    ],
    run(inputs) {
      const nRes = parseIntegerInRange(inputs.n, 'Number', -1000000, 100000000);
      if (!nRes.ok) {
        return { ok: false, fieldErrors: { n: nRes.error }, message: 'Enter a valid whole integer.' };
      }

      const n = nRes.value;
      if (n <= 1) {
        return {
          ok: true,
          output: {
            headline: `${n} is Not Prime`,
            summary: `By definition, prime numbers are whole integers greater than 1 with exactly two positive divisors.`,
            equations: [
              {
                label: 'Domain Guard',
                expression: `${n} <= 1`,
                result: 'Not Prime',
                highlight: true,
              },
            ],
          },
        };
      }

      const limit = Math.floor(Math.sqrt(n));
      let divisor: number | null = null;
      const traceRows: (string | number)[][] = [];

      for (let d = 2; d <= limit; d++) {
        const rem = n % d;
        if (traceRows.length < 18 || rem === 0) {
          traceRows.push([d, `${n} % ${d}`, rem, rem === 0 ? 'Divides evenly — composite' : 'Not divisible']);
        }
        if (rem === 0) {
          divisor = d;
          break;
        }
      }

      return {
        ok: true,
        output: {
          headline: divisor === null ? `${n} is Prime` : `${n} is Composite (Not Prime)`,
          summary:
            divisor === null
              ? `No integer from 2 to ⌊√${n}⌋ = ${limit} divides ${n} evenly.`
              : `${divisor} divides ${n} evenly (${divisor} × ${n / divisor} = ${n}).`,
          equations: [
            {
              label: 'Trial Limit',
              expression: `⌊√${n}⌋`,
              result: String(limit),
            },
            {
              label: 'Verdict',
              expression:
                divisor === null
                  ? `No factor found in [2..${limit}]`
                  : `${n} = ${divisor} × ${n / divisor}`,
              result: divisor === null ? 'Prime' : 'Composite',
              highlight: true,
            },
          ],
          tables:
            traceRows.length > 0
              ? [
                  {
                    caption:
                      limit > 18 && divisor === null
                        ? `First 18 Trial Divisions (checked all divisors up to ${limit})`
                        : 'Trial Division Trace',
                    columns: ['Divisor (d)', 'Operation', 'Remainder', 'Observation'],
                    rows: traceRows,
                    alignRightColumns: [0, 2],
                  },
                ]
              : undefined,
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    long long n;
    int is_prime = 1;

    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        printf("Invalid input.\\n");
        return 1;
    }

    if (n <= 1) {
        is_prime = 0;
    } else {
        for (long long d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                is_prime = 0;
                break;
            }
        }
    }

    printf("%lld is %s.\\n", n, is_prime ? "prime" : "not prime");
    return 0;
}`,
  },
  {
    id: 'c-factorial',
    subjectId: 'c',
    order: 7,
    title: 'Factorial (0..20 Exact)',
    shortDescription: 'Calculate exact n! for integers from 0 to 20 without 64-bit overflow.',
    conceptNote:
      'In C, unsigned long long holds exact factorials up to 20! = 2,432,902,008,176,640,000. Beyond 20, 64-bit unsigned integers overflow.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'n',
        label: 'Non-Negative Integer (n)',
        type: 'integer',
        defaultValue: '6',
        min: 0,
        max: 20,
        helperText: 'Bounded to 0..20 for exact 64-bit unsigned integer arithmetic.',
      },
    ],
    run(inputs) {
      const nRes = parseIntegerInRange(inputs.n, 'n', 0, 20);
      if (!nRes.ok) {
        return {
          ok: false,
          fieldErrors: { n: nRes.error },
          message: 'Enter a whole integer between 0 and 20 (exact 64-bit limit).',
        };
      }

      const n = nRes.value;
      const { value, steps } = computeFactorialExact(n);
      const expansion =
        n === 0 ? '0! = 1 (empty product)' : Array.from({ length: n }, (_, i) => String(i + 1)).join(' × ');

      return {
        ok: true,
        output: {
          headline: `${n}! = ${value.toString()}`,
          summary: `Exact 64-bit integer value for ${n} factorial computed across ${n} multiplication step${n === 1 ? '' : 's'}.`,
          equations: [
            {
              label: 'Factorial Expansion',
              expression: expansion,
              result: value.toString(),
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Iterative Accumulator Trace',
              columns: ['Step (i)', 'Operation', 'Accumulator (fact)'],
              rows: steps.map((s) => [
                s.k,
                s.k === 0 ? 'Initialize fact = 1' : `fact × ${s.k}`,
                s.running.toString(),
              ]),
              alignRightColumns: [0, 2],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    int n;
    unsigned long long fact = 1;

    printf("Enter an integer (0 to 20): ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        printf("Input must be between 0 and 20.\\n");
        return 1;
    }

    for (int i = 1; i <= n; i++) {
        fact *= (unsigned long long)i;
    }

    printf("%d! = %llu\\n", n, fact);
    return 0;
}`,
  },
  {
    id: 'c-armstrong-number',
    subjectId: 'c',
    order: 8,
    title: 'Armstrong Number Check',
    shortDescription: 'Verify if a number equals the sum of its digits raised to the digit count.',
    conceptNote:
      'A d-digit non-negative integer is an Armstrong (narcissistic) number if ∑(digitᵢᵈ) = n, such as 153 = 1³ + 5³ + 3³ or 9474 = 9⁴ + 4⁴ + 7⁴ + 4⁴.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'n',
        label: 'Non-Negative Integer (n)',
        type: 'integer',
        defaultValue: '153',
        min: 0,
        max: 99999999,
        helperText: 'Try 153, 370, 371, 407, 1634, or 9474.',
      },
    ],
    run(inputs) {
      const nRes = parseIntegerInRange(inputs.n, 'Number', 0, 99999999);
      if (!nRes.ok) {
        return {
          ok: false,
          fieldErrors: { n: nRes.error },
          message: 'Enter a non-negative integer up to 99,999,999.',
        };
      }

      const n = nRes.value;
      const { isArmstrong, digits, power, sum } = checkArmstrong(n);
      const expr = digits.map((d) => `${d}^${power}`).join(' + ');

      return {
        ok: true,
        output: {
          headline: isArmstrong ? `${n} is an Armstrong Number` : `${n} is Not an Armstrong Number`,
          summary: `${expr} = ${sum}, which ${isArmstrong ? 'equals' : 'does not equal'} ${n}.`,
          equations: [
            {
              label: `Digit Power Sum (${power} digit${power === 1 ? '' : 's'})`,
              expression: expr,
              result: String(sum),
              highlight: true,
            },
            {
              label: 'Comparison',
              expression: `${sum} ${isArmstrong ? '==' : '!='} ${n}`,
              result: isArmstrong ? 'Match' : 'Mismatch',
            },
          ],
          tables: [
            {
              caption: 'Digit Extraction & Power Contribution',
              columns: ['Position', 'Digit', 'Power', 'Contribution'],
              rows: digits.map((d, idx) => [idx + 1, d, `${d}^${power}`, Math.pow(d, power)]),
              alignRightColumns: [0, 1, 3],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

long long int_pow(int base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    int n, temp, digits = 0;
    long long sum = 0;

    printf("Enter a non-negative integer: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Please enter a non-negative integer.\\n");
        return 1;
    }

    temp = n;
    do {
        digits++;
        temp /= 10;
    } while (temp > 0);

    temp = n;
    do {
        int d = temp % 10;
        sum += int_pow(d, digits);
        temp /= 10;
    } while (temp > 0);

    printf("%d is %san Armstrong number.\\n", n, sum == n ? "" : "not ");
    return 0;
}`,
  },
  {
    id: 'c-fibonacci',
    subjectId: 'c',
    order: 9,
    title: 'Fibonacci Sequence',
    shortDescription: 'Generate the first N Fibonacci terms iteratively starting from 0, 1.',
    conceptNote:
      'Each term after the first two equals the sum of its two immediate predecessors: F(k) = F(k-1) + F(k-2). Bounded to 1..50 terms for exact precision and readability.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'count',
        label: 'Number of Terms (N)',
        type: 'integer',
        defaultValue: '10',
        min: 1,
        max: 50,
        helperText: 'Generate between 1 and 50 terms.',
      },
    ],
    run(inputs) {
      const cRes = parseIntegerInRange(inputs.count, 'Number of terms', 1, 50);
      if (!cRes.ok) {
        return { ok: false, fieldErrors: { count: cRes.error }, message: 'Enter an integer from 1 to 50.' };
      }

      const n = cRes.value;
      const terms: bigint[] = [];
      const rows: (string | number)[][] = [];
      let a = 0n;
      let b = 1n;

      for (let i = 0; i < n; i++) {
        terms.push(a);
        rows.push([
          i + 1,
          i === 0 ? 'Base term F(0)' : i === 1 ? 'Base term F(1)' : `${terms[i - 2].toString()} + ${terms[i - 1].toString()}`,
          a.toString(),
        ]);
        const next = a + b;
        a = b;
        b = next;
      }

      return {
        ok: true,
        output: {
          headline: `First ${n} Fibonacci Term${n === 1 ? '' : 's'} (Last: ${terms[terms.length - 1].toString()})`,
          summary: `Generated iteratively in O(N) time and O(1) auxiliary state using two sliding variables.`,
          sequenceStrip: {
            label: 'Sequence Output',
            values: terms.map((t) => t.toString()),
          },
          tables: [
            {
              caption: n > 15 ? 'First 15 Steps of Recurrence Trace' : 'Recurrence Trace',
              columns: ['Term #', 'Derivation', 'Value'],
              rows: rows.slice(0, 15),
              alignRightColumns: [0, 2],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    int n;
    unsigned long long a = 0, b = 1;

    printf("Enter number of terms (1 to 50): ");
    if (scanf("%d", &n) != 1 || n < 1 || n > 50) {
        printf("Enter a valid count between 1 and 50.\\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        printf("%llu%s", a, i + 1 < n ? ", " : "\\n");
        unsigned long long next = a + b;
        a = b;
        b = next;
    }
    return 0;
}`,
  },
  {
    id: 'c-recursive-gcd',
    subjectId: 'c',
    order: 10,
    title: 'Recursive GCD (Euclid)',
    shortDescription: 'Find the greatest common divisor of two integers using Euclidean recursion.',
    conceptNote:
      'Uses the identity gcd(a, b) = gcd(b, a mod b) with base case gcd(a, 0) = |a|. Both inputs cannot simultaneously be zero.',
    kind: 'standard',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'a',
        label: 'First Integer (a)',
        type: 'integer',
        defaultValue: '48',
        min: -1000000000,
        max: 1000000000,
      },
      {
        key: 'b',
        label: 'Second Integer (b)',
        type: 'integer',
        defaultValue: '18',
        min: -1000000000,
        max: 1000000000,
      },
    ],
    run(inputs) {
      const aRes = parseIntegerInRange(inputs.a, 'First integer', -1000000000, 1000000000);
      const bRes = parseIntegerInRange(inputs.b, 'Second integer', -1000000000, 1000000000);
      const fieldErrors: Record<string, string> = {};
      if (!aRes.ok) fieldErrors.a = aRes.error;
      if (!bRes.ok) fieldErrors.b = bRes.error;
      if (Object.keys(fieldErrors).length > 0 || !aRes.ok || !bRes.ok) {
        return { ok: false, fieldErrors, message: 'Enter two valid integers.' };
      }

      if (aRes.value === 0 && bRes.value === 0) {
        return {
          ok: false,
          fieldErrors: { a: 'Both integers cannot be zero.', b: 'Both integers cannot be zero.' },
          message: 'gcd(0, 0) is undefined; at least one integer must be non-zero.',
        };
      }

      const { gcd, calls } = computeRecursiveGcd(aRes.value, bRes.value);
      return {
        ok: true,
        output: {
          headline: `gcd(${aRes.value}, ${bRes.value}) = ${gcd}`,
          summary: `Euclid's recursive algorithm reached the base case in ${calls.length} stack frame${calls.length === 1 ? '' : 's'}.`,
          equations: [
            {
              label: 'Greatest Common Divisor',
              expression: `gcd(|${aRes.value}|, |${bRes.value}|)`,
              result: String(gcd),
              highlight: true,
            },
          ],
          tables: [
            {
              caption: 'Recursive Call Stack Trace',
              columns: ['Frame Depth', 'Call', 'Step / Base Case'],
              rows: calls.map((c) => [
                c.depth,
                `gcd(${c.a}, ${c.b})`,
                c.remainder === null
                  ? `b == 0 → return ${c.a}`
                  : `${c.a} % ${c.b} = ${c.remainder} → call gcd(${c.b}, ${c.remainder})`,
              ]),
              alignRightColumns: [0],
            },
          ],
        },
      };
    },
    referenceCode: `#include <stdio.h>
#include <stdlib.h>

long long gcd(long long a, long long b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}

int main(void) {
    long long a, b;

    printf("Enter two integers: ");
    if (scanf("%lld %lld", &a, &b) != 2 || (a == 0 && b == 0)) {
        printf("Enter two integers (not both zero).\\n");
        return 1;
    }

    printf("GCD(%lld, %lld) = %lld\\n", a, b, gcd(llabs(a), llabs(b)));
    return 0;
}`,
  },
];
