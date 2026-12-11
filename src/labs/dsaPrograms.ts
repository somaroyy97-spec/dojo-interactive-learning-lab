import type {
  ArrayCellState,
  ArrayStep,
  InteractiveStructureProgramDef,
  ProgramDef,
  StandardProgramDef,
} from '../types/lab';
import { parseIntegerInRange, parseIntegerList } from '../lib/validation';

/* ---------- Pure Step Generators for Array / Search / Sort Labs ---------- */

export function traceDuplicateDetection(values: number[]): {
  duplicates: number[];
  steps: ArrayStep[];
} {
  const steps: ArrayStep[] = [];
  const seen = new Map<number, number>();
  const duplicateIndices = new Set<number>();
  const duplicateValues = new Set<number>();

  steps.push({
    title: 'Initial Array',
    description: `Scan ${values.length} elements from index 0 to ${values.length - 1}, tracking seen values.`,
    values: [...values],
    cellStates: values.map(() => 'default'),
  });

  for (let i = 0; i < values.length; i++) {
    const val = values[i];
    const firstIdx = seen.get(val);
    const states: ArrayCellState[] = values.map((_, idx) => {
      if (duplicateIndices.has(idx)) return 'duplicate';
      if (idx < i) return 'sorted';
      return 'default';
    });

    if (firstIdx !== undefined) {
      duplicateIndices.add(firstIdx);
      duplicateIndices.add(i);
      duplicateValues.add(val);
      states[firstIdx] = 'duplicate';
      states[i] = 'duplicate';
      steps.push({
        title: `Duplicate Found at Index ${i}`,
        description: `Value ${val} already appeared at index ${firstIdx}. Mark both indices as duplicates.`,
        values: [...values],
        cellStates: states,
        pointers: [
          { index: firstIdx, label: 'first' },
          { index: i, label: 'dup' },
        ],
        highlightNote: `Duplicate: ${val}`,
      });
    } else {
      seen.set(val, i);
      states[i] = 'active';
      steps.push({
        title: `Inspect Index ${i}`,
        description: `Value ${val} has not been seen yet. Record ${val} → index ${i}.`,
        values: [...values],
        cellStates: states,
        pointers: [{ index: i, label: 'i' }],
      });
    }
  }

  const finalStates: ArrayCellState[] = values.map((_, idx) =>
    duplicateIndices.has(idx) ? 'duplicate' : 'sorted'
  );
  const duplicates = Array.from(duplicateValues);
  steps.push({
    title: 'Scan Complete',
    description:
      duplicates.length > 0
        ? `Found ${duplicates.length} repeated value${duplicates.length === 1 ? '' : 's'}: ${duplicates.join(', ')}.`
        : 'All elements are distinct — no duplicates detected.',
    values: [...values],
    cellStates: finalStates,
    highlightNote: duplicates.length > 0 ? `Duplicates: ${duplicates.join(', ')}` : 'All Unique',
  });

  return { duplicates, steps };
}

export function traceArrayInsert(
  values: number[],
  index: number,
  newValue: number
): { result: number[]; steps: ArrayStep[] } {
  const steps: ArrayStep[] = [];
  const working: (number | string)[] = [...values, '·'];

  steps.push({
    title: 'Allocate Trailing Slot',
    description: `Expand array length from ${values.length} to ${values.length + 1} so elements from index ${index} onward can shift right.`,
    values: [...working],
    cellStates: working.map((_, i) => (i === working.length - 1 ? 'active' : 'default')),
    pointers: [{ index, label: 'target' }],
  });

  for (let i = values.length; i > index; i--) {
    working[i] = working[i - 1];
    working[i - 1] = '·';
    const states: ArrayCellState[] = working.map((_, idx) => {
      if (idx === i) return 'swap';
      if (idx === i - 1) return 'active';
      return 'default';
    });
    steps.push({
      title: `Shift Index ${i - 1} → ${i}`,
      description: `Move ${working[i]} one slot to the right to make room at index ${index}.`,
      values: [...working],
      cellStates: states,
      pointers: [
        { index: i - 1, label: 'from' },
        { index: i, label: 'to' },
      ],
    });
  }

  working[index] = newValue;
  steps.push({
    title: `Insert ${newValue} at Index ${index}`,
    description: `Write ${newValue} into the vacated slot at index ${index}.`,
    values: [...working],
    cellStates: working.map((_, idx) => (idx === index ? 'inserted' : 'sorted')),
    pointers: [{ index, label: 'new' }],
    highlightNote: `Inserted ${newValue}`,
  });

  const result = working.map((v) => Number(v));
  return { result, steps };
}

