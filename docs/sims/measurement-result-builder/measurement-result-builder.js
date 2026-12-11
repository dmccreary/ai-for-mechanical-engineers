// Measurement Result Builder - p5.js MicroSim
// CANVAS_HEIGHT: 565
// Learning objective: calculate the mean, sample standard deviation, standard error of the mean, and
// combined uncertainty for 3 sets of readings, and write each result as value ± uncertainty with its unit.

let canvasWidth = 400;
let drawHeight = 515;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 13;

// The three sets of readings from the chapter's worked examples (illustrative).
// half = resolution half-step; inst = instrument accuracy (0 when none is given).
const SETS = [
  { name: 'Digital caliper, width of a block', unit: 'mm', unitWord: 'mm',
    readings: [41.27, 41.31, 41.25, 41.29, 41.28], half: 0.005, inst: 0.02, dp: 2,
    instText: '0.02 mm (typical)' },
  { name: 'Pico ADC on a potentiometer, held still', unit: 'counts', unitWord: 'counts',
    readings: [32752, 32768, 32784, 32768, 32752, 32800, 32768, 32784], half: 8, inst: 0, dp: 0,
    instText: 'none given (use 0)' },
  { name: 'Kitchen scale, certified 500 g reference mass', unit: 'g', unitWord: 'g',
    readings: [503, 503, 503, 503, 503], half: 0.5, inst: 0, dp: 0,
    instText: 'none given (use 0)', reference: { value: 500.0, u: 0.1 } }
];

const STEP_NAMES = ['Mean', 'Sample SD s', 'SEM', 'Combined u_c', 'Result'];
const STEP_FORMULAS = ['sum / n', '√[Σ(x − mean)² / (n − 1)]', 's / √n', '√(SEM² + res² + inst²)',
  'value ± u_c, rounded'];
const NUMBER_WORDS = { 5: 'five', 8: 'eight' };

// The 16 answers in fixed order: 5 per set, plus the consistency choice for set 3
const QUESTIONS = [];
SETS.forEach((s, si) => {
  for (let k = 0; k < 5; k++) QUESTIONS.push({ set: si, step: k });
  if (s.reference) QUESTIONS.push({ set: si, step: 5 });
});

let models = [];       // computed model values per set
let qi = 0;            // current question
let attempts = [];     // checks used per question
let firstRight = [];   // right on the first check (the score)
let resolved = [];     // answered right or revealed
let lastRight = [];    // the most recent check was right
let firstTyped = [];   // what the learner typed first, for the summary
let hintShown = [];    // per set: the deviation columns are revealed
let message = '';
let messageKind = '';
let consistChoice = null;
let finished = false;
let resetScroll = false;

let answerInput, valueInput, uncInput, checkButton, nextButton, retryButton;
let consistentButton, notConsistentButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  answerInput = makeInput('Your answer', 110);
  valueInput = makeInput('Reported value', 86);
  uncInput = makeInput('Reported uncertainty', 62);
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next', nextQuestion);
  retryButton = makeButton('Try again', restart);
  consistentButton = makeButton('Consistent', () => chooseConsistency('Consistent'));
  notConsistentButton = makeButton('Not consistent', () => chooseConsistency('Not consistent'));

  summaryPanel = createDiv('');
  summaryPanel.parent(document.querySelector('main'));
  summaryPanel.style('box-sizing', 'border-box');
  summaryPanel.style('overflow-y', 'auto');
  summaryPanel.style('padding', '0 16px 12px 16px');
  summaryPanel.style('line-height', '1.35');
  summaryPanel.style('background', 'aliceblue');
  summaryPanel.elt.addEventListener('scroll', () => redraw());

  models = SETS.map(computeModel);
  noLoop();
  restart();
  describe('Three sets of repeated readings: a caliper, a Pico ADC, and a kitchen scale. For each set, type ' +
    'the mean, the sample standard deviation, the standard error of the mean, the combined uncertainty, and ' +
    'the reported result as value plus or minus uncertainty, pressing Check after each. For the kitchen scale, ' +
    'also decide whether the mean is consistent with the 500.0 g reference.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 10px');
  button.style('white-space', 'nowrap');
  button.mouseClicked(action);
  return button;
}

function makeInput(aria, width) {
  const input = createInput('');
  input.parent(document.querySelector('main'));
  input.attribute('aria-label', aria);
  input.attribute('inputmode', 'decimal');
  input.attribute('autocomplete', 'off');
  input.size(width);
  input.style('font-size', '15px');
  input.style('height', '22px');
  input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  return input;
}

