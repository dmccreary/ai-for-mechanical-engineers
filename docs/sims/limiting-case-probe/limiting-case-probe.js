// Limiting Case Probe - p5.js MicroSim
// CANVAS_HEIGHT: 650
// Learning objective: judge which of two candidate formulas to keep in each of
// three scenarios, after choosing the limiting-case or special-value tests to run.

let canvasWidth = 400;
let drawHeight = 570;
let controlHeight = 80;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const QUESTION = 'Which formula should you keep, and which test will show it?';
const NO_SPLIT = 'Both formulas agree on the tests you ran. Try a test that could tell them apart.';
const MASTERY = 3;

// ---------- the three scenarios ----------
// Every value shown is computed from the formulas below with the fixed values listed.

const G = 9.81;   // m/s^2

// number formatting: values that are zero (or round to zero) print as "0"
function fmt(v, digits) {
  if (Math.abs(v) < 1e-9) return '0';
  return v.toFixed(digits);
}

// pendulum periods use 2 decimals, or 1 decimal at 100 s and above
function fmtT(t) {
  return t >= 100 ? t.toFixed(1) : t.toFixed(2);
}

// Scenario 1: echo-line divider, V_in = 5.0 V, R1 = 1.0 kOhm
const divA = (vin, r1, r2) => vin * r2 / (r1 + r2);
const divB = (vin, r1, r2) => vin * r1 / (r1 + r2);

function dividerTest(label, short, must, need, vin, r2, target, tol, digits) {
  const cell = f => {
    const v = f(vin, 1000, r2);
    return { text: fmt(v, digits) + ' V', ok: Math.abs(v - target) <= tol };
  };
  return { label, short, must, need, A: cell(divA), B: cell(divB) };
}

// Scenario 2: shoulder torque against arm angle above horizontal, 0.092 N·m when horizontal
const armA = deg => 0.092 * Math.sin(deg * Math.PI / 180);
const armB = deg => 0.092 * Math.cos(deg * Math.PI / 180);

function armTest(label, short, must, need, deg, target) {
  const cell = f => {
    const v = f(deg);
    return { text: fmt(v, 3) + ' N·m', ok: Math.abs(v - target) <= 0.002 };
  };
  return { label, short, must, need, A: cell(armA), B: cell(armB) };
}

// Scenario 3: simple pendulum, g = 9.81 m/s^2. The bob mass m appears in neither formula.
const penA = (L, m) => 2 * Math.PI * Math.sqrt(G / L);
const penB = (L, m) => 2 * Math.PI * Math.sqrt(L / G);

function lengthPairTest(label, short, must, need, L2, judge) {
  const cell = f => {
    const t1 = f(1.00, 0.10);
    const t2 = f(L2, 0.10);
    const r = t2 / t1;
    let word = 'unchanged';
    if (Math.abs(r - 2) < 0.01) word = 'doubles';
    else if (Math.abs(r - 0.5) < 0.01) word = 'halves';
    else if (r > 1) word = 'longer';
    else if (r < 1) word = 'shorter';
    return { text: fmtT(t1) + ' → ' + fmtT(t2) + ' s (' + word + ')', brief: fmtT(t1) + ' → ' + fmtT(t2) + ' s',
      ok: judge(t1, t2) };
  };
  return { label, short, must, need, A: cell(penA), B: cell(penB) };
}

function shortLengthTest() {
  const cell = f => {
    const t = f(0.01, 0.10);
    return { text: fmtT(t) + ' s', ok: t < 1 };
  };
  return { label: 'L = 0.01 m (almost no length)', short: 'L = 0.01 m',
    must: 'Very short, well under 1 s', need: 'a very short period', A: cell(penA), B: cell(penB) };
}

function massTest() {
  const cell = f => {
    const t1 = f(1.00, 0.10);
    const t2 = f(1.00, 0.20);
    return { text: fmtT(t1) + ' → ' + fmtT(t2) + ' s (unchanged)', brief: fmtT(t1) + ' s both times',
      ok: Math.abs(t2 - t1) < 1e-9 };
  };
  return { label: 'Bob mass 0.10 → 0.20 kg (L = 1.00 m)', short: 'bob mass doubled',
    must: 'No change', need: 'no change', A: cell(penA), B: cell(penB) };
}