export function traceArrayDelete(
  values: number[],
  index: number
): { removed: number; result: number[]; steps: ArrayStep[] } {
  const steps: ArrayStep[] = [];
  const removed = values[index];
  const working: (number | string)[] = [...values];

  steps.push({
    title: `Select Index ${index} for Removal`,
    description: `Target element ${removed} at index ${index} will be removed; trailing items shift left.`,
    values: [...working],
    cellStates: working.map((_, idx) => (idx === index ? 'deleted' : 'default')),
    pointers: [{ index, label: 'del' }],
    highlightNote: `Removing ${removed}`,
  });

  for (let i = index; i < values.length - 1; i++) {
    working[i] = working[i + 1];
    working[i + 1] = '·';
    const states: ArrayCellState[] = working.map((_, idx) => {
      if (idx === i) return 'swap';
      if (idx === i + 1) return 'deleted';
      return 'default';
    });
    steps.push({
      title: `Shift Index ${i + 1} → ${i}`,
      description: `Copy ${working[i]} into index ${i} to close the gap.`,
      values: [...working],
      cellStates: states,
      pointers: [
        { index: i, label: 'to' },
        { index: i + 1, label: 'from' },
      ],
    });
  }

  const finalArr = values.filter((_, idx) => idx !== index);
  steps.push({
    title: 'Trim Length by 1',
    description: `Array length decreases from ${values.length} to ${finalArr.length}. Removed value: ${removed}.`,
    values: [...finalArr],
    cellStates: finalArr.map(() => 'sorted'),
    highlightNote: `Removed ${removed}`,
  });

  return { removed, result: finalArr, steps };
}

export function traceBinarySearch(
  sortedValues: number[],
  target: number
): { foundIndex: number; steps: ArrayStep[] } {
  const steps: ArrayStep[] = [];
  let low = 0;
  let high = sortedValues.length - 1;
  let foundIndex = -1;

  steps.push({
    title: 'Initialize Search Bounds',
    description: `Search for ${target} inside sorted indices [0..${high}].`,
    values: [...sortedValues],
    cellStates: sortedValues.map(() => 'default'),
    pointers: [
      { index: low, label: 'low' },
      { index: high, label: 'high' },
    ],
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midVal = sortedValues[mid];

    const states: ArrayCellState[] = sortedValues.map((_, idx) => {
      if (idx < low || idx > high) return 'discarded';
      if (idx === mid) return midVal === target ? 'found' : 'compare';
      return 'default';
    });

    if (midVal === target) {
      foundIndex = mid;
      steps.push({
        title: `Match at Mid Index ${mid}`,
        description: `arr[${mid}] = ${midVal} equals target ${target}. Search succeeds.`,
        values: [...sortedValues],
        cellStates: states,
        pointers: [{ index: mid, label: 'found' }],
        highlightNote: `Found at index ${mid}`,
      });
      break;
    } else if (midVal < target) {
      steps.push({
        title: `Compare Mid Index ${mid} (${midVal} < ${target})`,
        description: `${midVal} is smaller than ${target}, so discard indices [0..${mid}] and set low = ${mid + 1}.`,
        values: [...sortedValues],
        cellStates: states,
        pointers: [
          { index: low, label: 'low' },
          { index: mid, label: 'mid' },
          { index: high, label: 'high' },
        ],
      });
      low = mid + 1;
    } else {
      steps.push({
        title: `Compare Mid Index ${mid} (${midVal} > ${target})`,
        description: `${midVal} is greater than ${target}, so discard indices [${mid}..${sortedValues.length - 1}] and set high = ${mid - 1}.`,
        values: [...sortedValues],
        cellStates: states,
        pointers: [
          { index: low, label: 'low' },
          { index: mid, label: 'mid' },
          { index: high, label: 'high' },
        ],
      });
      high = mid - 1;
    }
  }

  if (foundIndex === -1) {
    steps.push({
      title: 'Search Space Exhausted',
      description: `low (${low}) > high (${high}). Target ${target} is not present in the array.`,
      values: [...sortedValues],
      cellStates: sortedValues.map(() => 'discarded'),
      highlightNote: 'Not Found (-1)',
    });
  }

  return { foundIndex, steps };
}

export function traceBubbleSort(values: number[]): {
  sorted: number[];
  comparisons: number;
  swaps: number;
  steps: ArrayStep[];
} {
  const arr = [...values];
  const n = arr.length;
  const steps: ArrayStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    title: 'Initial Unsorted Array',
    description: `Bubble Sort repeatedly bubbles the largest unsorted value to the right boundary.`,
    values: [...arr],
    cellStates: arr.map(() => 'default'),
  });

  for (let pass = 0; pass < n - 1; pass++) {
    let swappedInPass = false;
    for (let j = 0; j < n - 1 - pass; j++) {
      comparisons++;
      const compareStates: ArrayCellState[] = arr.map((_, idx) => {
        if (idx >= n - pass) return 'sorted';
        if (idx === j || idx === j + 1) return 'compare';
        return 'default';
      });
      steps.push({
        title: `Pass ${pass + 1} · Compare [${j}] & [${j + 1}]`,
        description: `Compare ${arr[j]} and ${arr[j + 1]}${arr[j] > arr[j + 1] ? ' → out of order, will swap.' : ' → already in order.'}`,
        values: [...arr],
        cellStates: compareStates,
        pointers: [
          { index: j, label: 'j' },
          { index: j + 1, label: 'j+1' },
        ],
      });

      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swaps++;
        swappedInPass = true;

        const swapStates: ArrayCellState[] = arr.map((_, idx) => {
          if (idx >= n - pass) return 'sorted';
          if (idx === j || idx === j + 1) return 'swap';
          return 'default';
        });
        steps.push({
          title: `Pass ${pass + 1} · Swap [${j}] & [${j + 1}]`,
          description: `Swapped to place ${arr[j]} before ${arr[j + 1]}.`,
          values: [...arr],
          cellStates: swapStates,
          pointers: [
            { index: j, label: 'swap' },
            { index: j + 1, label: 'swap' },
          ],
        });
      }
    }
    if (!swappedInPass) {
      steps.push({
        title: `Early Exit After Pass ${pass + 1}`,
        description: 'Zero swaps occurred during this pass, confirming the array is fully sorted.',
        values: [...arr],
        cellStates: arr.map(() => 'sorted'),
        highlightNote: 'Sorted Early',
      });
      return { sorted: arr, comparisons, swaps, steps };
    }
  }

  steps.push({
    title: 'Array Sorted',
    description: `Completed in ${comparisons} comparison${comparisons === 1 ? '' : 's'} and ${swaps} swap${swaps === 1 ? '' : 's'}.`,
    values: [...arr],
    cellStates: arr.map(() => 'sorted'),
    highlightNote: 'Sorted',
  });

  return { sorted: arr, comparisons, swaps, steps };
}