// ---------- the statistics ----------

// Mean, sample SD (n − 1), SEM, combined uncertainty, and the rounded result for one set
function computeModel(s) {
  const n = s.readings.length;
  const sum = s.readings.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const devs = s.readings.map(x => x - mean);
  const ss = devs.reduce((a, d) => a + d * d, 0);
  const sd = Math.sqrt(ss / (n - 1));
  const sem = sd / Math.sqrt(n);
  const uc = Math.sqrt(sem * sem + s.half * s.half + s.inst * s.inst);
  const r = roundResult(mean, uc);
  return { n, sum, mean, devs, ss, sd, sem, uc, value: r.value, unc: r.unc, decimals: r.decimals };
}

// Round the uncertainty to one significant figure, or two if its first digit is 1,
// then round the value to the same decimal place. decimals < 0 means tens, hundreds, ...
function roundResult(value, u) {
  if (u <= 0) return { value, unc: 0, decimals: 0 };
  const e = Math.floor(Math.log10(u));
  const lead = Math.floor(u / Math.pow(10, e) + 1e-9);
  const nsig = lead === 1 ? 2 : 1;
  let place = e - nsig + 1;               // power of ten of the last kept digit
  let unc = Math.round(u / Math.pow(10, place)) * Math.pow(10, place);
  if (unc >= Math.pow(10, e + 1) - 1e-12 && nsig === 1) place = e + 1;   // 9.9 rounds up to 10
  const decimals = -place;
  const v = Math.round(value / Math.pow(10, place)) * Math.pow(10, place);
  return { value: cleanNum(v), unc: cleanNum(unc), decimals };
}

function cleanNum(x) {
  return Number(x.toPrecision(12));
}

// ---------- formatting ----------

function fmtFixed(x, decimals) {
  return decimals >= 0 ? x.toFixed(decimals) : String(Math.round(x));
}

// Four significant figures, the precision of the model table
function fmt4(x) {
  if (x === 0) return '0';
  return String(Number(x.toPrecision(4)));
}

function modelText(q) {
  const s = SETS[q.set];
  const m = models[q.set];
  const u = ' ' + s.unit;
  switch (q.step) {
    case 0: return fmtFixed(m.mean, s.dp === 0 ? 1 : s.dp) + u;
    case 1: return fmt4(m.sd) + u;
    case 2: return (m.sem === 0 ? '0' : m.sem.toPrecision(3 + (m.sem < 0.1 ? 0 : 1))) + u;
    case 3: return fmt4(m.uc) + u;
    case 4: return resultText(m) + u;
    default: return 'Not consistent';
  }
}

function resultText(m) {
  return fmtFixed(m.value, Math.max(m.decimals, 0)) + ' ± ' + fmtFixed(m.unc, Math.max(m.decimals, 0));
}

// The worked calculation shown after an answer is resolved
function calcText(q) {
  const s = SETS[q.set];
  const m = models[q.set];
  const u = ' ' + s.unit;
  const n = m.n;
  const sq = q.set === 0 ? m.ss.toFixed(4) : fmt4(m.ss);
  switch (q.step) {
    case 0: return 'Mean = ' + fmtFixed(m.sum, s.dp) + ' / ' + n + ' = ' + modelText(q) + '.';
    case 1: return 's = √(' + sq + ' / ' + (n - 1) + ') = ' + fmt4(m.sd) + u + (m.ss === 0 ?
      '. Every reading is the same, so the scatter is below the display step, not zero error.' :
      '. Dividing by n instead gives ' + Math.sqrt(m.ss / n).toPrecision(3) + u + ', the population value.');
    case 2: return 'SEM = ' + fmt4(m.sd) + ' / √' + n + ' = ' + modelText(q) + '.';
    case 3: {
      const added = m.sem + s.half + s.inst;
      return 'u_c = √(' + fmt4(m.sem) + '² + ' + s.half + '² + ' + s.inst + '²) = ' + fmt4(m.uc) + u + '.' +
        (added > 1.02 * m.uc ? ' Adding the three instead gives ' + fmt4(added) + u + ', which is too large.' :
          ' Only the half-step is nonzero here, so s = 0 still leaves an uncertainty.');
    }
    case 4: {
      let why;
      const lead = String(fmt4(m.uc)).replace(/[0.]/g, '')[0];
      if (m.decimals < 0) {
        why = fmt4(m.uc) + ' to one significant figure is ' + fmtFixed(m.unc, 0) + ', a digit in the tens place, ' +
          'so the value rounds to the tens place';
      } else {
        why = fmt4(m.uc) + ' starts with ' + lead + ', so keep ' + (lead === '1' ? 'two significant figures' :
          'one significant figure') + ': ' + fmtFixed(m.unc, m.decimals) + '. The value rounds to the same ' +
          'decimal place';
      }
      return why + ': ' + resultText(m) + u + '.';
    }
    default: {
      const ref = s.reference;
      const diff = Math.abs(m.mean - ref.value);
      const limit = 2 * Math.sqrt(m.uc * m.uc + ref.u * ref.u);
      return 'Difference = |' + m.mean.toFixed(1) + ' − ' + ref.value.toFixed(1) + '| = ' + diff.toFixed(1) +
        ' g. Limit = 2 × √(' + fmt4(m.uc) + '² + ' + ref.u + '²) = ' + limit.toFixed(2) + ' g. The gap is about ' +
        'three times the limit, so a systematic error is likely, and the scale needs a calibration.';
    }
  }
}