const SCENARIOS = [
  { name: 'Echo-line voltage divider',
    context: 'R1 runs from the echo line to a junction, R2 from the junction to ground, and the Pico ' +
      'pin reads the junction. V_in = 5.0 V, R1 = 1.0 kΩ. At R2 = 2.0 kΩ, A gives ' +
      fmt(divA(5, 1000, 2000), 2) + ' V and B gives ' + fmt(divB(5, 1000, 2000), 2) + ' V. Both look sensible.',
    A: 'V_out = V_in × R2 / (R1 + R2)',
    B: 'V_out = V_in × R1 / (R1 + R2)',
    key: 'A',
    reason: 'B has R1 and R2 swapped. Equal resistors and V_in = 0 give the same answer from both forms, ' +
      'so those tests cannot catch it.',
    tests: [
      dividerTest('R2 = 0 Ω (junction tied to ground)', 'R2 = 0 Ω', '0 V', '0 V', 5, 0, 0, 0.05, 1),
      dividerTest('R2 = 1.0 MΩ (almost open)', 'R2 = 1.0 MΩ', 'About 5.0 V', 'about 5.0 V',
        5, 1e6, 5.0, 0.05, 3),
      dividerTest('R2 = R1 = 1.0 kΩ', 'R2 = R1 = 1.0 kΩ', '2.5 V, half of V_in', '2.5 V',
        5, 1000, 2.5, 0.01, 1),
      dividerTest('V_in = 0 V', 'V_in = 0 V', '0 V', '0 V', 0, 2000, 0, 0.01, 1)
    ] },
  { name: 'Shoulder torque against arm angle',
    context: 'θ is measured above horizontal. With the arm horizontal, the pod and link load the shoulder ' +
      'with 0.092 N·m (Chapter 3).',
    A: 'τ = 0.092 sin θ N·m',
    B: 'τ = 0.092 cos θ N·m',
    key: 'B',
    reason: 'A swaps sine and cosine. At 45° the two are equal, so that test cannot catch it.',
    tests: [
      armTest('θ = 0° (horizontal)', 'θ = 0°', '0.092 N·m, worst case', '0.092 N·m', 0, 0.092),
      armTest('θ = 90° (straight up)', 'θ = 90°', '0 N·m, weight over the axis', '0 N·m', 90, 0),
      armTest('θ = 60°', 'θ = 60°', '0.046 N·m, half of 0.092', '0.046 N·m', 60, 0.046),
      armTest('θ = 45°', 'θ = 45°', '0.065 N·m (0.092 × 0.707)', '0.065 N·m', 45, 0.092 * Math.SQRT1_2)
    ] },
  { name: 'Period of a simple pendulum',
    context: 'An ideal pendulum of length L, g = 9.81 m/s², with a 0.10 kg bob. One of these is the ' +
      'Chapter 1 formula.',
    A: 'T = 2π √(g / L)',
    B: 'T = 2π √(L / g)',
    key: 'B',
    reason: 'A has g and L swapped, so a longer pendulum would swing faster. Mass appears in neither ' +
      'formula, so doubling it cannot catch it.',
    tests: [
      lengthPairTest('L = 1.00 m → 4.00 m', 'L = 1.00 m, then 4.00 m',
        'Period doubles', 'a period that doubles', 4.00,
        (t1, t2) => Math.abs(t2 / t1 - 2) < 0.01),
      lengthPairTest('L = 1.00 m → 100 m', 'L = 1.00 m, then 100 m',
        'Period gets longer', 'a longer period', 100, (t1, t2) => t2 > t1),
      shortLengthTest(),
      massTest()
    ] }
];

// does a test give different verdicts for the two formulas?
function separates(test) {
  return test.A.ok !== test.B.ok;
}

// ---------- state ----------

let index = 0;          // which scenario is showing
let runs = [];          // per scenario: test indexes in the order first run
let lastRun = -1;       // the test most recently pressed
let answers = [];       // committed letter per scenario (one attempt)
let message = '';       // the "both agree" warning
let finished = false;
let resetScroll = false;

