import type { WebPlaygroundProgramDef } from '../../types/lab';
import { DEMO_IMAGES } from '../webDemoAssets';
import { buildDownloadableHtml } from '../webPlaygroundBuilder';

const SOURCE_NOTE =
  'Reconstructed educational implementation authored for the BCA Web Development syllabus (no external original document bundled).';

function makeDomProgram(
  spec: Omit<WebPlaygroundProgramDef, 'subjectId' | 'kind' | 'availability' | 'category' | 'libraries' | 'referenceLanguage' | 'sourceNote' | 'referenceCode'>
): WebPlaygroundProgramDef {
  const base = {
    ...spec,
    subjectId: 'webdev' as const,
    kind: 'web-playground' as const,
    availability: 'ready' as const,
    category: 'JavaScript DOM' as const,
    libraries: [],
    referenceLanguage: 'HTML/CSS/JS' as const,
    sourceNote: SOURCE_NOTE,
  };
  return {
    ...base,
    referenceCode: buildDownloadableHtml(base, base.starterHtml, base.starterCss, base.starterJs),
  };
}

export const DOM_WEB_PROGRAMS: WebPlaygroundProgramDef[] = [
  // 1. Registration Form with Client-Side Validation
  makeDomProgram({
    id: 'web-registration-form',
    order: 1,
    title: 'Registration Form with Client-Side Validation',
    shortDescription:
      'Validate name, email, password strength, and confirmation fields using native DOM events and accessible error messaging.',
    conceptNote:
      'Demonstrates submit interception via preventDefault(), live input validation, regular expression email checks, password confirmation matching, and ARIA invalid states.',
    assignmentQuestion:
      'Build a student registration form with client-side validation for Full Name (at least 2 characters), Email Address (valid format), Password (minimum 8 characters with letters and numbers), and Confirm Password (must match). Display field-level errors and clear confirmation feedback on valid submission.',
    focusTags: ['DOM Form Events', 'Regex Validation', 'ARIA Errors'],
    starterHtml: `<main class="card">
  <header class="head">
    <p class="eyebrow">Assignment 01 · JavaScript DOM</p>
    <h1>Student Registration</h1>
    <p class="sub">Complete all fields. Validation updates as you type and on submit.</p>
  </header>

  <form id="regForm" novalidate>
    <div class="field">
      <label for="fullName">Full Name</label>
      <input id="fullName" name="fullName" type="text" placeholder="e.g. Soma Roy" autocomplete="off" />
      <p class="error" id="err-fullName" role="alert"></p>
    </div>

    <div class="field">
      <label for="email">Email Address</label>
      <input id="email" name="email" type="email" placeholder="name@university.edu" autocomplete="off" />
      <p class="error" id="err-email" role="alert"></p>
    </div>

    <div class="field">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" placeholder="Min 8 chars, include a letter & number" />
      <div class="meter"><span id="strengthBar"></span></div>
      <p class="hint" id="strengthLabel">Strength: waiting for input</p>
      <p class="error" id="err-password" role="alert"></p>
    </div>

    <div class="field">
      <label for="confirmPassword">Confirm Password</label>
      <input id="confirmPassword" name="confirmPassword" type="password" placeholder="Re-enter password" />
      <p class="error" id="err-confirmPassword" role="alert"></p>
    </div>

    <div class="actions">
      <button type="submit" class="btn-primary">Register Account</button>
      <button type="button" id="resetBtn" class="btn-ghost">Clear Form</button>
    </div>
  </form>

  <section id="resultBanner" class="banner" hidden aria-live="polite"></section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
  display: grid;
  place-items: start center;
}
.card {
  width: 100%;
  max-width: 480px;
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 24px;
}
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 8px 0 4px; font-size: 24px; font-weight: 600; }
.sub { margin: 0 0 20px; font-size: 13px; color: #a39e95; }
.field { margin-bottom: 16px; }
label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 6px; }
input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #f5f0e5;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
}
input:focus { border-color: #ff5138; }
input[aria-invalid="true"] { border-color: #f87171; }
input[data-valid="true"] { border-color: #4ade80; }
.meter {
  height: 5px;
  border-radius: 99px;
  background: rgba(245, 240, 229, 0.1);
  margin-top: 8px;
  overflow: hidden;
}
.meter span {
  display: block;
  height: 100%;
  width: 0%;
  background: #ff5138;
  transition: width 0.2s, background-color 0.2s;
}
.hint { margin: 5px 0 0; font-size: 11px; color: #a39e95; }
.error { margin: 5px 0 0; font-size: 12px; color: #fca5a5; min-height: 16px; }
.actions { display: flex; gap: 10px; margin-top: 8px; }
button {
  cursor: pointer;
  border-radius: 999px;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid transparent;
}
.btn-primary { background: #ff5138; color: #080a0c; }
.btn-primary:hover { background: #ff6954; }
.btn-ghost {
  background: transparent;
  color: #cfc8ba;
  border-color: rgba(245, 240, 229, 0.2);
}
.btn-ghost:hover { border-color: rgba(245, 240, 229, 0.45); color: #f5f0e5; }
.banner {
  margin-top: 18px;
  padding: 14px;
  border-radius: 12px;
  font-size: 13px;
  line-height: 1.5;
}
.banner.ok {
  background: rgba(74, 222, 128, 0.12);
  border: 1px solid rgba(74, 222, 128, 0.4);
  color: #bbf7d0;
}
.banner.fail {
  background: rgba(248, 113, 113, 0.12);
  border: 1px solid rgba(248, 113, 113, 0.4);
  color: #fecaca;
}`,
    starterJs: `const form = document.getElementById('regForm');
const fields = {
  fullName: document.getElementById('fullName'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword'),
};
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const banner = document.getElementById('resultBanner');
const resetBtn = document.getElementById('resetBtn');

const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;

function setFieldState(name, errorMessage) {
  const input = fields[name];
  const errEl = document.getElementById('err-' + name);
  errEl.textContent = errorMessage;
  if (errorMessage) {
    input.setAttribute('aria-invalid', 'true');
    input.removeAttribute('data-valid');
  } else {
    input.setAttribute('aria-invalid', 'false');
    input.setAttribute('data-valid', 'true');
  }
  return !errorMessage;
}

function updateStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Za-z]/.test(pw)) score += 1;
  if (/\\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;

  const pct = score * 25;
  const labels = ['Waiting for input', 'Weak', 'Fair', 'Strong', 'Very strong'];
  const colors = ['#ff5138', '#f87171', '#fbbf24', '#34d399', '#4ade80'];
  strengthBar.style.width = pct + '%';
  strengthBar.style.backgroundColor = colors[score];
  strengthLabel.textContent = 'Strength: ' + labels[score];
}

function validateField(name) {
  const val = fields[name].value.trim();
  if (name === 'fullName') {
    if (!val) return setFieldState(name, 'Full name is required.');
    if (val.length < 2) return setFieldState(name, 'Enter at least 2 characters.');
    return setFieldState(name, '');
  }
  if (name === 'email') {
    if (!val) return setFieldState(name, 'Email address is required.');
    if (!EMAIL_RE.test(val)) return setFieldState(name, 'Enter a valid email address (e.g. name@domain.com).');
    return setFieldState(name, '');
  }
  if (name === 'password') {
    const raw = fields.password.value;
    updateStrength(raw);
    if (raw.length < 8) return setFieldState(name, 'Password must be at least 8 characters.');
    if (!/[A-Za-z]/.test(raw) || !/\\d/.test(raw)) {
      return setFieldState(name, 'Include at least one letter and one number.');
    }
    return setFieldState(name, '');
  }
  if (name === 'confirmPassword') {
    if (!fields.confirmPassword.value) return setFieldState(name, 'Please confirm your password.');
    if (fields.confirmPassword.value !== fields.password.value) {
      return setFieldState(name, 'Passwords do not match.');
    }
    return setFieldState(name, '');
  }
  return true;
}

Object.keys(fields).forEach((name) => {
  fields[name].addEventListener('input', () => {
    validateField(name);
    if (name === 'password' && fields.confirmPassword.value) {
      validateField('confirmPassword');
    }
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const checks = Object.keys(fields).map((name) => validateField(name));
  const firstInvalid = Object.keys(fields).find((_, idx) => !checks[idx]);

  banner.hidden = false;
  if (firstInvalid) {
    banner.className = 'banner fail';
    banner.textContent = 'Please fix the highlighted validation errors before submitting.';
    fields[firstInvalid].focus();
    console.warn('Validation failed on field:', firstInvalid);
    return;
  }

  const submittedName = fields.fullName.value.trim();
  const submittedEmail = fields.email.value.trim();
  banner.className = 'banner ok';
  banner.textContent = 'Registration validated for ' + submittedName + ' (' + submittedEmail + '). Ready to proceed.';
  console.log('Registration submitted:', { name: submittedName, email: submittedEmail });
});

resetBtn.addEventListener('click', () => {
  form.reset();
  Object.keys(fields).forEach((name) => {
    fields[name].removeAttribute('aria-invalid');
    fields[name].removeAttribute('data-valid');
    document.getElementById('err-' + name).textContent = '';
  });
  updateStrength('');
  banner.hidden = true;
  console.log('Form cleared.');
});`,
  }),

  // 2. Multi-Step Survey Form
  makeDomProgram({
    id: 'web-multi-step-survey',
    order: 2,
    title: 'Multi-Step Survey Form',
    shortDescription:
      'Guide users across sequential survey steps with per-step validation, retained answers, and a final review summary.',
    conceptNote:
      'Models multi-stage client state in JavaScript, guards step advancement with validation, synchronizes a progress bar, and preserves answers when moving backward or forward.',
    assignmentQuestion:
      'Create a 3-step student learning survey with Back/Next navigation, step-level validation, a live progress indicator, preserved answers across step transitions, and a final summary confirmation screen.',
    focusTags: ['Multi-Step State', 'Step Validation', 'Review Summary'],
    starterHtml: `<main class="wizard">
  <header>
    <p class="eyebrow">Assignment 02 · JavaScript DOM</p>
    <h1>Lab Experience Survey</h1>
    <div class="progress-row">
      <span id="stepText">Step 1 of 3</span>
      <span id="stepPct">33%</span>
    </div>
    <div class="track"><div id="progressFill" class="fill"></div></div>
  </header>

  <form id="surveyForm" novalidate>
    <!-- Step 1 -->
    <section class="step" data-step="0">
      <h2>1. Student Details</h2>
      <label for="sName">Your Name</label>
      <input id="sName" type="text" placeholder="Enter your name" />

      <label for="sTrack">Primary Focus Track</label>
      <select id="sTrack">
        <option value="">Choose a track...</option>
        <option value="Frontend & DOM">Frontend &amp; DOM</option>
        <option value="Algorithms & DSA">Algorithms &amp; DSA</option>
        <option value="Database Systems">Database Systems</option>
      </select>
    </section>

    <!-- Step 2 -->
    <section class="step" data-step="1" hidden>
      <h2>2. Practice Habits</h2>
      <label for="sHours">Weekly Coding Practice Hours (1–40)</label>
      <input id="sHours" type="number" min="1" max="40" value="8" />

      <label for="sTool">Preferred Browser Debugging Tool</label>
      <select id="sTool">
        <option value="Console & Breakpoints">Console &amp; Breakpoints</option>
        <option value="DOM Elements Inspector">DOM Elements Inspector</option>
        <option value="Responsive Device Mode">Responsive Device Mode</option>
      </select>
    </section>

    <!-- Step 3 -->
    <section class="step" data-step="2" hidden>
      <h2>3. Review &amp; Submit</h2>
      <p class="hint">Confirm your retained answers below before submitting.</p>
      <dl id="reviewList" class="review"></dl>

      <label for="sNote">Optional Feedback Note</label>
      <textarea id="sNote" rows="2" placeholder="What should we practice next?"></textarea>
    </section>

    <p id="stepError" class="error" role="alert"></p>

    <div class="nav-row">
      <button type="button" id="prevBtn" class="btn-ghost" disabled>Back</button>
      <button type="button" id="nextBtn" class="btn-primary">Next Step</button>
      <button type="submit" id="submitBtn" class="btn-primary" hidden>Submit Survey</button>
    </div>
  </form>

  <section id="doneCard" class="done" hidden aria-live="polite">
    <h2>Survey Recorded</h2>
    <p id="doneSummary"></p>
    <button type="button" id="restartBtn" class="btn-ghost">Start Another Response</button>
  </section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
  display: grid;
  place-items: start center;
}
.wizard {
  width: 100%;
  max-width: 520px;
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 24px;
}
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 8px 0 12px; font-size: 24px; }
h2 { margin: 18px 0 12px; font-size: 17px; color: #f5f0e5; }
.progress-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #a39e95;
  font-family: ui-monospace, monospace;
}
.track {
  height: 6px;
  background: rgba(245, 240, 229, 0.1);
  border-radius: 99px;
  margin-top: 6px;
  overflow: hidden;
}
.fill {
  height: 100%;
  width: 33%;
  background: #ff5138;
  transition: width 0.25s ease;
}
label { display: block; margin: 14px 0 6px; font-size: 13px; font-weight: 500; }
input, select, textarea {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #f5f0e5;
  font-size: 14px;
  outline: none;
}
input:focus, select:focus, textarea:focus { border-color: #ff5138; }
.hint { margin: 0 0 10px; font-size: 12px; color: #a39e95; }
.review {
  margin: 0 0 12px;
  background: #0d1013;
  border: 1px solid rgba(245, 240, 229, 0.12);
  border-radius: 12px;
  padding: 12px 14px;
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 8px 12px;
  font-size: 13px;
}
.review dt { color: #a39e95; }
.review dd { margin: 0; font-weight: 600; color: #f5f0e5; }
.error { margin: 12px 0 0; font-size: 12px; color: #fca5a5; min-height: 16px; }
.nav-row { display: flex; justify-content: space-between; gap: 10px; margin-top: 16px; }
button {
  cursor: pointer;
  border-radius: 999px;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid transparent;
}
button:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-primary { background: #ff5138; color: #080a0c; }
.btn-ghost {
  background: transparent;
  color: #f5f0e5;
  border-color: rgba(245, 240, 229, 0.22);
}
.done {
  margin-top: 16px;
  padding: 18px;
  border-radius: 12px;
  background: rgba(74, 222, 128, 0.1);
  border: 1px solid rgba(74, 222, 128, 0.35);
}
.done h2 { margin-top: 0; color: #86efac; }
.done p { font-size: 13px; line-height: 1.5; color: #dcfce7; }`,
    starterJs: `const steps = Array.from(document.querySelectorAll('.step'));
const form = document.getElementById('surveyForm');
const stepText = document.getElementById('stepText');
const stepPct = document.getElementById('stepPct');
const progressFill = document.getElementById('progressFill');
const stepError = document.getElementById('stepError');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const reviewList = document.getElementById('reviewList');
const doneCard = document.getElementById('doneCard');
const doneSummary = document.getElementById('doneSummary');
const restartBtn = document.getElementById('restartBtn');

let currentStep = 0;

function readAnswers() {
  return {
    name: document.getElementById('sName').value.trim(),
    track: document.getElementById('sTrack').value,
    hours: Number(document.getElementById('sHours').value),
    tool: document.getElementById('sTool').value,
    note: document.getElementById('sNote').value.trim() || 'None',
  };
}

function populateReview() {
  const ans = readAnswers();
  const rows = [
    ['Student Name', ans.name],
    ['Focus Track', ans.track],
    ['Weekly Practice', ans.hours + ' hrs/week'],
    ['Debugging Tool', ans.tool],
  ];
  reviewList.textContent = '';
  rows.forEach(([label, value]) => {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    reviewList.append(dt, dd);
  });
}

function renderStep() {
  steps.forEach((sec, idx) => {
    sec.hidden = idx !== currentStep;
  });
  const pct = Math.round(((currentStep + 1) / steps.length) * 100);
  stepText.textContent = 'Step ' + (currentStep + 1) + ' of ' + steps.length;
  stepPct.textContent = pct + '%';
  progressFill.style.width = pct + '%';
  prevBtn.disabled = currentStep === 0;
  nextBtn.hidden = currentStep === steps.length - 1;
  submitBtn.hidden = currentStep !== steps.length - 1;
  stepError.textContent = '';
  if (currentStep === steps.length - 1) populateReview();
}

function validateCurrentStep() {
  const ans = readAnswers();
  if (currentStep === 0) {
    if (ans.name.length < 2) {
      stepError.textContent = 'Please enter your name (at least 2 characters).';
      return false;
    }
    if (!ans.track) {
      stepError.textContent = 'Please select your primary focus track.';
      return false;
    }
  }
  if (currentStep === 1) {
    if (!Number.isFinite(ans.hours) || ans.hours < 1 || ans.hours > 40) {
      stepError.textContent = 'Weekly practice hours must be between 1 and 40.';
      return false;
    }
  }
  return true;
}

nextBtn.addEventListener('click', () => {
  if (!validateCurrentStep()) return;
  currentStep = Math.min(steps.length - 1, currentStep + 1);
  console.log('Moved to step', currentStep + 1);
  renderStep();
});

prevBtn.addEventListener('click', () => {
  currentStep = Math.max(0, currentStep - 1);
  console.log('Returned to step', currentStep + 1);
  renderStep();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ans = readAnswers();
  form.hidden = true;
  doneCard.hidden = false;
  doneSummary.textContent =
    'Thank you, ' + ans.name + '. Recorded ' + ans.track + ' (' + ans.hours + ' hrs/week, ' + ans.tool + ').';
  console.log('Survey submitted:', ans);
});

restartBtn.addEventListener('click', () => {
  form.reset();
  form.hidden = false;
  doneCard.hidden = true;
  currentStep = 0;
  renderStep();
  console.log('Survey restarted.');
});

renderStep();`,
  }),

  // 3. Web-Based Calculator with History
  makeDomProgram({
    id: 'web-calculator-history',
    order: 3,
    title: 'Web-Based Calculator with History',
    shortDescription:
      'Interactive arithmetic calculator with keyboard input, division-by-zero handling, and clickable calculation history.',
    conceptNote:
      'Implements deterministic arithmetic parsing without eval(), handles division-by-zero cleanly, and maintains a clickable history log.',
    assignmentQuestion:
      'Create a web-based calculator supporting +, −, ×, ÷, decimals, backspace, clear, division-by-zero error handling, and a calculation history panel with recall and Clear History controls.',
    focusTags: ['Arithmetic Engine', 'Division-by-Zero Guard', 'History Log'],
    starterHtml: `<main class="layout">
  <section class="calc" aria-label="Calculator">
    <p class="eyebrow">Assignment 03 · JavaScript DOM</p>
    <div class="screen">
      <div id="exprDisplay" class="expr">0</div>
      <div id="mainDisplay" class="main" aria-live="polite">0</div>
    </div>
    <div class="keys" id="keypad">
      <button type="button" data-action="clear" class="fn">AC</button>
      <button type="button" data-action="back" class="fn">DEL</button>
      <button type="button" data-op="/" class="op">÷</button>
      <button type="button" data-op="*" class="op">×</button>

      <button type="button" data-digit="7">7</button>
      <button type="button" data-digit="8">8</button>
      <button type="button" data-digit="9">9</button>
      <button type="button" data-op="-" class="op">−</button>

      <button type="button" data-digit="4">4</button>
      <button type="button" data-digit="5">5</button>
      <button type="button" data-digit="6">6</button>
      <button type="button" data-op="+" class="op">+</button>

      <button type="button" data-digit="1">1</button>
      <button type="button" data-digit="2">2</button>
      <button type="button" data-digit="3">3</button>
      <button type="button" data-action="equals" class="eq">=</button>

      <button type="button" data-digit="0" class="span-2">0</button>
      <button type="button" data-digit=".">.</button>
    </div>
  </section>

  <aside class="history" aria-label="Calculation History">
    <div class="history-head">
      <h2>History</h2>
      <button type="button" id="clearHistoryBtn" class="clear-btn">Clear History</button>
    </div>
    <ul id="historyList" class="history-list">
      <li class="empty">No calculations yet.</li>
    </ul>
  </aside>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
  display: grid;
  place-items: start center;
}
.layout {
  width: 100%;
  max-width: 680px;
  display: grid;
  gap: 16px;
  grid-template-columns: minmax(260px, 320px) 1fr;
}
@media (max-width: 600px) { .layout { grid-template-columns: 1fr; } }
.calc, .history {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 18px;
}
.eyebrow {
  margin: 0 0 10px;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
.screen {
  background: #0d1013;
  border: 1px solid rgba(245, 240, 229, 0.12);
  border-radius: 12px;
  padding: 14px;
  text-align: right;
  margin-bottom: 14px;
  font-family: ui-monospace, monospace;
}
.expr { font-size: 12px; color: #a39e95; min-height: 18px; }
.main { font-size: 28px; font-weight: 700; margin-top: 4px; word-break: break-all; }
.main.err { color: #fca5a5; font-size: 17px; }
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.keys button {
  cursor: pointer;
  min-height: 46px;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.12);
  background: #1c2229;
  color: #f5f0e5;
  font-size: 16px;
  font-weight: 600;
  font-family: ui-monospace, monospace;
}
.keys button:hover { border-color: rgba(255, 81, 56, 0.6); }
.keys .fn { background: #14181c; color: #cfc8ba; }
.keys .op { background: rgba(255, 81, 56, 0.16); color: #ff8e7e; }
.keys .eq { background: #ff5138; color: #080a0c; grid-row: span 2; }
.keys .span-2 { grid-column: span 2; }
.history-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(245, 240, 229, 0.1);
  padding-bottom: 10px;
}
.history h2 { margin: 0; font-size: 16px; }
.clear-btn {
  cursor: pointer;
  border: 1px solid rgba(245, 240, 229, 0.2);
  background: transparent;
  color: #cfc8ba;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 11px;
}
.clear-btn:hover { border-color: #ff5138; color: #f5f0e5; }
.history-list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 290px;
  overflow-y: auto;
}
.history-item {
  width: 100%;
  cursor: pointer;
  text-align: left;
  background: #0d1013;
  border: 1px solid rgba(245, 240, 229, 0.1);
  border-radius: 10px;
  padding: 9px 11px;
  color: #f5f0e5;
  font-family: ui-monospace, monospace;
  font-size: 12px;
}
.history-item:hover { border-color: #ff5138; }
.empty { font-size: 12px; color: #a39e95; }`,
    starterJs: `const exprDisplay = document.getElementById('exprDisplay');
const mainDisplay = document.getElementById('mainDisplay');
const keypad = document.getElementById('keypad');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

let current = '0';
let previous = null;
let operator = null;
let resetNext = false;
let history = [];

const OP_SYMBOL = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function formatNum(num) {
  return Number.isInteger(num) ? String(num) : String(Number(num.toFixed(8)));
}

function updateDisplay(errorText) {
  if (errorText) {
    mainDisplay.textContent = errorText;
    mainDisplay.classList.add('err');
    return;
  }
  mainDisplay.classList.remove('err');
  mainDisplay.textContent = current;
  exprDisplay.textContent =
    previous !== null && operator ? previous + ' ' + OP_SYMBOL[operator] : 'Ready';
}

function renderHistory() {
  historyList.textContent = '';
  if (history.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No calculations yet.';
    historyList.appendChild(li);
    return;
  }
  history.forEach((entry) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item';
    btn.textContent = entry.expr + ' = ' + entry.result;
    btn.addEventListener('click', () => {
      current = entry.result;
      previous = null;
      operator = null;
      resetNext = true;
      updateDisplay();
    });
    li.appendChild(btn);
    historyList.appendChild(li);
  });
}

function inputDigit(d) {
  if (resetNext) {
    current = d === '.' ? '0.' : d;
    resetNext = false;
  } else if (d === '.') {
    if (!current.includes('.')) current += '.';
  } else {
    current = current === '0' ? d : current + d;
  }
  updateDisplay();
}

function compute(a, op, b) {
  if (op === '+') return { ok: true, value: a + b };
  if (op === '-') return { ok: true, value: a - b };
  if (op === '*') return { ok: true, value: a * b };
  if (op === '/') {
    if (b === 0) return { ok: false, error: 'Error: Division by zero' };
    return { ok: true, value: a / b };
  }
  return { ok: false, error: 'Unknown operator' };
}

function chooseOperator(nextOp) {
  if (operator && !resetNext) evaluate();
  previous = current;
  operator = nextOp;
  resetNext = true;
  updateDisplay();
}

function evaluate() {
  if (previous === null || !operator) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  const res = compute(a, operator, b);
  const expr = previous + ' ' + OP_SYMBOL[operator] + ' ' + current;

  if (!res.ok) {
    previous = null;
    operator = null;
    current = '0';
    resetNext = true;
    exprDisplay.textContent = expr;
    updateDisplay(res.error);
    console.error('Calculator error:', res.error);
    return;
  }

  const formatted = formatNum(res.value);
  history.unshift({ expr, result: formatted });
  history = history.slice(0, 12);
  renderHistory();
  exprDisplay.textContent = expr + ' =';
  current = formatted;
  previous = null;
  operator = null;
  resetNext = true;
  updateDisplay();
  console.log('Calculated:', expr, '=', formatted);
}

keypad.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.digit) inputDigit(btn.dataset.digit);
  else if (btn.dataset.op) chooseOperator(btn.dataset.op);
  else if (btn.dataset.action === 'equals') evaluate();
  else if (btn.dataset.action === 'clear') {
    current = '0';
    previous = null;
    operator = null;
    resetNext = false;
    updateDisplay();
  } else if (btn.dataset.action === 'back') {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    updateDisplay();
  }
});

clearHistoryBtn.addEventListener('click', () => {
  history = [];
  renderHistory();
  console.log('Calculation history cleared.');
});

window.addEventListener('keydown', (e) => {
  if (/^[0-9.]$/.test(e.key)) inputDigit(e.key);
  else if (['+', '-', '*', '/'].includes(e.key)) chooseOperator(e.key);
  else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); evaluate(); }
  else if (e.key === 'Escape') {
    current = '0'; previous = null; operator = null; resetNext = false; updateDisplay();
  }
});

updateDisplay();`,
  }),

  // 4. Dynamic Product Display Page
  makeDomProgram({
    id: 'web-dynamic-product-display',
    order: 4,
    title: 'Dynamic Product Display Page',
    shortDescription:
      'Select products from a JavaScript catalog to inspect dynamic details, pick quantities, and update a live cart counter.',
    conceptNote:
      'Generates product cards programmatically from an array of objects, updates a spotlight detail panel on selection, and manages cart state without page reloads.',
    assignmentQuestion:
      'Build a dynamic product showcase powered by a JavaScript catalog array. Clicking any product updates the detail preview (image, price, specs, stock) and lets the user add items to a cart with a live item counter and subtotal.',
    focusTags: ['Dynamic DOM Rendering', 'Product Selection', 'Live Cart State'],
    starterHtml: `<main class="shop">
  <header class="topbar">
    <div>
      <p class="eyebrow">Assignment 04 · JavaScript DOM</p>
      <h1>Studio Hardware Showcase</h1>
    </div>
    <div class="cart-pill" aria-live="polite">
      Cart: <strong id="cartCount">0</strong> items · ₹<strong id="cartTotal">0</strong>
      <button type="button" id="clearCartBtn" class="mini-btn">Clear</button>
    </div>
  </header>

  <section class="split">
    <div id="productList" class="list" role="listbox" aria-label="Available products"></div>

    <article class="detail" id="detailPanel" aria-live="polite">
      <img id="detailImg" alt="" />
      <p class="cat" id="detailCategory"></p>
      <h2 id="detailName"></h2>
      <p class="desc" id="detailDesc"></p>
      <p class="price" id="detailPrice"></p>
      <div class="buy-row">
        <label for="qtyInput">Qty</label>
        <input id="qtyInput" type="number" min="1" max="10" value="1" />
        <button type="button" id="addCartBtn" class="btn-primary">Add to Cart</button>
      </div>
      <p id="cartFeedback" class="feedback"></p>
    </article>
  </section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
}
.shop { max-width: 820px; margin: 0 auto; }
.topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid rgba(245, 240, 229, 0.12);
  padding-bottom: 14px;
}
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 4px 0 0; font-size: 22px; }
.cart-pill {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.16);
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.mini-btn {
  cursor: pointer;
  background: transparent;
  color: #a39e95;
  border: 1px solid rgba(245, 240, 229, 0.2);
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 11px;
}
.mini-btn:hover { color: #f5f0e5; border-color: #ff5138; }
.split {
  margin-top: 18px;
  display: grid;
  gap: 16px;
  grid-template-columns: 240px 1fr;
}
@media (max-width: 640px) { .split { grid-template-columns: 1fr; } }
.list { display: flex; flex-direction: column; gap: 10px; }
.prod-btn {
  cursor: pointer;
  text-align: left;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(245, 240, 229, 0.12);
  background: #14181c;
  color: #f5f0e5;
}
.prod-btn.active { border-color: #ff5138; background: rgba(255, 81, 56, 0.12); }
.prod-btn strong { display: block; font-size: 14px; }
.prod-btn span { font-size: 12px; color: #a39e95; font-family: ui-monospace, monospace; }
.detail {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 18px;
}
.detail img {
  width: 100%;
  height: 190px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.1);
}
.cat { margin: 12px 0 4px; font-size: 11px; color: #ff5138; text-transform: uppercase; font-family: ui-monospace, monospace; }
h2 { margin: 0 0 8px; font-size: 20px; }
.desc { margin: 0 0 12px; font-size: 13px; color: #cfc8ba; line-height: 1.5; }
.price { margin: 0 0 14px; font-size: 20px; font-weight: 700; font-family: ui-monospace, monospace; }
.buy-row { display: flex; align-items: center; gap: 10px; }
.buy-row input {
  width: 68px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #f5f0e5;
}
.btn-primary {
  cursor: pointer;
  border: none;
  border-radius: 999px;
  background: #ff5138;
  color: #080a0c;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 600;
}
.feedback { margin: 10px 0 0; font-size: 12px; color: #86efac; min-height: 18px; }`,
    starterJs: `const PRODUCTS = [
  {
    id: 'headphones',
    name: 'Koto ANC Headphones',
    category: 'Audio',
    price: 8499,
    img: ${JSON.stringify(DEMO_IMAGES.headphones)},
    desc: 'Closed-back studio headphones with adaptive noise cancellation and 38-hour battery life.',
  },
  {
    id: 'keyboard',
    name: 'Sumi 75% Mechanical Keyboard',
    category: 'Peripherals',
    price: 6299,
    img: ${JSON.stringify(DEMO_IMAGES.keyboard)},
    desc: 'Machined aluminium frame, hot-swappable tactile switches, and matte PBT keycaps.',
  },
  {
    id: 'watch',
    name: 'Enso Minimalist Field Watch',
    category: 'Accessories',
    price: 5499,
    img: ${JSON.stringify(DEMO_IMAGES.watch)},
    desc: 'Sapphire crystal dial with luminous hands and brushed stainless bezel.',
  },
  {
    id: 'lamp',
    name: 'Architect LED Desk Lamp',
    category: 'Lighting',
    price: 3899,
    img: ${JSON.stringify(DEMO_IMAGES.deskLamp)},
    desc: 'Warm 3000K high-CRI task lighting designed for late-night study sessions.',
  },
];

const productList = document.getElementById('productList');
const detailImg = document.getElementById('detailImg');
const detailCategory = document.getElementById('detailCategory');
const detailName = document.getElementById('detailName');
const detailDesc = document.getElementById('detailDesc');
const detailPrice = document.getElementById('detailPrice');
const qtyInput = document.getElementById('qtyInput');
const addCartBtn = document.getElementById('addCartBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartFeedback = document.getElementById('cartFeedback');

let activeId = PRODUCTS[0].id;
let cartItems = 0;
let cartTotal = 0;

function renderCatalog() {
  productList.textContent = '';
  PRODUCTS.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'prod-btn' + (p.id === activeId ? ' active' : '');
    btn.setAttribute('aria-selected', String(p.id === activeId));
    const title = document.createElement('strong');
    title.textContent = p.name;
    const meta = document.createElement('span');
    meta.textContent = p.category + ' · ₹' + p.price.toLocaleString('en-IN');
    btn.append(title, meta);
    btn.addEventListener('click', () => selectProduct(p.id));
    productList.appendChild(btn);
  });
}

function selectProduct(id) {
  activeId = id;
  const prod = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  detailImg.src = prod.img;
  detailImg.alt = prod.name;
  detailCategory.textContent = prod.category;
  detailName.textContent = prod.name;
  detailDesc.textContent = prod.desc;
  detailPrice.textContent = '₹' + prod.price.toLocaleString('en-IN');
  cartFeedback.textContent = '';
  renderCatalog();
  console.log('Selected product:', prod.name);
}

addCartBtn.addEventListener('click', () => {
  const prod = PRODUCTS.find((p) => p.id === activeId);
  const qty = Math.max(1, Math.min(10, parseInt(qtyInput.value, 10) || 1));
  qtyInput.value = String(qty);
  cartItems += qty;
  cartTotal += prod.price * qty;
  cartCountEl.textContent = String(cartItems);
  cartTotalEl.textContent = cartTotal.toLocaleString('en-IN');
  cartFeedback.textContent = 'Added ' + qty + ' × ' + prod.name + ' to cart.';
  console.log('Cart updated:', { items: cartItems, total: cartTotal });
});

clearCartBtn.addEventListener('click', () => {
  cartItems = 0;
  cartTotal = 0;
  cartCountEl.textContent = '0';
  cartTotalEl.textContent = '0';
  cartFeedback.textContent = 'Cart cleared.';
  console.log('Cart cleared.');
});

selectProduct(PRODUCTS[0].id);`,
  }),

  // 5. Filter and Sort Dynamic List
  makeDomProgram({
    id: 'web-filter-sort-list',
    order: 5,
    title: 'Filter and Sort Dynamic List',
    shortDescription:
      'Filter items by category and keyword while sorting alphabetically or by price in real time.',
    conceptNote:
      'Combines Array.prototype.filter() and non-mutating Array.prototype.sort() pipelines driven by live DOM controls.',
    assignmentQuestion:
      'Implement a dynamic product/course catalog with category filter buttons, a text search input, and a sort selector supporting Alphabetical (A–Z, Z–A) and Price (Low–High, High–Low) ordering.',
    focusTags: ['Array.filter()', 'Array.sort()', 'Live Rendering'],
    starterHtml: `<main class="wrap">
  <header>
    <p class="eyebrow">Assignment 05 · JavaScript DOM</p>
    <h1>Catalog Filter &amp; Sort</h1>
  </header>

  <section class="controls">
    <div id="catBar" class="cats" role="group" aria-label="Filter by category"></div>
    <div class="bar-right">
      <input id="searchBox" type="search" placeholder="Search items..." aria-label="Search items" />
      <select id="sortSelect" aria-label="Sort items">
        <option value="name-asc">Alphabetical (A–Z)</option>
        <option value="name-desc">Alphabetical (Z–A)</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  </section>

  <p id="statusLine" class="status"></p>
  <ul id="itemGrid" class="grid"></ul>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
}
.wrap { max-width: 780px; margin: 0 auto; }
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 6px 0 16px; font-size: 23px; }
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.12);
  border-radius: 14px;
  padding: 12px;
}
.cats { display: flex; flex-wrap: wrap; gap: 6px; }
.cat-btn {
  cursor: pointer;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  border: 1px solid rgba(245, 240, 229, 0.16);
  background: #0d1013;
  color: #cfc8ba;
}
.cat-btn.active { background: #ff5138; color: #080a0c; border-color: #ff5138; font-weight: 600; }
.bar-right { display: flex; flex-wrap: wrap; gap: 8px; }
input, select {
  padding: 8px 11px;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.16);
  background: #0d1013;
  color: #f5f0e5;
  font-size: 13px;
}
.status { margin: 14px 0 10px; font-size: 12px; color: #a39e95; font-family: ui-monospace, monospace; }
.grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
.card {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.12);
  border-radius: 12px;
  padding: 14px;
}
.card .tag { font-size: 11px; color: #ff5138; font-family: ui-monospace, monospace; }
.card h2 { margin: 6px 0; font-size: 15px; }
.card .price { margin: 0; font-size: 14px; font-weight: 700; font-family: ui-monospace, monospace; color: #cfc8ba; }
.empty { grid-column: 1 / -1; text-align: center; padding: 28px; color: #a39e95; }`,
    starterJs: `const ITEMS = [
  { name: 'Aluminium Mechanical Keyboard', category: 'Hardware', price: 6299 },
  { name: 'Clean Code Study Guide', category: 'Books', price: 899 },
  { name: 'ANC Studio Headphones', category: 'Audio', price: 8499 },
  { name: 'Architect Desk Lamp', category: 'Hardware', price: 3899 },
  { name: 'USB-C Condenser Microphone', category: 'Audio', price: 4599 },
  { name: 'Data Structures Handbook', category: 'Books', price: 749 },
  { name: 'Ergonomic Vertical Mouse', category: 'Hardware', price: 2499 },
  { name: 'Web Standards Pocket Reference', category: 'Books', price: 599 },
];

const CATEGORIES = ['All', 'Hardware', 'Audio', 'Books'];
const catBar = document.getElementById('catBar');
const searchBox = document.getElementById('searchBox');
const sortSelect = document.getElementById('sortSelect');
const itemGrid = document.getElementById('itemGrid');
const statusLine = document.getElementById('statusLine');

let activeCategory = 'All';

function renderCategoryButtons() {
  catBar.textContent = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-btn' + (cat === activeCategory ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeCategory = cat;
      renderCategoryButtons();
      renderList();
      console.log('Category filter:', cat);
    });
    catBar.appendChild(btn);
  });
}

function renderList() {
  const q = searchBox.value.trim().toLowerCase();
  const sortMode = sortSelect.value;

  const filtered = ITEMS.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesText = !q || item.name.toLowerCase().includes(q);
    return matchesCat && matchesText;
  });

  const sorted = filtered.slice().sort((a, b) => {
    if (sortMode === 'name-asc') return a.name.localeCompare(b.name);
    if (sortMode === 'name-desc') return b.name.localeCompare(a.name);
    if (sortMode === 'price-asc') return a.price - b.price;
    return b.price - a.price;
  });

  statusLine.textContent = 'Showing ' + sorted.length + ' of ' + ITEMS.length + ' items (' + activeCategory + ', ' + sortMode + ')';
  itemGrid.textContent = '';

  if (sorted.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No items match the current filter.';
    itemGrid.appendChild(li);
    return;
  }

  sorted.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'card';
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.textContent = item.category;
    const title = document.createElement('h2');
    title.textContent = item.name;
    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = '₹' + item.price.toLocaleString('en-IN');
    li.append(tag, title, price);
    itemGrid.appendChild(li);
  });
}

searchBox.addEventListener('input', renderList);
sortSelect.addEventListener('change', () => {
  console.log('Sort changed:', sortSelect.value);
  renderList();
});

renderCategoryButtons();
renderList();`,
  }),

  // 6. Image Upload with CSS Filters
  makeDomProgram({
    id: 'web-image-upload-filters',
    order: 6,
    title: 'Image Upload with CSS Filters',
    shortDescription:
      'Upload a local image via FileReader (or use bundled offline samples) and apply live Grayscale, Sepia, Contrast, and Reset CSS filters.',
    conceptNote:
      'Uses the browser FileReader API for local client-side image preview without uploading to any server, paired with live CSS filter composition.',
    assignmentQuestion:
      'Build a local image uploader with live preview and interactive CSS filter controls for Grayscale, Sepia, Brightness/Contrast, quick preset buttons, and a Reset Filters action.',
    focusTags: ['FileReader API', 'CSS filter', 'Live Sliders'],
    starterHtml: `<main class="studio">
  <header>
    <p class="eyebrow">Assignment 06 · JavaScript DOM</p>
    <h1>Local Image Filter Studio</h1>
  </header>

  <section class="workspace">
    <div class="canvas-box">
      <img id="previewImg" alt="Filtered preview" />
      <p id="cssReadout" class="readout">filter: none;</p>
    </div>

    <div class="panel">
      <div class="upload-group">
        <label for="fileInput" class="upload-label">Upload Local Image</label>
        <input id="fileInput" type="file" accept="image/*" />
        <p id="fileMeta" class="meta">Using offline sample: Sunset Torii</p>
      </div>

      <div class="presets">
        <button type="button" id="presetGray">Grayscale</button>
        <button type="button" id="presetSepia">Sepia</button>
        <button type="button" id="presetVivid">High Contrast</button>
        <button type="button" id="resetFilters" class="reset">Reset</button>
      </div>

      <div class="slider-row">
        <label for="grayRange">Grayscale: <span id="grayVal">0%</span></label>
        <input id="grayRange" type="range" min="0" max="100" value="0" />
      </div>
      <div class="slider-row">
        <label for="sepiaRange">Sepia: <span id="sepiaVal">0%</span></label>
        <input id="sepiaRange" type="range" min="0" max="100" value="0" />
      </div>
      <div class="slider-row">
        <label for="brightRange">Brightness: <span id="brightVal">100%</span></label>
        <input id="brightRange" type="range" min="50" max="160" value="100" />
      </div>
      <div class="slider-row">
        <label for="contrastRange">Contrast: <span id="contrastVal">100%</span></label>
        <input id="contrastRange" type="range" min="50" max="180" value="100" />
      </div>
    </div>
  </section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
}
.studio { max-width: 820px; margin: 0 auto; }
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 6px 0 16px; font-size: 22px; }
.workspace {
  display: grid;
  gap: 16px;
  grid-template-columns: 1.2fr 1fr;
}
@media (max-width: 680px) { .workspace { grid-template-columns: 1fr; } }
.canvas-box, .panel {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 16px;
}
.canvas-box img {
  width: 100%;
  height: 270px;
  object-fit: cover;
  border-radius: 10px;
  display: block;
  transition: filter 0.15s ease;
}
.readout {
  margin: 12px 0 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: #0d1013;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: #cfc8ba;
  word-break: break-word;
}
.upload-label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; }
input[type="file"] { width: 100%; font-size: 12px; color: #cfc8ba; }
.meta { margin: 6px 0 14px; font-size: 11px; color: #a39e95; }
.presets { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.presets button {
  cursor: pointer;
  border-radius: 999px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #f5f0e5;
  padding: 6px 12px;
  font-size: 12px;
}
.presets button:hover { border-color: #ff5138; }
.presets .reset { background: #ff5138; color: #080a0c; border-color: #ff5138; font-weight: 600; }
.slider-row { margin-bottom: 10px; }
.slider-row label { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px; color: #cfc8ba; }
input[type="range"] { width: 100%; accent-color: #ff5138; }`,
    starterJs: `const DEFAULT_SAMPLE = ${JSON.stringify(DEMO_IMAGES.sunsetTorii)};

const previewImg = document.getElementById('previewImg');
const fileInput = document.getElementById('fileInput');
const fileMeta = document.getElementById('fileMeta');
const cssReadout = document.getElementById('cssReadout');

const grayRange = document.getElementById('grayRange');
const sepiaRange = document.getElementById('sepiaRange');
const brightRange = document.getElementById('brightRange');
const contrastRange = document.getElementById('contrastRange');

previewImg.src = DEFAULT_SAMPLE;

function applyFilters() {
  const g = grayRange.value;
  const s = sepiaRange.value;
  const b = brightRange.value;
  const c = contrastRange.value;

  document.getElementById('grayVal').textContent = g + '%';
  document.getElementById('sepiaVal').textContent = s + '%';
  document.getElementById('brightVal').textContent = b + '%';
  document.getElementById('contrastVal').textContent = c + '%';

  const value = 'grayscale(' + g + '%) sepia(' + s + '%) brightness(' + b + '%) contrast(' + c + '%)';
  const isDefault = g === '0' && s === '0' && b === '100' && c === '100';
  previewImg.style.filter = isDefault ? 'none' : value;
  cssReadout.textContent = 'filter: ' + (isDefault ? 'none' : value) + ';';
}

[grayRange, sepiaRange, brightRange, contrastRange].forEach((el) => {
  el.addEventListener('input', applyFilters);
});

document.getElementById('presetGray').addEventListener('click', () => {
  grayRange.value = '100';
  sepiaRange.value = '0';
  brightRange.value = '100';
  contrastRange.value = '110';
  applyFilters();
  console.log('Applied preset: Grayscale');
});

document.getElementById('presetSepia').addEventListener('click', () => {
  grayRange.value = '0';
  sepiaRange.value = '90';
  brightRange.value = '105';
  contrastRange.value = '105';
  applyFilters();
  console.log('Applied preset: Sepia');
});

document.getElementById('presetVivid').addEventListener('click', () => {
  grayRange.value = '0';
  sepiaRange.value = '0';
  brightRange.value = '112';
  contrastRange.value = '145';
  applyFilters();
  console.log('Applied preset: High Contrast');
});

document.getElementById('resetFilters').addEventListener('click', () => {
  grayRange.value = '0';
  sepiaRange.value = '0';
  brightRange.value = '100';
  contrastRange.value = '100';
  applyFilters();
  console.log('Filters reset to default.');
});

fileInput.addEventListener('change', () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    fileMeta.textContent = 'Please select a valid image file.';
    console.warn('Rejected non-image file:', file.name);
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      previewImg.src = reader.result;
      fileMeta.textContent = 'Loaded local image: ' + file.name + ' (' + Math.round(file.size / 1024) + ' KB)';
      console.log('Preview updated with local image:', file.name);
    }
  };
  reader.readAsDataURL(file);
});

applyFilters();`,
  }),
];