function questionText(q) {
  const s = SETS[q.set];
  const nWord = NUMBER_WORDS[s.readings.length] || String(s.readings.length);
  switch (q.step) {
    case 0: return 'What is the mean of these ' + nWord + ' readings?';
    case 1: return 'What is the sample standard deviation s? Divide by n − 1 and keep at least 3 significant figures.';
    case 2: return 'What is the standard error of the mean, SEM = s / √n?';
    case 3: return 'What is the combined uncertainty u_c = √(SEM² + res² + inst²)? Use the half-step for res.';
    case 4: return 'Write the result as value ± uncertainty: round u_c to one significant figure (two if it ' +
      'starts with 1), then round the value to the same decimal place.';
    default: return 'The reference is 500.0 ± 0.1 g. Is the mean consistent with it? Two results agree when ' +
      'they differ by at most 2 × √(u_a² + u_b²).';
  }
}

const FIRST_MISS = [
  'Not yet. Add all the readings and divide by how many there are.',
  'Not yet. Check that you divided by n − 1.',
  'Not yet. Divide s by the square root of n.',
  'Not yet. Combine by squares, not by adding.',
  'Not yet. Round the uncertainty first, then give the value the same number of decimal places.'
];

// ---------- drawing ----------

function draw() {
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);

  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(22);
  textAlign(CENTER, TOP);
  text('Measurement Result Builder', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) drawScrollHint();
  else drawQuestion();
  drawControlLabels();
}