export function traceInsertionSort(values: number[]): {
  sorted: number[];
  comparisons: number;
  shifts: number;
  steps: ArrayStep[];
} {
  const arr = [...values];
  const n = arr.length;
  const steps: ArrayStep[] = [];
  let comparisons = 0;
  let shifts = 0;

  steps.push({
    title: 'Initial Array',
    description: `Index 0 (${arr[0]}) forms an initial 1-element sorted prefix.`,
    values: [...arr],
    cellStates: arr.map((_, idx) => (idx === 0 ? 'sorted' : 'default')),
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      title: `Pick Key = ${key} (Index ${i})`,
      description: `Insert ${key} into the sorted prefix [0..${i - 1}].`,
      values: [...arr],
      cellStates: arr.map((_, idx) => {
        if (idx === i) return 'key';
        if (idx < i) return 'sorted';
        return 'default';
      }),
      pointers: [{ index: i, label: 'key' }],
      highlightNote: `key = ${key}`,
    });

    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        shifts++;
        steps.push({
          title: `Shift ${arr[j]} Right`,
          description: `${arr[j]} > ${key}, so shift ${arr[j]} from index ${j} to ${j + 1}.`,
          values: [...arr],
          cellStates: arr.map((_, idx) => {
            if (idx === j + 1) return 'swap';
            if (idx === j) return 'compare';
            if (idx <= i) return 'sorted';
            return 'default';
          }),
          pointers: [
            { index: j, label: 'j' },
            { index: j + 1, label: 'j+1' },
          ],
          highlightNote: `key = ${key}`,
        });
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    steps.push({
      title: `Place Key ${key} at Index ${j + 1}`,
      description: `Sorted prefix now spans [0..${i}].`,
      values: [...arr],
      cellStates: arr.map((_, idx) => {
        if (idx === j + 1) return 'inserted';
        if (idx <= i) return 'sorted';
        return 'default';
      }),
      pointers: [{ index: j + 1, label: 'placed' }],
    });
  }

  steps.push({
    title: 'Array Sorted',
    description: `Completed in ${comparisons} comparison${comparisons === 1 ? '' : 's'} and ${shifts} shift${shifts === 1 ? '' : 's'}.`,
    values: [...arr],
    cellStates: arr.map(() => 'sorted'),
    highlightNote: 'Sorted',
  });

  return { sorted: arr, comparisons, shifts, steps };
}

/* ---------- Pure State Reducers for Personal Book Stack (LIFO) ---------- */

export interface BookStackState {
  capacity: number;
  items: string[];
  lastAction: string;
  status: 'idle' | 'ok' | 'empty' | 'full';
  peekedItem: string | null;
  log: string[];
}