let testButtons = [];
let keepButtons = [];
let nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (let t = 0; t < 4; t++) testButtons.push(makeButton('Test ' + (t + 1), () => runTest(t)));
  keepButtons.push(makeButton('Keep Formula A', () => keep('A')));
  keepButtons.push(makeButton('Keep Formula B', () => keep('B')));
  nextButton = makeButton('Next scenario', nextScenario);
  retryButton = makeButton('Try again', restart);

  summaryPanel = createDiv('');
  summaryPanel.parent(document.querySelector('main'));
  summaryPanel.style('box-sizing', 'border-box');
  summaryPanel.style('overflow-y', 'auto');
  summaryPanel.style('padding', '0 16px 12px 16px');
  summaryPanel.style('line-height', '1.35');
  summaryPanel.style('background', 'aliceblue');
  summaryPanel.elt.addEventListener('scroll', () => redraw());

  noLoop();
  restart();
  describe('A formula-testing exercise in three scenarios: a voltage divider, shoulder torque against ' +
    'arm angle, and a pendulum period. Each shows two candidate formulas and four tests. Run tests to ' +
    'see what must happen physically and what each formula gives, then keep formula A or B. Some tests ' +
    'cannot tell the formulas apart.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 8px');
  button.mouseClicked(action);
  return button;
}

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
  text('Limiting Case Probe', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const sc = SCENARIOS[index];
  const answer = answers[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Scenario ' + (index + 1) + ' of ' + SCENARIOS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + SCENARIOS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 24;

  // scenario name (bold) and its fixed values, as one paragraph
  textSize(small);
  textStyle(NORMAL);
  y = wrapLead(sc.name + ' (illustrative).', sc.context, margin, y, w, lead) + 6;

  y = drawFormulas(sc, answer, y, w, narrow) + 8;

  if (answer === undefined) {
    textSize(small);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead);
    textStyle(NORMAL);
    fill('dimgray');
    const hint = runs[index].length === 0
      ? 'Run tests with the Test buttons, then keep A or B (one try). ✓ agrees with what must happen, ✗ disagrees.'
      : 'Run more tests if you like, then keep A or B (one try). ✓ agrees with what must happen, ✗ disagrees.';
    y = wrapText(hint, margin, y, w, lead) + 6;
  }

  y = drawTable(sc, answer !== undefined, y, w, narrow) + 8;

  textSize(narrow ? 14 : 15);
  if (answer !== undefined) {
    y = drawBox(feedback(index), margin, y, w, answer === sc.key ? 'honeydew' : 'seashell',
      answer === sc.key ? 'seagreen' : 'chocolate', lead);
  } else if (message) {
    y = drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  }
  contentBottom = y;
}

// The two candidate formulas, side by side when there is room
function drawFormulas(sc, answer, y, w, narrow) {
  const size = narrow ? 15 : 17;
  const lineH = size + 5;
  textSize(size);
  const boxes = ['A', 'B'].map(L => {
    let tag = '';
    if (answer !== undefined) tag = L === sc.key ? ' ✓ keep' : ' ✗ reject';
    let border = 'steelblue';
    if (answer !== undefined) border = L === sc.key ? 'seagreen' : 'chocolate';
    return { head: 'Formula ' + L + tag + ':', body: sc[L], border };
  });
  const bw = (w - 10) / 2;
  const oneLine = b => {
    textStyle(BOLD);
    const hw = advance(b.head) + spaceWidth();
    textStyle(NORMAL);
    return hw + textWidth(b.body) <= bw - 24;
  };
  if (!narrow && boxes.every(oneLine)) {
    boxes.forEach((b, k) => drawFormulaBox(b, margin + k * (bw + 10), y, bw, lineH));
    return y + lineH + 14;
  }
  for (const b of boxes) y = drawFormulaBox(b, margin, y, w, lineH) + 6;
  return y - 6;
}