function drawQuestion() {
  const q = QUESTIONS[qi];
  const s = SETS[q.set];
  const wide = canvasWidth >= 600;
  const small = wide ? 15 : 14;
  const lead = small + 4;
  const w = canvasWidth - 2 * margin;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Set ' + (q.set + 1) + ' of 3', margin, y);
  textAlign(RIGHT, TOP);
  text('Correct first try: ' + countCorrect() + ' of ' + QUESTIONS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 22;
  y = wrapText(s.name + ' (' + s.unitWord + ')', margin, y, w, 20);
  textStyle(NORMAL);

  textSize(small);
  fill('dimgray');
  let info = 'n = ' + s.readings.length + '. Resolution half-step: ' + s.half + ' ' + s.unit +
    '. Instrument accuracy: ' + s.instText + '.';
  if (s.reference) info += ' Reference: 500.0 ± 0.1 g.';
  info += ' Readings are illustrative.';
  y = wrapText(info, margin, y + 2, w, lead) + 6;

  let yLeft, yRight;
  if (wide) {
    const leftW = Math.min(330, w * 0.48);
    yLeft = drawTable(q.set, margin, y, leftW, small, lead);
    yRight = drawSteps(q, margin + leftW + 18, y, w - leftW - 18, small, lead, true);
    y = Math.max(yLeft, yRight) + 10;
  } else {
    y = drawTable(q.set, margin, y, w, small, lead) + 8;
    y = drawSteps(q, margin, y, w, small, lead, false) + 8;
  }

  // the question or the feedback
  if (message) {
    const colors = { right: ['honeydew', 'seagreen'], wrong: ['seashell', 'chocolate'],
      hint: ['lightyellow', 'goldenrod'], note: ['lightyellow', 'goldenrod'] }[messageKind];
    textSize(small);
    textStyle(BOLD);
    fill('black');
    // on narrow screens the hint replaces the question until the answer is resolved
    if (!resolved[qi] && wide) y = wrapText(questionText(q), margin, y, w, lead) + 4;
    textStyle(NORMAL);
    y = drawBox(message, margin, y, w, colors[0], colors[1], lead) + 4;
  } else {
    textSize(16);
    textStyle(BOLD);
    fill('black');
    y = wrapText(questionText(q), margin, y, w, 21);
    textStyle(NORMAL);
  }
  contentBottom = y;
}

// Readings table; the deviation columns appear after the first miss in the set
function drawTable(si, x, y, w, small, lead) {
  const s = SETS[si];
  const m = models[si];
  const showDev = hintShown[si];
  textSize(small);
  const cols = showDev ? ['Reading', 'x − mean', '(x − mean)²'] : ['Reading (' + s.unit + ')'];
  if (!showDev) w = Math.min(w, textWidth(cols[0]) + 40);
  const cw = showDev ? w / 3 : w;
  const rows = s.readings.length;
  const h = lead * (rows + 1) + 10;
  fill('white');
  stroke('slategray');
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textAlign(RIGHT, TOP);
  cols.forEach((c, k) => text(c, x + (k + 1) * cw - 10, y + 5));
  textStyle(NORMAL);
  const dpDev = si === 0 ? 2 : 0;
  const dpSq = si === 0 ? 4 : 0;
  for (let i = 0; i < rows; i++) {
    const ry = y + 5 + (i + 1) * lead;
    fill('black');
    text(fmtFixed(s.readings[i], s.dp), x + cw - 10, ry);
    if (showDev) {
      fill('darkgoldenrod');
      const d = cleanNum(m.devs[i]);
      text((d > 0 ? '+' : d < 0 ? '−' : '') + fmtFixed(Math.abs(d), dpDev), x + 2 * cw - 10, ry);
      text(fmtFixed(d * d, dpSq), x + 3 * cw - 10, ry);
    }
  }
  textAlign(LEFT, TOP);
  return y + h;
}

// The five steps of the chain with their status
function drawSteps(q, x, y, w, small, lead, withFormula) {
  const si = q.set;
  textSize(small);
  const steps = SETS[si].reference ? 6 : 5;
  for (let k = 0; k < steps; k++) {
    const idx = QUESTIONS.findIndex(qq => qq.set === si && qq.step === k);
    const current = idx === qi;
    const name = k < 5 ? (k + 1) + '. ' + STEP_NAMES[k] : '6. Consistent with the reference?';
    let status = '';
    if (resolved[idx]) {
      const mt = modelText(QUESTIONS[idx]);
      status = firstRight[idx] ? '✓ ' + mt : attempts[idx] > 1 && lastRight[idx] ? '✓ 2nd try: ' + mt : '✗ answer: ' + mt;
    }
    else if (current) status = '◀ now';
    noStroke();
    fill(current ? 'black' : resolved[idx] ? 'black' : 'gray');
    textStyle(current ? BOLD : NORMAL);
    let line = name;
    if (withFormula && k < 5) line += ' = ' + STEP_FORMULAS[k];
    const statusColor = resolved[idx] ? (firstRight[idx] ? 'seagreen' : 'chocolate') : 'steelblue';
    if (!withFormula && status && textWidth(line) + 10 + textWidth(status) <= w) {
      // narrow layout: name and status share one line
      text(line, x, y);
      const nx = x + textWidth(line) + 10;
      textStyle(NORMAL);
      fill(statusColor);
      text(status, nx, y);
      y += lead + 2;
      continue;
    }
    for (const l of splitLines(line, w)) {
      text(l, x, y);
      y += lead;
    }
    textStyle(NORMAL);
    if (status) {
      fill(statusColor);
      y = wrapText(status, x + 18, y, w - 18, lead);
    }
    y += withFormula ? 3 : 2;
  }
  return y;
}

function drawControlLabels() {
  if (finished) return;
  const q = QUESTIONS[qi];
  const s = SETS[q.set];
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  const cy = drawHeight + 25;
  if (q.step < 4) {
    text('Answer:', 10, cy);
    text(s.unit, answerInput.x + answerInput.elt.offsetWidth + 6, cy);
  } else if (q.step === 4) {
    text('Result:', 10, cy);
    text('±', valueInput.x + valueInput.elt.offsetWidth + 5, cy);
    text(s.unit, uncInput.x + uncInput.elt.offsetWidth + 6, cy);
  }
  textAlign(LEFT, TOP);
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 25);
  textAlign(LEFT, TOP);
}

// ---------- checking ----------