export function createInitialBookStack(capacity = 5): BookStackState {
  return {
    capacity,
    items: ['Let Us C', 'Data Structures Through C'],
    lastAction: 'Initialized book stack with 2 books.',
    status: 'idle',
    peekedItem: null,
    log: ['Initialized with 2 books (capacity 5).'],
  };
}

export function pushBook(state: BookStackState, rawTitle: string): BookStackState {
  const title = rawTitle.trim();
  if (!title) {
    return {
      ...state,
      status: 'empty',
      lastAction: 'Enter a book title before pushing onto the stack.',
    };
  }
  if (state.items.length >= state.capacity) {
    const msg = `Stack Overflow: Stack is full (${state.capacity}/${state.capacity}). Pop a book before pushing "${title}".`;
    return {
      ...state,
      status: 'full',
      peekedItem: null,
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 12),
    };
  }
  const items = [...state.items, title];
  const msg = `Pushed "${title}" onto Top (index ${items.length - 1}).`;
  return {
    ...state,
    items,
    status: 'ok',
    peekedItem: null,
    lastAction: msg,
    log: [msg, ...state.log].slice(0, 12),
  };
}

export function popBook(state: BookStackState): BookStackState {
  if (state.items.length === 0) {
    const msg = 'Stack Underflow: Book stack is empty — nothing to pop.';
    return {
      ...state,
      status: 'empty',
      peekedItem: null,
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 12),
    };
  }
  const popped = state.items[state.items.length - 1];
  const items = state.items.slice(0, -1);
  const msg = `Popped "${popped}" from Top. Remaining books: ${items.length}.`;
  return {
    ...state,
    items,
    status: 'ok',
    peekedItem: null,
    lastAction: msg,
    log: [msg, ...state.log].slice(0, 12),
  };
}

export function peekBook(state: BookStackState): BookStackState {
  if (state.items.length === 0) {
    const msg = 'Stack is empty — Top pointer is -1 (nothing to peek).';
    return {
      ...state,
      status: 'empty',
      peekedItem: null,
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 12),
    };
  }
  const topBook = state.items[state.items.length - 1];
  const msg = `Peek: Top of stack is "${topBook}" (index ${state.items.length - 1}).`;
  return {
    ...state,
    status: 'ok',
    peekedItem: topBook,
    lastAction: msg,
    log: [msg, ...state.log].slice(0, 12),
  };
}

/* ---------- Pure State Reducers for Railway Reservation FIFO Queue ---------- */

export interface PassengerRecord {
  pnr: string;
  name: string;
}

export interface RailwayQueueState {
  confirmedCapacity: number;
  waitlistCapacity: number;
  nextTicketNum: number;
  confirmed: PassengerRecord[];
  waitlist: PassengerRecord[];
  lastAction: string;
  status: 'idle' | 'ok' | 'empty' | 'full' | 'promoted';
  log: string[];
}

export function createInitialRailwayQueue(
  confirmedCapacity = 4,
  waitlistCapacity = 3
): RailwayQueueState {
  return {
    confirmedCapacity,
    waitlistCapacity,
    nextTicketNum: 105,
    confirmed: [
      { pnr: 'PNR-101', name: 'Ananya Sen' },
      { pnr: 'PNR-102', name: 'Rohan Das' },
      { pnr: 'PNR-103', name: 'Priya Mondal' },
    ],
    waitlist: [{ pnr: 'PNR-104', name: 'Arjun Ghosh' }],
    lastAction: '3 confirmed seats occupied, 1 passenger in waiting list.',
    status: 'idle',
    log: ['Initialized reservation queue (4 confirmed seats, 3 waitlist slots).'],
  };
}

export function bookPassenger(state: RailwayQueueState, rawName: string): RailwayQueueState {
  const name = rawName.trim();
  if (!name) {
    return {
      ...state,
      status: 'empty',
      lastAction: 'Enter a passenger name to book a ticket.',
    };
  }

  const record: PassengerRecord = { pnr: `PNR-${state.nextTicketNum}`, name };

  if (state.confirmed.length < state.confirmedCapacity) {
    const confirmed = [...state.confirmed, record];
    const msg = `Confirmed ${record.pnr} (${record.name}) at seat #${confirmed.length}.`;
    return {
      ...state,
      nextTicketNum: state.nextTicketNum + 1,
      confirmed,
      status: 'ok',
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 14),
    };
  }

  if (state.waitlist.length < state.waitlistCapacity) {
    const waitlist = [...state.waitlist, record];
    const msg = `Confirmed coach full — placed ${record.pnr} (${record.name}) at WL-${waitlist.length}.`;
    return {
      ...state,
      nextTicketNum: state.nextTicketNum + 1,
      waitlist,
      status: 'ok',
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 14),
    };
  }

  const msg = `Reservation Full: Confirmed (${state.confirmedCapacity}/${state.confirmedCapacity}) and Waiting List (${state.waitlistCapacity}/${state.waitlistCapacity}) are both full.`;
  return {
    ...state,
    status: 'full',
    lastAction: msg,
    log: [msg, ...state.log].slice(0, 14),
  };
}

