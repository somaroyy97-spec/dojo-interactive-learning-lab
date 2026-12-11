import test from 'node:test';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import {
  ALL_PROGRAMS,
  IMPLEMENTED_PROGRAMS,
  REGISTERED_ONLY_PROGRAMS,
  getProgramsBySubject,
  isProgramImplemented,
} from './registry';
import { searchCatalog } from '../lib/search';
import {
  PLAYGROUND_BRIDGE_CHANNEL,
  PLAYGROUND_CSP,
  buildDownloadableHtml,
  buildPlaygroundSrcDoc,
  escapeClosingTag,
  validateConsoleBridgeMessage,
} from './webPlaygroundBuilder';
import { WEB_DEV_PROGRAMS } from './webDevPrograms';
import {
  C_PROGRAMS,
  checkArmstrong,
  computeFactorialExact,
  computeRecursiveGcd,
} from './cPrograms';
import {
  PYTHON_PROGRAMS,
  computeWordFrequency,
  evaluateLeapYearNested,
  findSecondDistinctLargest,
} from './pythonPrograms';
import {
  bookPassenger,
  boardNextPassenger,
  cancelPassenger,
  createInitialBookStack,
  createInitialRailwayQueue,
  peekBook,
  popBook,
  pushBook,
  traceArrayDelete,
  traceArrayInsert,
  traceBinarySearch,
  traceBubbleSort,
  traceDuplicateDetection,
  traceInsertionSort,
} from './dsaPrograms';
import { DBMS_PROGRAMS, DBMS_SEED_SQL } from './dbmsSeed';
import {
  clearAllProgress,
  loadProgress,
  markProgramCompleted,
  recordProgramVisit,
  toggleFavoriteProgram,
} from '../lib/storage';
import { SUBJECT_CHAPTERS, groupProgramsByChapter } from '../data/chapters';
import { SUBJECTS } from '../data/subjects';
import { resolveReducedMotion } from '../lib/motion';
import { loadSettings, saveSettings, updateSettings } from '../lib/settings';

test('registry exposes 5 subjects and 47 interactive assignments (all 15 Web Dev Ready to Practice)', () => {
  assert.equal(SUBJECTS.length, 5);
  assert.equal(ALL_PROGRAMS.length, 47);
  assert.equal(IMPLEMENTED_PROGRAMS.length, 47);
  assert.equal(REGISTERED_ONLY_PROGRAMS.length, 0);
  assert.equal(getProgramsBySubject('c').length, 10);
  assert.equal(getProgramsBySubject('python').length, 8);
  assert.equal(getProgramsBySubject('dsa').length, 8);
  assert.equal(getProgramsBySubject('dbms').length, 6);
  assert.equal(getProgramsBySubject('webdev').length, 15);

  for (const prog of getProgramsBySubject('webdev')) {
    assert.equal(isProgramImplemented(prog), true);
    assert.equal(prog.kind, 'web-playground');
    assert.equal(prog.availability, 'ready');
  }
  for (const prog of IMPLEMENTED_PROGRAMS) {
    assert.equal(isProgramImplemented(prog), true);
  }
});