// Bold head, then the formula on the same line if it fits; returns the y below the box
function drawFormulaBox(b, x, y, w, lineH) {
  textStyle(BOLD);
  const hw = advance(b.head) + spaceWidth();
  textStyle(NORMAL);
  const inline = hw + textWidth(b.body) <= w - 24;
  const h = (inline ? 1 : 1 + splitLines(b.body, w - 24).length) * lineH + 14;
  fill('white');
  stroke(b.border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill(b.border === 'steelblue' ? 'black' : b.border);
  textStyle(BOLD);
  text(b.head, x + 12, y + 8);
  textStyle(NORMAL);
  fill('black');
  if (inline) text(b.body, x + 12 + hw, y + 8);
  else wrapText(b.body, x + 12, y + 8 + lineH, w - 24, lineH);
  return y + h;
}

// The test table: every test is listed; values appear once a test is run (all after the commit)
function drawTable(sc, revealed, y, w, narrow) {
  const size = narrow ? 13 : 14;
  const lead = size + 4;
  textSize(size);
  const sepW = revealed ? (narrow ? 56 : 92) : 0;
  const pad = 5;
  const cols = columnWidths(sc, w - sepW, pad, narrow);
  if (revealed) cols.push(sepW);
  const heads = HEADS.slice();
  if (revealed) heads.push(narrow ? 'Tells apart?' : 'Separates the formulas?');
  const top = y;

  // header row
  textStyle(BOLD);
  const headLines = heads.map((h, c) => splitLines(h, cols[c] - 2 * pad));
  const headH = Math.max(...headLines.map(l => l.length)) * lead + 6;
  fill('lavender');
  stroke('silver');
  rect(margin, y, w, headH);
  noStroke();
  fill('black');
  let x = margin;
  headLines.forEach((lines, c) => {
    lines.forEach((ln, k) => text(ln, x + pad, y + 4 + k * lead));
    x += cols[c];
  });
  textStyle(NORMAL);
  y += headH;

  sc.tests.forEach((t, i) => {
    const shown = revealed || runs[index].includes(i);
    const cells = [
      { str: (i + 1) + '. ' + t.label, color: 'black' },
      { str: shown ? t.must : 'not run yet', color: shown ? 'black' : 'gray' },
      cellFor(t.A, shown, narrow),
      cellFor(t.B, shown, narrow)
    ];
    if (revealed) {
      const s = separates(t);
      cells.push({ str: s ? 'Yes' : 'No', color: s ? 'black' : 'dimgray', bold: s });
    }
    const lines = cells.map((cl, c) => {
      textStyle(cl.bold ? BOLD : NORMAL);
      return splitLines(cl.str, cols[c] - 2 * pad);
    });
    const h = Math.max(...lines.map(l => l.length)) * lead + 8;
    fill(i === lastRun && !revealed ? 'lightyellow' : 'white');
    stroke('silver');
    rect(margin, y, w, h);
    noStroke();
    x = margin;
    lines.forEach((ls, c) => {
      fill(cells[c].color);
      textStyle(cells[c].bold ? BOLD : NORMAL);
      ls.forEach((ln, k) => text(ln, x + pad, y + 5 + k * lead));
      x += cols[c];
    });
    textStyle(NORMAL);
    y += h;
  });
  // column rules
  stroke('silver');
  x = margin;
  for (let c = 0; c < cols.length - 1; c++) {
    x += cols[c];
    line(x, top, x, y);
  }
  noStroke();
  return y;
}

// Share the width among the four content columns so that the table is as short as possible.
// Each column is tried at widths from its longest word up to its longest entry, in 4 px steps,
// and the shortest combination wins. All values are used, so columns do not move as tests run.
let widthCache = {};
const HEADS = ['Test', 'What must happen', 'Formula A', 'Formula B'];
function columnWidths(sc, avail, pad, narrow) {
  const key = index + '|' + narrow + '|' + Math.round(avail) + '|' + textSize();
  if (widthCache[key]) return widthCache[key];
  const content = sc.tests.map((t, i) => [(i + 1) + '. ' + t.label, t.must,
    cellFor(t.A, true, narrow).str, cellFor(t.B, true, narrow).str]);
  const step = 4;
  const options = [0, 1, 2, 3].map(c => {
    const strs = content.map(r => r[c]);
    const natural = Math.max(...strs.map(str => textWidth(str))) + 2 * pad + 2;
    let wd = Math.max(...strs.map(str => Math.max(...str.split(' ').map(word => textWidth(word)))));
    textStyle(BOLD);   // the header words must fit too
    wd = Math.max(wd, ...HEADS[c].split(' ').map(word => textWidth(word))) + 2 * pad + 2;
    textStyle(NORMAL);
    const list = [];
    for (; ; wd += step) {
      const capped = Math.min(wd, natural);
      list.push({ w: capped, lines: strs.map(str => splitLines(str, capped - 2 * pad).length) });
      if (capped >= natural) break;
    }
    return list;
  });
  // lines of column 0 at a given width: the widest option that fits
  const col0 = wd => {
    let best = null;
    for (const o of options[0]) if (o.w <= wd) best = o;
    return best;
  };
  let best = null;
  for (const a of options[1]) for (const b of options[2]) for (const c of options[3]) {
    const o0 = col0(avail - a.w - b.w - c.w);
    if (!o0) continue;
    const parts = [o0, a, b, c];
    let h = 0;
    for (let r = 0; r < content.length; r++) h += Math.max(...parts.map(p => p.lines[r]));
    if (!best || h < best.h) best = { h, parts };
  }
  let cols;
  if (best) {
    cols = best.parts.map(p => p.w);
  } else {
    cols = options.map(o => o[0].w);   // too narrow for any option: use the longest words
  }
  const extra = (avail - cols.reduce((x, y) => x + y, 0)) / 4;
  cols = cols.map(cw => cw + extra);
  widthCache[key] = cols;
  return cols;
}

// a table cell for one formula's value; narrow tables use the brief form where one exists
function cellFor(cell, shown, narrow) {
  if (!shown) return { str: '–', color: 'gray' };
  const value = narrow && cell.brief ? cell.brief : cell.text;
  return { str: (cell.ok ? '✓ ' : '✗ ') + value, color: cell.ok ? 'darkgreen' : 'firebrick', bold: false };
}

function feedback(i) {
  const sc = SCENARIOS[i];
  const answer = answers[i];
  if (answer === sc.key) {
    return '✓ Correct: Formula ' + sc.key + ' is consistent at every test. A pass at some tests is still ' +
      'partial evidence. ' + sc.reason;
  }
  // cite the first test the learner ran at which the kept formula fails
  let t = runs[i].map(k => sc.tests[k]).find(tt => !tt[answer].ok);
  if (!t) t = sc.tests.find(tt => !tt[answer].ok);
  return '✗ Not quite: Formula ' + answer + ' failed the test ' + t.short + ': it gave ' + t[answer].text +
    ' where ' + t.need + ' was needed. ' + sc.reason;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  text('Scroll the summary to see more.', 10, drawHeight + 52);
}

// ---------- interaction ----------

function runTest(t) {
  if (answers[index] !== undefined) return;
  if (!runs[index].includes(t)) runs[index].push(t);
  lastRun = t;
  message = '';
  refresh();
}

function keep(letter) {
  if (answers[index] !== undefined || runs[index].length === 0) return;
  const sc = SCENARIOS[index];
  if (!runs[index].some(k => separates(sc.tests[k]))) {
    message = NO_SPLIT;   // does not commit
    refresh();
    return;
  }
  answers[index] = letter;
  message = '';
  refresh();
}

function nextScenario() {
  if (index < SCENARIOS.length - 1) {
    index++;
    lastRun = -1;
    message = '';
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  runs = SCENARIOS.map(() => []);
  answers = [];
  lastRun = -1;
  message = '';
  finished = false;
  refresh();
}

function countCorrect() {
  return SCENARIOS.filter((sc, i) => answers[i] === sc.key).length;
}

function showSummary() {
  const score = countCorrect();
  const rows = SCENARIOS.map((sc, i) => {
    const right = answers[i] === sc.key;
    const order = runs[i].map(k => 'Test ' + (k + 1)).join(', ');
    const first = separates(sc.tests[runs[i][0]]);
    const splitters = sc.tests.map((t, k) => separates(t) ? 'Test ' + (k + 1) : null).filter(Boolean);
    return '<li><b>Scenario ' + (i + 1) + ', ' + sc.name.toLowerCase() + ':</b> you kept Formula ' +
      answers[i] + (right ? ' ✓' : ' ✗ (key: Formula ' + sc.key + ')') + '.<br>Tests run, in order: ' +
      order + '. Your first test ' + (first ? 'separated the formulas.' : 'could not separate the formulas.') +
      '<br>Tests that separate this pair: ' + splitters.join(', ') + '.</li>';
  }).join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + SCENARIOS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the tests and try again.</b> Mastery is ' + MASTERY + ' of ' +
      SCENARIOS.length + '. A formula fails if it disagrees with what must happen at even one test. ' +
      'Read the agree and disagree marks of a test that separates the pair.</p>';
  }
  content += '<ul>' + rows + '</ul>';
  content += '<p><b>Choosing a test:</b> push one input to zero or to a very large value, or use a ' +
    'special value where you know the answer exactly. A test at which both formulas give the same answer, ' +
    'such as 45° for a sine and a cosine, cannot tell them apart. Passing every test is consistency, not ' +
    'proof, so follow up with an independent method or a measurement.</p>';
  content += '<p style="color:dimgray">Values are illustrative, for a teaching circuit, a teaching arm, ' +
    'and an ideal pendulum.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  testButtons.forEach((b, t) => {
    show(b, !finished && !answered);
    b.style('background', !answered && runs[index].includes(t) ? 'lightsteelblue' : '');
  });
  keepButtons.forEach((b, k) => {
    show(b, !finished);
    if (answered || runs[index].length === 0) b.attribute('disabled', ''); else b.removeAttribute('disabled');
    const chosen = answered && answers[index] === (k === 0 ? 'A' : 'B');
    b.style('background', chosen ? 'lightsteelblue' : '');
    b.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(nextButton, !finished && answered);
  nextButton.html(index < SCENARIOS.length - 1 ? 'Next scenario' : 'Show summary');
  show(retryButton, finished);
  show(summaryPanel, finished);
  if (resetScroll && finished) {
    summaryPanel.elt.scrollTop = 0;
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y1 = drawHeight + 8;
  const y2 = drawHeight + 44;
  if (finished) {
    retryButton.position(10, y1);
  } else if (answers[index] !== undefined) {
    // the test buttons are hidden after the commit, so Next takes the first row
    nextButton.position(10, y1);
    flowButtons(keepButtons, 10, y2);
  } else {
    flowButtons(testButtons, 10, y1);
    flowButtons(keepButtons, 10, y2);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place buttons left to right, wrapping to a new row when needed; return the y of the next row
function flowButtons(buttons, x, y) {
  let cx = x;
  for (const button of buttons) {
    const w = button.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 36;
    }
    button.position(cx, y);
    cx += w + 6;
  }
  return y + 36;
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

// width of one space (p5 trims a lone trailing space when measuring)
function spaceWidth() {
  return advance(' ');
}

// advance width of a string in the current font (p5 2 textWidth measures the tight ink box,
// which is too narrow when words are placed one after another)
function advance(str) {
  return drawingContext.measureText(str).width;
}

// A bold lead-in followed by normal text in one wrapped paragraph; returns the y below it
function wrapLead(head, body, x, y, w, lead) {
  const words = [];
  for (const word of head.split(' ')) words.push({ word, bold: true });
  for (const word of body.split(' ')) words.push({ word, bold: false });
  let cx = x;
  noStroke();
  for (const it of words) {
    textStyle(it.bold ? BOLD : NORMAL);
    const ww = advance(it.word);
    if (cx > x && cx + ww > x + w) {
      cx = x;
      y += lead;
    }
    fill(it.bold ? 'black' : 'dimgray');
    text(it.word, cx, y);
    cx += ww + spaceWidth();
  }
  textStyle(NORMAL);
  return y + lead;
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

// Draw wrapped text in a rounded box and return the y position below it
function drawBox(str, x, y, w, background, border, lineHeight) {
  const h = splitLines(str, w - 24).length * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  wrapText(str, x + 12, y + 9, w - 24, lineHeight);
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