export function boardNextPassenger(state: RailwayQueueState): RailwayQueueState {
  if (state.confirmed.length === 0) {
    const msg = 'Queue Underflow: No confirmed passengers waiting to board.';
    return {
      ...state,
      status: 'empty',
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 14),
    };
  }

  const [front, ...restConfirmed] = state.confirmed;
  if (state.waitlist.length > 0) {
    const [promoted, ...restWaitlist] = state.waitlist;
    const msg = `Dequeued/Boarded ${front.pnr} (${front.name}). Promoted ${promoted.pnr} (${promoted.name}) from WL-1 to Confirmed.`;
    return {
      ...state,
      confirmed: [...restConfirmed, promoted],
      waitlist: restWaitlist,
      status: 'promoted',
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 14),
    };
  }

  const msg = `Dequeued/Boarded ${front.pnr} (${front.name}) from front of FIFO queue.`;
  return {
    ...state,
    confirmed: restConfirmed,
    status: 'ok',
    lastAction: msg,
    log: [msg, ...state.log].slice(0, 14),
  };
}

export function cancelPassenger(state: RailwayQueueState, pnr: string): RailwayQueueState {
  const confirmedIdx = state.confirmed.findIndex((p) => p.pnr === pnr);
  if (confirmedIdx !== -1) {
    const cancelled = state.confirmed[confirmedIdx];
    const nextConfirmed = state.confirmed.filter((_, idx) => idx !== confirmedIdx);
    if (state.waitlist.length > 0) {
      const [promoted, ...restWaitlist] = state.waitlist;
      nextConfirmed.push(promoted);
      const msg = `Cancelled ${cancelled.pnr} (${cancelled.name}). Automatically promoted first in Waiting List: ${promoted.pnr} (${promoted.name}) → Confirmed.`;
      return {
        ...state,
        confirmed: nextConfirmed,
        waitlist: restWaitlist,
        status: 'promoted',
        lastAction: msg,
        log: [msg, ...state.log].slice(0, 14),
      };
    }

    const msg = `Cancelled confirmed ticket ${cancelled.pnr} (${cancelled.name}). Waiting list is empty.`;
    return {
      ...state,
      confirmed: nextConfirmed,
      status: 'ok',
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 14),
    };
  }

  const waitIdx = state.waitlist.findIndex((p) => p.pnr === pnr);
  if (waitIdx !== -1) {
    const cancelled = state.waitlist[waitIdx];
    const nextWaitlist = state.waitlist.filter((_, idx) => idx !== waitIdx);
    const msg = `Cancelled waitlisted ticket ${cancelled.pnr} (${cancelled.name}).`;
    return {
      ...state,
      waitlist: nextWaitlist,
      status: 'ok',
      lastAction: msg,
      log: [msg, ...state.log].slice(0, 14),
    };
  }

  return {
    ...state,
    status: 'empty',
    lastAction: `Ticket ${pnr} was not found in confirmed or waiting lists.`,
  };
}

/* ---------- 8 DSA Program Definitions ---------- */