// Read a typed number; a trailing unit is allowed. Returns {num, decimals} or null.
function parseTyped(str) {
  const raw = String(str).trim().replace(',', '.').replace(/\s*(mm|counts?|g)\s*$/i, '');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(raw)) return null;
  const dot = raw.indexOf('.');
  return { num: Number(raw), decimals: dot < 0 ? 0 : raw.length - dot - 1, raw };
}

function isRightNumber(q, typed) {
  const s = SETS[q.set];
  const m = models[q.set];
  const model = [m.mean, m.sd, m.sem, m.uc][q.step];
  // The mean must match to a fifth of the resolution half-step; a 2% band on a mean of 41.28 mm
  // (± 0.8 mm) or 32772 counts (± 655) would accept any single reading.
  if (q.step === 0) return Math.abs(typed.num - model) <= s.half / 5 + 1e-9;
  if (model === 0) return Math.abs(typed.num) <= 0.001;
  return Math.abs(typed.num - model) <= 0.02 * Math.abs(model);
}

function isRightResult(q, v, u) {
  const m = models[q.set];
  const d = Math.max(m.decimals, 0);
  return Math.abs(v.num - m.value) < 1e-9 && Math.abs(u.num - m.unc) < 1e-9 && v.decimals === d && u.decimals === d;
}

function check() {
  if (finished || resolved[qi]) return;
  const q = QUESTIONS[qi];
  let right;
  let typedText;
  if (q.step < 4) {
    const t = parseTyped(answerInput.value());
    if (!t) return note('Type a number, such as 12.5, then press Check.');
    right = isRightNumber(q, t);
    typedText = t.raw + ' ' + SETS[q.set].unit;
  } else if (q.step === 4) {
    const v = parseTyped(valueInput.value());
    const u = parseTyped(uncInput.value());
    if (!v || !u) return note('Type the value in the first box and the uncertainty in the second box.');
    right = isRightResult(q, v, u);
    typedText = v.raw + ' ± ' + u.raw + ' ' + SETS[q.set].unit;
  } else {
    if (!consistChoice) return note('Choose Consistent or Not consistent, then press Check.');
    right = consistChoice === 'Not consistent';
    typedText = consistChoice;
  }
  attempts[qi]++;
  if (attempts[qi] === 1) firstTyped[qi] = typedText;
  const answer = modelText(q) + '. ' + calcText(q);
  lastRight[qi] = right;
  if (right) {
    resolved[qi] = true;
    if (attempts[qi] === 1) firstRight[qi] = true;
    message = '✓ Correct: ' + answer + (attempts[qi] > 1 ? ' (Second try, so it does not count toward the score.)' : '');
    messageKind = 'right';
  } else if (attempts[qi] === 1 && q.step < 5) {
    const newHint = !hintShown[q.set];
    hintShown[q.set] = true;
    message = '✗ ' + FIRST_MISS[q.step] + (newHint ? ' The deviation columns are now shown in the table.' : '') +
      ' One more try.';
    messageKind = 'hint';
  } else {
    // a second miss, or the one-choice consistency question
    resolved[qi] = true;
    message = '✗ Not quite. The answer is ' + answer;
    messageKind = 'wrong';
  }
  refresh();
}

function note(text) {
  message = text;
  messageKind = 'note';
  redraw();
}

function chooseConsistency(choice) {
  if (resolved[qi]) return;
  consistChoice = choice;
  if (messageKind === 'note') message = '';
  refresh();
}