test('Web Development playgrounds: all 15 apps have valid starter code, libraries, and offline assets', () => {
  assert.equal(WEB_DEV_PROGRAMS.length, 15);
  WEB_DEV_PROGRAMS.forEach((prog, idx) => {
    assert.equal(prog.order, idx + 1);
    assert.ok(prog.starterHtml.trim().length > 40, `${prog.id} starterHtml should be substantial`);
    assert.ok(prog.starterCss.trim().length > 40, `${prog.id} starterCss should be substantial`);
    assert.ok(prog.starterJs.trim().length > 40, `${prog.id} starterJs should be substantial`);
    assert.ok(prog.assignmentQuestion.trim().length > 20);
    assert.ok(prog.sourceNote.trim().length > 20);
    // Ensure zero external CDN links in starter code
    assert.equal(/https?:\/\//i.test(prog.starterHtml + prog.starterCss + prog.starterJs), false, `${prog.id} must not reference external URLs`);

    if (prog.order >= 7 && prog.order <= 9) {
      assert.deepEqual(prog.libraries, ['jquery']);
    } else if (prog.order >= 13 && prog.order <= 15) {
      assert.deepEqual(prog.libraries, ['bootstrap']);
    } else {
      assert.deepEqual(prog.libraries, []);
    }
  });
});

test('WebPlayground builder: enforces strict CSP, escapes closing tags, and validates console bridge messages', () => {
  assert.match(PLAYGROUND_CSP, /default-src 'none'/);
  assert.match(PLAYGROUND_CSP, /connect-src 'none'/);
  assert.match(PLAYGROUND_CSP, /img-src data: blob:/);

  assert.equal(escapeClosingTag('alert("</script>")', 'script'), 'alert("<\\/script>")');
  assert.equal(escapeClosingTag('body{/*</style>*/}', 'style'), 'body{/*<\\/style>*/}');

  const doc = buildPlaygroundSrcDoc({
    html: '<h1>Hello</h1>',
    css: 'h1 { color: red; }',
    js: 'console.log("</script>");',
    runId: 'run-42',
    vendors: { jqueryJs: 'window.jQuery = {};' },
    title: 'Test <Preview>',
  });
  assert.match(doc, /Content-Security-Policy/);
  assert.match(doc, /data-dojo-vendor="jquery"/);
  assert.doesNotMatch(doc, /data-dojo-vendor="bootstrap"/);
  assert.match(doc, /Test &lt;Preview&gt;/);
  assert.match(doc, /<\\\/script>/);

  // Valid message accepted
  const valid = validateConsoleBridgeMessage(
    {
      channel: PLAYGROUND_BRIDGE_CHANNEL,
      runId: 'run-42',
      type: 'console',
      level: 'log',
      args: ['Hello', 123],
      timestamp: '10:00:00',
    },
    'run-42'
  );
  assert.ok(valid);
  assert.deepEqual(valid.messages, ['Hello', '123']);

  // Wrong runId, forged channel, or bad level rejected
  assert.equal(
    validateConsoleBridgeMessage(
      { channel: PLAYGROUND_BRIDGE_CHANNEL, runId: 'stale-run', type: 'console', level: 'log', args: ['x'] },
      'run-42'
    ),
    null
  );
  assert.equal(
    validateConsoleBridgeMessage(
      { channel: 'other', runId: 'run-42', type: 'console', level: 'log', args: ['x'] },
      'run-42'
    ),
    null
  );
  assert.equal(
    validateConsoleBridgeMessage(
      { channel: PLAYGROUND_BRIDGE_CHANNEL, runId: 'run-42', type: 'console', level: 'debug', args: ['x'] },
      'run-42'
    ),
    null
  );

  const downloadable = buildDownloadableHtml(WEB_DEV_PROGRAMS[0], '<p>Hi</p>', 'p{}', 'console.log(1);');
  assert.match(downloadable, /<!doctype html>/i);
  assert.match(downloadable, /<p>Hi<\/p>/);
});

test('C labs: exact factorial 0..20 and boundary rejection', () => {
  assert.equal(computeFactorialExact(0).value, 1n);
  assert.equal(computeFactorialExact(5).value, 120n);
  assert.equal(computeFactorialExact(20).value, 2432902008176640000n);

  const factProg = C_PROGRAMS.find((p) => p.id === 'c-factorial')!;
  assert.equal(factProg.run({ n: '20' }).ok, true);
  assert.equal(factProg.run({ n: '21' }).ok, false);
  assert.equal(factProg.run({ n: '-1' }).ok, false);
  assert.equal(factProg.run({ n: 'abc' }).ok, false);
  assert.equal(factProg.run({ n: '' }).ok, false);
});

test('C labs: salary, temperature, Armstrong, prime, and recursive GCD edge cases', () => {
  const cSalary = C_PROGRAMS.find((p) => p.id === 'c-salary')!;
  const salaryRes = cSalary.run({ basic: '10000' });
  assert.equal(salaryRes.ok, true);
  if (salaryRes.ok) {
    assert.match(salaryRes.output.headline, /13,500\.00/);
  }
  assert.equal(cSalary.run({ basic: '-500' }).ok, false);

  const tempProg = C_PROGRAMS.find((p) => p.id === 'c-celsius-converter')!;
  assert.equal(tempProg.run({ celsius: '-273.15' }).ok, true);
  assert.equal(tempProg.run({ celsius: '-273.16' }).ok, false);

  assert.equal(checkArmstrong(153).isArmstrong, true);
  assert.equal(checkArmstrong(9474).isArmstrong, true);
  assert.equal(checkArmstrong(154).isArmstrong, false);

  assert.equal(computeRecursiveGcd(48, 18).gcd, 6);
  assert.equal(computeRecursiveGcd(-48, 18).gcd, 6);
  const gcdProg = C_PROGRAMS.find((p) => p.id === 'c-recursive-gcd')!;
  assert.equal(gcdProg.run({ a: '0', b: '0' }).ok, false);
});

test('Python labs: nested leap year (1900 false, 2000 true), salary, marks, second largest, word freq', () => {
  assert.equal(evaluateLeapYearNested(1900).isLeap, false);
  assert.equal(evaluateLeapYearNested(2000).isLeap, true);
  assert.equal(evaluateLeapYearNested(2024).isLeap, true);
  assert.equal(evaluateLeapYearNested(2025).isLeap, false);

  const pySalary = PYTHON_PROGRAMS.find((p) => p.id === 'py-salary')!;
  const pySalRes = pySalary.run({ basic: '20000' });
  assert.equal(pySalRes.ok, true);
  if (pySalRes.ok) {
    // HRA 4000, DA 3000 => Gross 27000; PF 2000 => Net 25000
    assert.match(pySalRes.output.headline, /25,000\.00/);
    assert.match(pySalRes.output.headline, /27,000\.00/);
  }

  const marksProg = PYTHON_PROGRAMS.find((p) => p.id === 'py-five-marks')!;
  const marksRes = marksProg.run({ m1: '80', m2: '85', m3: '90', m4: '75', m5: '95' });
  assert.equal(marksRes.ok, true);
  if (marksRes.ok) {
    assert.match(marksRes.output.headline, /85\.00%/);
  }
  assert.equal(marksProg.run({ m1: '101', m2: '80', m3: '80', m4: '80', m5: '80' }).ok, false);

  const secondRes = findSecondDistinctLargest([10, 10, 8, 5]);
  assert.equal(secondRes.ok, true);
  if (secondRes.ok) {
    assert.equal(secondRes.secondLargest, 8);
  }
  assert.equal(findSecondDistinctLargest([7, 7, 7]).ok, false);

  const wf = computeWordFrequency('Code, code! Practice code.');
  assert.equal(wf.totalWords, 4);
  assert.equal(wf.entries[0].word, 'code');
  assert.equal(wf.entries[0].count, 3);
});

test('DSA labs: array algorithms produce valid sorted/searched/mutated outcomes', () => {
  assert.deepEqual(traceDuplicateDetection([3, 1, 3, 2, 1]).duplicates, [3, 1]);
  assert.deepEqual(traceArrayInsert([10, 20, 30], 1, 15).result, [10, 15, 20, 30]);
  assert.deepEqual(traceArrayDelete([10, 20, 30], 1).result, [10, 30]);
  assert.equal(traceBinarySearch([2, 5, 9, 14, 21], 14).foundIndex, 3);
  assert.equal(traceBinarySearch([2, 5, 9, 14, 21], 15).foundIndex, -1);
  assert.deepEqual(traceBubbleSort([5, 1, 4, 2, 8]).sorted, [1, 2, 4, 5, 8]);
  assert.deepEqual(traceInsertionSort([9, 3, 7, 1, 5]).sorted, [1, 3, 5, 7, 9]);
});

test('DSA interactive structures: book stack LIFO bounds & railway queue waitlist promotion', () => {
  let stack = createInitialBookStack(2);
  assert.equal(stack.items.length, 2);
  stack = pushBook(stack, 'Overflow Book');
  assert.equal(stack.status, 'full');
  stack = peekBook(stack);
  assert.equal(stack.peekedItem, 'Data Structures Through C');
  stack = popBook(stack);
  stack = popBook(stack);
  assert.equal(stack.items.length, 0);
  stack = popBook(stack);
  assert.equal(stack.status, 'empty');

  let queue = createInitialRailwayQueue(2, 2);
  queue = {
    ...queue,
    confirmed: [
      { pnr: 'PNR-1', name: 'A' },
      { pnr: 'PNR-2', name: 'B' },
    ],
    waitlist: [{ pnr: 'PNR-3', name: 'C' }],
  };
  queue = bookPassenger(queue, 'D');
  assert.equal(queue.waitlist.length, 2);
  queue = bookPassenger(queue, 'E');
  assert.equal(queue.status, 'full');

  // Cancelling confirmed passenger promotes first waitlisted passenger (PNR-3)
  queue = cancelPassenger(queue, 'PNR-1');
  assert.equal(queue.status, 'promoted');
  assert.deepEqual(
    queue.confirmed.map((p) => p.pnr),
    ['PNR-2', 'PNR-3']
  );
  assert.deepEqual(
    queue.waitlist.map((p) => p.pnr),
    ['PNR-105']
  );

  // Boarding next passenger also dequeues front and promotes remaining waitlisted
  queue = boardNextPassenger(queue);
  assert.equal(queue.status, 'promoted');
  assert.equal(queue.confirmed[0].pnr, 'PNR-3');
  assert.equal(queue.waitlist.length, 0);
});

test('DBMS labs: real SQLite seed and all 6 reference SQL queries execute accurately', async () => {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.run(DBMS_SEED_SQL);

  // Exercise 1: Display all students (14 seeded)
  const r1 = db.exec(DBMS_PROGRAMS[0].defaultSql);
  assert.equal(r1[0].values.length, 14);

  // Exercise 2: Filter by department 2 (Electrical in Barasat)
  const r2 = db.exec(DBMS_PROGRAMS[1].defaultSql);
  assert.equal(r2[0].values.length, 4);
  for (const row of r2[0].values) {
    assert.equal(row[2], 2);
  }

  // Exercise 3: Order by name
  const r3 = db.exec(DBMS_PROGRAMS[2].defaultSql);
  const names = r3[0].values.map((row) => String(row[1]));
  const sortedNames = [...names].sort((a, b) => a.localeCompare(b));
  assert.deepEqual(names, sortedNames);

  // Exercise 4: Group counts across 5 departments
  const r4 = db.exec(DBMS_PROGRAMS[3].defaultSql);
  assert.equal(r4[0].values.length, 5);

  // Exercise 5: Join students to departments includes Dept 2 Electrical in Barasat
  const r5 = db.exec(DBMS_PROGRAMS[4].defaultSql);
  assert.equal(r5[0].values.length, 14);
  assert.equal(
    r5[0].values.some((row) => row[2] === 'Electrical' && row[3] === 'Barasat'),
    true
  );

  // Exercise 6: HAVING COUNT > 2 returns only Depts 1, 2, 3 (counts 4, 4, 3)
  const r6 = db.exec(DBMS_PROGRAMS[5].defaultSql);
  assert.equal(r6[0].values.length, 3);
  for (const row of r6[0].values) {
    assert.ok(Number(row[3]) > 2);
  }

  db.close();
});

test('Storage module: works safely without window/localStorage, tracks recent history, and never auto-credits visits', () => {
  let state = clearAllProgress();
  assert.equal(state.completedIds.length, 0);
  assert.deepEqual(state.recentProgramIds, []);

  state = recordProgramVisit(state, 'c-factorial');
  state = recordProgramVisit(state, 'py-leap-year');
  state = recordProgramVisit(state, 'c-factorial');
  assert.equal(state.recentProgramId, 'c-factorial');
  assert.deepEqual(state.recentProgramIds, ['c-factorial', 'py-leap-year']);
  assert.equal(state.completedIds.length, 0);

  state = markProgramCompleted(state, 'c-factorial');
  assert.deepEqual(state.completedIds, ['c-factorial']);

  state = toggleFavoriteProgram(state, 'c-factorial');
  assert.deepEqual(state.favoriteIds, ['c-factorial']);
  assert.deepEqual(loadProgress().favoriteIds, ['c-factorial']);
});

test('Chapters module: maps all 47 assignments across all 5 subjects with zero duplicates or omissions', () => {
  const mappedIds: string[] = [];
  for (const subject of SUBJECTS) {
    const programs = getProgramsBySubject(subject.id);
    const groups = groupProgramsByChapter(subject.id, programs);
    assert.ok(SUBJECT_CHAPTERS[subject.id].length >= 2);
    const groupedIds = groups.flatMap((g) => g.programs.map((p) => p.id));
    assert.equal(groupedIds.length, programs.length);
    mappedIds.push(...groupedIds);
  }
  assert.equal(mappedIds.length, ALL_PROGRAMS.length);
  assert.equal(new Set(mappedIds).size, 47);

  // Verify exact Web Development 4-category chapter distribution (6 + 3 + 3 + 3 = 15)
  const webChapters = SUBJECT_CHAPTERS.webdev;
  assert.equal(webChapters.length, 4);
  assert.deepEqual(
    webChapters.map((c) => ({ title: c.title, count: c.programIds.length })),
    [
      { title: 'JavaScript DOM', count: 6 },
      { title: 'jQuery', count: 3 },
      { title: 'Vanilla JavaScript', count: 3 },
      { title: 'Bootstrap', count: 3 },
    ]
  );
});

test('Settings & Motion modules: persist safely and resolve reduced motion accurately', () => {
  const initial = saveSettings({
    motionPreference: 'system',
    hasSeenIntro: false,
    libraryCompactView: false,
  });
  assert.equal(initial.motionPreference, 'system');

  const updated = updateSettings(initial, {
    motionPreference: 'reduced',
    hasSeenIntro: true,
    libraryCompactView: true,
  });
  assert.equal(loadSettings().motionPreference, 'reduced');
  assert.equal(loadSettings().hasSeenIntro, true);
  assert.equal(loadSettings().libraryCompactView, true);

  assert.equal(resolveReducedMotion('reduced', false), true);
  assert.equal(resolveReducedMotion('full', true), false);
  assert.equal(resolveReducedMotion('system', true), true);
  assert.equal(resolveReducedMotion('system', false), false);
  assert.equal(updated.motionPreference, 'reduced');
});

test('Global search module: searches across all 5 subjects and 47 assignments deterministically', () => {
  const empty = searchCatalog('', SUBJECTS, ALL_PROGRAMS);
  assert.equal(empty.subjects.length, 5);
  assert.equal(empty.programs.length, 0);

  const jqueryRes = searchCatalog('jQuery', SUBJECTS, ALL_PROGRAMS);
  assert.ok(jqueryRes.subjects.some((s) => s.id === 'webdev'));
  assert.ok(jqueryRes.programs.length >= 3);
  assert.ok(jqueryRes.programs.some((p) => p.title === 'Interactive Image Gallery'));

  const sqlRes = searchCatalog('BCA27103', SUBJECTS, ALL_PROGRAMS);
  assert.equal(sqlRes.subjects.length, 1);
  assert.equal(sqlRes.subjects[0].id, 'dbms');
  assert.equal(sqlRes.programs.length, 6);

  const exactRes = searchCatalog('Bubble Sort', SUBJECTS, ALL_PROGRAMS);
  assert.equal(exactRes.programs[0]?.id, 'dsa-bubble-sort');

  const noneRes = searchCatalog('nonexistent-xyz-token', SUBJECTS, ALL_PROGRAMS);
  assert.equal(noneRes.totalMatches, 0);
});