const DSA_STEP_PROGRAMS: StandardProgramDef[] = [
  {
    id: 'dsa-duplicate-detection',
    subjectId: 'dsa',
    order: 1,
    title: 'Duplicate Detection in Array',
    shortDescription: 'Scan an array and highlight any elements that appear more than once.',
    conceptNote:
      'Checks whether any element recurs across indices, illustrating membership lookup and duplicate index reporting.',
    kind: 'dsa-steps',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'array',
        label: 'Array Elements',
        type: 'numberList',
        defaultValue: '14, 7, 23, 7, 41, 14, 9',
        helperText: '2 to 14 integers separated by commas or spaces.',
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.array, 'Array', { minItems: 2, maxItems: 14 });
      if (!listRes.ok) {
        return { ok: false, fieldErrors: { array: listRes.error }, message: listRes.error };
      }
      const { duplicates, steps } = traceDuplicateDetection(listRes.value);
      return {
        ok: true,
        output: {
          headline:
            duplicates.length > 0
              ? `Duplicates Found: ${duplicates.join(', ')}`
              : 'No Duplicates Found',
          summary:
            duplicates.length > 0
              ? `Detected ${duplicates.length} repeated value${duplicates.length === 1 ? '' : 's'} across ${listRes.value.length} elements.`
              : `All ${listRes.value.length} elements are distinct.`,
          arraySteps: steps,
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    int arr[] = {14, 7, 23, 7, 41, 14, 9};
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    int found = 0;

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] == arr[j]) {
                printf("Duplicate %d at indices %d and %d\\n", arr[i], i, j);
                found = 1;
                break;
            }
        }
    }

    if (!found) {
        printf("No duplicates found.\\n");
    }
    return 0;
}`,
  },
  {
    id: 'dsa-array-insert',
    subjectId: 'dsa',
    order: 2,
    title: 'Insert Element by Index',
    shortDescription: 'Shift trailing elements right to insert a new integer at a chosen 0-based index.',
    conceptNote:
      'Array insertion at position k requires shifting elements from index n-1 down to k one slot right — O(n) worst-case time.',
    kind: 'dsa-steps',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'array',
        label: 'Initial Array',
        type: 'numberList',
        defaultValue: '10, 20, 30, 40, 50',
        helperText: '1 to 12 integers.',
      },
      {
        key: 'index',
        label: 'Insertion Index (0-based)',
        type: 'integer',
        defaultValue: '2',
        min: 0,
        max: 12,
        helperText: 'Must be between 0 and current array length.',
      },
      {
        key: 'value',
        label: 'Value to Insert',
        type: 'integer',
        defaultValue: '25',
        min: -1000000,
        max: 1000000,
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.array, 'Array', { minItems: 1, maxItems: 12 });
      const valRes = parseIntegerInRange(inputs.value, 'Value to insert', -1000000, 1000000);
      const fieldErrors: Record<string, string> = {};
      if (!listRes.ok) fieldErrors.array = listRes.error;
      if (!valRes.ok) fieldErrors.value = valRes.error;

      const maxIdx = listRes.ok ? listRes.value.length : 12;
      const idxRes = parseIntegerInRange(inputs.index, 'Insertion index', 0, maxIdx);
      if (!idxRes.ok) fieldErrors.index = idxRes.error;

      if (Object.keys(fieldErrors).length > 0 || !listRes.ok || !valRes.ok || !idxRes.ok) {
        return { ok: false, fieldErrors, message: 'Check array, index range, and value to insert.' };
      }

      const { result, steps } = traceArrayInsert(listRes.value, idxRes.value, valRes.value);
      return {
        ok: true,
        output: {
          headline: `Inserted ${valRes.value} at Index ${idxRes.value}`,
          summary: `Resulting array (${result.length} elements): [${result.join(', ')}].`,
          arraySteps: steps,
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    int arr[20] = {10, 20, 30, 40, 50};
    int n = 5, pos = 2, value = 25;

    if (pos < 0 || pos > n) {
        printf("Invalid insertion index.\\n");
        return 1;
    }

    for (int i = n; i > pos; i--) {
        arr[i] = arr[i - 1];
    }
    arr[pos] = value;
    n++;

    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}`,
  },
  {
    id: 'dsa-array-delete',
    subjectId: 'dsa',
    order: 3,
    title: 'Delete Element by Index',
    shortDescription: 'Remove an element at a 0-based index and shift subsequent elements left.',
    conceptNote:
      'Deleting index k overwrites arr[k] through arr[n-2] by shifting elements left and reducing logical array size by 1.',
    kind: 'dsa-steps',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'array',
        label: 'Initial Array',
        type: 'numberList',
        defaultValue: '10, 20, 30, 40, 50',
        helperText: '1 to 12 integers.',
      },
      {
        key: 'index',
        label: 'Index to Delete (0-based)',
        type: 'integer',
        defaultValue: '2',
        min: 0,
        max: 11,
        helperText: 'Must be between 0 and length - 1.',
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.array, 'Array', { minItems: 1, maxItems: 12 });
      const fieldErrors: Record<string, string> = {};
      if (!listRes.ok) fieldErrors.array = listRes.error;

      const maxIdx = listRes.ok ? listRes.value.length - 1 : 11;
      const idxRes = parseIntegerInRange(inputs.index, 'Delete index', 0, maxIdx);
      if (!idxRes.ok) fieldErrors.index = idxRes.error;

      if (Object.keys(fieldErrors).length > 0 || !listRes.ok || !idxRes.ok) {
        return { ok: false, fieldErrors, message: 'Provide a valid array and an index within bounds.' };
      }

      const { removed, result, steps } = traceArrayDelete(listRes.value, idxRes.value);
      return {
        ok: true,
        output: {
          headline: `Deleted ${removed} from Index ${idxRes.value}`,
          summary: `Remaining array (${result.length} element${result.length === 1 ? '' : 's'}): [${result.join(', ')}].`,
          arraySteps: steps,
        },
      };
    },
    referenceCode: `#include <stdio.h>

int main(void) {
    int arr[20] = {10, 20, 30, 40, 50};
    int n = 5, pos = 2;

    if (pos < 0 || pos >= n) {
        printf("Invalid deletion index.\\n");
        return 1;
    }

    int removed = arr[pos];
    for (int i = pos; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }
    n--;

    printf("Removed: %d\\nUpdated: ", removed);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}`,
  },
  {
    id: 'dsa-binary-search',
    subjectId: 'dsa',
    order: 4,
    title: 'Binary Search',
    shortDescription: 'Halve a sorted search interval repeatedly in O(log n) time to locate a target.',
    conceptNote:
      'Requires an ascending sorted array. Each comparison eliminates half of the remaining candidates by advancing low or high.',
    kind: 'dsa-steps',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'array',
        label: 'Sorted Array (Ascending)',
        type: 'numberList',
        defaultValue: '4, 11, 18, 25, 33, 47, 56, 68, 82',
        helperText: 'Enter 2 to 14 integers in ascending order.',
      },
      {
        key: 'target',
        label: 'Target Value',
        type: 'integer',
        defaultValue: '47',
        min: -1000000,
        max: 1000000,
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.array, 'Sorted array', { minItems: 2, maxItems: 14 });
      const targetRes = parseIntegerInRange(inputs.target, 'Target value', -1000000, 1000000);
      const fieldErrors: Record<string, string> = {};
      if (!listRes.ok) fieldErrors.array = listRes.error;
      if (!targetRes.ok) fieldErrors.target = targetRes.error;

      if (listRes.ok) {
        for (let i = 1; i < listRes.value.length; i++) {
          if (listRes.value[i] < listRes.value[i - 1]) {
            fieldErrors.array = `Array must be sorted in ascending order (${listRes.value[i - 1]} > ${listRes.value[i]} at index ${i}).`;
            break;
          }
        }
      }

      if (Object.keys(fieldErrors).length > 0 || !listRes.ok || !targetRes.ok) {
        return {
          ok: false,
          fieldErrors,
          message: fieldErrors.array ?? 'Enter an ascending sorted array and a valid integer target.',
        };
      }

      const { foundIndex, steps } = traceBinarySearch(listRes.value, targetRes.value);
      return {
        ok: true,
        output: {
          headline:
            foundIndex !== -1
              ? `Found ${targetRes.value} at Index ${foundIndex}`
              : `${targetRes.value} Not Found`,
          summary:
            foundIndex !== -1
              ? `Located target at 0-based index ${foundIndex} in ${steps.length - 1} probe step${steps.length - 1 === 1 ? '' : 's'}.`
              : `Exhausted the search interval without matching ${targetRes.value}.`,
          arraySteps: steps,
        },
      };
    },
    referenceCode: `#include <stdio.h>

int binary_search(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target)  low = mid + 1;
        else                    high = mid - 1;
    }
    return -1;
}

int main(void) {
    int arr[] = {4, 11, 18, 25, 33, 47, 56, 68, 82};
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    int target = 47;
    int idx = binary_search(arr, n, target);

    if (idx != -1) printf("Found %d at index %d\\n", target, idx);
    else           printf("%d not found\\n", target);
    return 0;
}`,
  },
  {
    id: 'dsa-bubble-sort',
    subjectId: 'dsa',
    order: 5,
    title: 'Bubble Sort',
    shortDescription: 'Sort integers by repeatedly comparing and swapping adjacent out-of-order pairs.',
    conceptNote:
      'After pass p, the largest p elements settle into their final rightmost positions. Includes early termination when a full pass performs zero swaps.',
    kind: 'dsa-steps',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'array',
        label: 'Unsorted Array',
        type: 'numberList',
        defaultValue: '38, 12, 45, 7, 29, 19',
        helperText: '2 to 10 integers for smooth step-by-step playback.',
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.array, 'Array', { minItems: 2, maxItems: 10 });
      if (!listRes.ok) {
        return { ok: false, fieldErrors: { array: listRes.error }, message: listRes.error };
      }

      const { sorted, comparisons, swaps, steps } = traceBubbleSort(listRes.value);
      return {
        ok: true,
        output: {
          headline: `Sorted: [${sorted.join(', ')}]`,
          summary: `Completed with ${comparisons} comparison${comparisons === 1 ? '' : 's'} and ${swaps} swap${swaps === 1 ? '' : 's'}.`,
          arraySteps: steps,
        },
      };
    },
    referenceCode: `#include <stdio.h>

void bubble_sort(int arr[], int n) {
    for (int pass = 0; pass < n - 1; pass++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - pass; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int main(void) {
    int arr[] = {38, 12, 45, 7, 29, 19};
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    bubble_sort(arr, n);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
  },
  {
    id: 'dsa-insertion-sort',
    subjectId: 'dsa',
    order: 6,
    title: 'Insertion Sort',
    shortDescription: 'Build a sorted prefix one key at a time by shifting larger elements right.',
    conceptNote:
      'Efficient on small or nearly sorted arrays (O(n) best case, O(n²) worst case) and stable because equal keys preserve relative order.',
    kind: 'dsa-steps',
    referenceLanguage: 'C',
    fields: [
      {
        key: 'array',
        label: 'Unsorted Array',
        type: 'numberList',
        defaultValue: '24, 9, 31, 14, 5, 18',
        helperText: '2 to 10 integers for clear shift-and-place visualization.',
      },
    ],
    run(inputs) {
      const listRes = parseIntegerList(inputs.array, 'Array', { minItems: 2, maxItems: 10 });
      if (!listRes.ok) {
        return { ok: false, fieldErrors: { array: listRes.error }, message: listRes.error };
      }

      const { sorted, comparisons, shifts, steps } = traceInsertionSort(listRes.value);
      return {
        ok: true,
        output: {
          headline: `Sorted: [${sorted.join(', ')}]`,
          summary: `Completed with ${comparisons} comparison${comparisons === 1 ? '' : 's'} and ${shifts} element shift${shifts === 1 ? '' : 's'}.`,
          arraySteps: steps,
        },
      };
    },
    referenceCode: `#include <stdio.h>