function nextQuestion() {
  if (qi < QUESTIONS.length - 1) {
    qi++;
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  messageKind = '';
  consistChoice = null;
  [answerInput, valueInput, uncInput].forEach(i => i.value(''));
  refresh();
  focusInput();
}

function restart() {
  qi = 0;
  attempts = QUESTIONS.map(() => 0);
  firstRight = QUESTIONS.map(() => false);
  resolved = QUESTIONS.map(() => false);
  firstTyped = QUESTIONS.map(() => '');
  lastRight = QUESTIONS.map(() => false);
  hintShown = SETS.map(() => false);
  message = '';
  messageKind = '';
  consistChoice = null;
  finished = false;
  [answerInput, valueInput, uncInput].forEach(i => i.value(''));
  refresh();
}

function focusInput() {
  if (finished) return;
  const step = QUESTIONS[qi].step;
  if (step < 4) answerInput.elt.focus({ preventScroll: true });
  else if (step === 4) valueInput.elt.focus({ preventScroll: true });
}

function countCorrect() {
  return firstRight.filter(r => r).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct first try: ' + score + ' of ' + QUESTIONS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You carried each set from readings to a reported result.</p>';
  } else {
    content += '<p><b>Re-read the Standard Deviation and Measurement Uncertainty sections and try again.</b> ' +
      'Mastery is ' + MASTERY + ' of ' + QUESTIONS.length + '.</p>';
  }
  content += '<p><b>Reported results</b></p><ul>' + SETS.map((s, i) => '<li>Set ' + (i + 1) + ', ' + s.name +
    ': ' + resultText(models[i]) + ' ' + s.unit + '</li>').join('') + '</ul>';
  content += '<p>Notice what dominates each u_c: the instrument accuracy for the caliper, the scatter and the ' +
    'half-step for the ADC, and the half-step alone for the scale, whose s = 0 still leaves ± 0.5 g.</p>';
  const missed = QUESTIONS.map((q, i) => [q, i]).filter(([q, i]) => !firstRight[i])
    .map(([q, i]) => '<li><b>Set ' + (q.set + 1) + ', ' + (q.step < 5 ? STEP_NAMES[q.step] : 'consistency') +
      ':</b> you first said ' + escapeHtml(firstTyped[i]) + '. <b>Model: ' + modelText(q) + '.</b> ' +
      calcText(q) + '</li>').join('');
  if (missed) content += '<p><b>Answers you missed on the first try</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">All readings are illustrative. The caliper accuracy of 0.02 mm is a typical ' +
    'figure; check your own instrument\'s manual.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const step = finished ? -1 : QUESTIONS[qi].step;
  const done = !finished && resolved[qi];
  show(answerInput, step >= 0 && step < 4);
  show(valueInput, step === 4);
  show(uncInput, step === 4);
  show(consistentButton, step === 5);
  show(notConsistentButton, step === 5);
  [answerInput, valueInput, uncInput, consistentButton, notConsistentButton].forEach(el => {
    if (done) el.attribute('disabled', ''); else el.removeAttribute('disabled');
  });
  [[consistentButton, 'Consistent'], [notConsistentButton, 'Not consistent']].forEach(([b, c]) => {
    const chosen = consistChoice === c;
    b.style('background', chosen ? 'lightsteelblue' : '');
    b.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(checkButton, !finished && !done);
  show(nextButton, done);
  nextButton.html(qi === QUESTIONS.length - 1 ? 'Show summary' : 'Next');
  show(retryButton, finished);
  show(summaryPanel, finished);
  if (resetScroll && finished) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y = drawHeight + 10;
  const iy = drawHeight + 12;
  textSize(15);
  let x = 10;
  if (!finished) {
    const q = QUESTIONS[qi];
    const unit = SETS[q.set].unit;
    if (q.step < 4) {
      answerInput.position(10 + textWidth('Answer:') + 6, iy);
      x = answerInput.x + answerInput.elt.offsetWidth + 6 + textWidth(unit) + 14;
    } else if (q.step === 4) {
      valueInput.position(10 + textWidth('Result:') + 6, iy);
      uncInput.position(valueInput.x + valueInput.elt.offsetWidth + 5 + textWidth('±') + 5, iy);
      x = uncInput.x + uncInput.elt.offsetWidth + 6 + textWidth(unit) + 14;
    } else {
      consistentButton.position(10, y);
      notConsistentButton.position(10 + consistentButton.elt.offsetWidth + 8, y);
      x = notConsistentButton.x + notConsistentButton.elt.offsetWidth + 16;
    }
  }
  checkButton.position(x, y);
  nextButton.position(x, y);
  retryButton.position(10, y);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- text helpers ----------

function splitLines(str, w) {
  const lines = [];
  let line = '';
  for (const word of str.split(' ')) {
    const trial = line ? line + ' ' + word : word;
    if (textWidth(trial) > w && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Draw wrapped text and return the y position below it
function wrapText(str, x, y, w, lineHeight) {
  noStroke();
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  return y;
}

// Draw wrapped text in a rounded box and return the y position below it.
// The caller sets textSize and textStyle; the text is measured and drawn in that style.
function drawBox(str, x, y, w, background, border, lineHeight) {
  const h = splitLines(str, w - 20).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  wrapText(str, x + 10, y + 7, w - 20, lineHeight);
  return y + h;
}

// ---------- responsive width ----------

function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, canvasHeight);
  layoutControls();
  redraw();
}

function updateCanvasSize() {
  const container = document.querySelector('main');
  if (container) canvasWidth = Math.floor(container.getBoundingClientRect().width);
}