void insertion_sort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main(void) {
    int arr[] = {24, 9, 31, 14, 5, 18};
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    insertion_sort(arr, n);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
  },
];

const DSA_INTERACTIVE_PROGRAMS: InteractiveStructureProgramDef[] = [
  {
    id: 'dsa-book-stack',
    subjectId: 'dsa',
    order: 7,
    title: 'Personal Book Stack (LIFO)',
    shortDescription: 'Push, Pop, and Peek books on a bounded Last-In, First-Out stack.',
    conceptNote:
      'Every addition and removal occurs strictly at the Top pointer. Pushing onto a full stack triggers Overflow; popping an empty stack triggers Underflow.',
    kind: 'dsa-stack',
    referenceLanguage: 'C',
    referenceCode: `#include <stdio.h>
#include <string.h>

#define MAX_BOOKS 5

typedef struct {
    char titles[MAX_BOOKS][64];
    int top;
} BookStack;

void push(BookStack *s, const char *title) {
    if (s->top == MAX_BOOKS - 1) {
        printf("Stack Overflow: cannot push '%s'\\n", title);
        return;
    }
    strcpy(s->titles[++s->top], title);
}

void pop(BookStack *s) {
    if (s->top == -1) {
        printf("Stack Underflow: stack is empty\\n");
        return;
    }
    printf("Popped: %s\\n", s->titles[s->top--]);
}

void peek(const BookStack *s) {
    if (s->top == -1) printf("Stack is empty\\n");
    else              printf("Top book: %s\\n", s->titles[s->top]);
}`,
  },
  {
    id: 'dsa-railway-queue',
    subjectId: 'dsa',
    order: 8,
    title: 'Railway Reservation FIFO Queue',
    shortDescription: 'Book seats, board in FIFO order, and cancel tickets to promote the waiting list.',
    conceptNote:
      'Combines a confirmed berth queue with a bounded FIFO waiting list. Cancelling any confirmed ticket immediately promotes WL-1 into the confirmed queue.',
    kind: 'dsa-queue',
    referenceLanguage: 'C',
    referenceCode: `#include <stdio.h>
#include <string.h>

#define MAX_CONFIRMED 4
#define MAX_WAITLIST  3

typedef struct {
    char confirmed[MAX_CONFIRMED][48];
    int c_count;
    char waitlist[MAX_WAITLIST][48];
    int w_count;
} ReservationQueue;

void promote_waitlist(ReservationQueue *q) {
    if (q->c_count < MAX_CONFIRMED && q->w_count > 0) {
        strcpy(q->confirmed[q->c_count++], q->waitlist[0]);
        for (int i = 0; i < q->w_count - 1; i++) {
            strcpy(q->waitlist[i], q->waitlist[i + 1]);
        }
        q->w_count--;
    }
}

void cancel_confirmed(ReservationQueue *q, int idx) {
    if (idx < 0 || idx >= q->c_count) return;
    for (int i = idx; i < q->c_count - 1; i++) {
        strcpy(q->confirmed[i], q->confirmed[i + 1]);
    }
    q->c_count--;
    promote_waitlist(q);
}`,
  },
];

export const DSA_PROGRAMS: ProgramDef[] = [...DSA_STEP_PROGRAMS, ...DSA_INTERACTIVE_PROGRAMS];
