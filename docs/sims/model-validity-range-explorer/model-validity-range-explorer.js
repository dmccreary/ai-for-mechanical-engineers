// Model Validity Range Explorer - p5.js MicroSim
// CANVAS_HEIGHT: 565
// Learning objective: judge, for twelve cases drawn from two models, whether each model is valid at a 2%
// tolerance (mastery: at least 10 of 12), and identify which cases change their verdict at 5%.

let canvasWidth = 400;
let drawHeight = 480;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const G = 9.81;          // m/s²
const L_M = 1.00;        // m, pendulum length
const R_KM = 6371;       // km, approximate mean Earth radius
const TOL1 = 2;          // %, Part 1 tolerance
const TOL2 = 5;          // %, Part 2 tolerance
const MASTERY = 10;      // of 12 in Part 1, plus Part 2 right
const QUESTION = 'Is the model good enough for this case?';

// ---------- the two models and their references ----------

const T_MODEL = 2 * Math.PI * Math.sqrt(L_M / G);        // 2.006 s, small-angle period

// Exact period of an ideal pendulum by the arithmetic-geometric mean (the chapter's method)
function exactPeriod(ampDeg) {
  let a = 1.0, b = Math.cos(ampDeg * Math.PI / 180 / 2);
  while (Math.abs(a - b) > 1e-12) {
    const an = (a + b) / 2;
    b = Math.sqrt(a * b);
    a = an;
  }
  return T_MODEL / a;
}

// Pendulum: the model is too short; percent error = (reference - model) / reference x 100
function pendulumError(ampDeg) {
  const T = exactPeriod(ampDeg);
  return 100 * (T - T_MODEL) / T;
}

// Inverse-square gravity; percent error = (model - reference) / reference x 100
function gAt(hKm) { return G * Math.pow(R_KM / (R_KM + hKm), 2); }
function gravityError(hKm) { const g = gAt(hKm); return 100 * (G - g) / g; }

const WHY = [
  'The error is below 2%.', 'The error is below 2%.', 'The error is below 2%.', '1.71% is at most 2%.',
  '3.84% is above 2% but at most 5%.', '6.82% is above 5%.', '15.28% is above 5%.',
  'The model is exact at the surface.', 'The error is below 2%.', 'The error is below 2%.',
  '3.16% is above 2% but at most 5%.', '12.95% is above 5%. Gravity at 400 km is about 89% of its surface value.'
];

// The twelve cases. Values are computed here, then shown and compared to two decimals.
const CASES = [5, 10, 20, 30, 45, 60, 90].map(a => ({ model: 1, x: a, ref: exactPeriod(a), err: pendulumError(a) }))
  .concat([0, 1, 10, 100, 400].map(h => ({ model: 2, x: h, ref: gAt(h), err: gravityError(h) })));
CASES.forEach((c, i) => {
  c.why = WHY[i];
  c.errShown = Number(c.err.toFixed(2));            // compared in the shown form
  c.valid2 = c.errShown <= TOL1;
  c.valid5 = c.errShown <= TOL2;
});
const CHANGES = CASES.map((c, i) => i).filter(i => CASES[i].valid5 && !CASES[i].valid2);   // cases 5 and 11

function caseName(c) { return c.model === 1 ? 'amplitude ' + c.x + '°' : 'altitude ' + c.x + ' km'; }
function shortName(c) { return c.model === 1 ? 'Pendulum ' + c.x + '°' : 'Constant g, ' + c.x + ' km'; }
function modelValue(c) { return c.model === 1 ? T_MODEL.toFixed(3) + ' s' : G.toFixed(3) + ' m/s²'; }
function refValue(c) { return c.model === 1 ? c.ref.toFixed(3) + ' s' : c.ref.toFixed(3) + ' m/s²'; }

// Crossing points of each error curve with a tolerance, by bisection
function crossing(fn, lo, hi, tol) {
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2;
    if (fn(mid) < tol) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}
const LIMITS = {
  amp2: crossing(pendulumError, 0.1, 89.9, TOL1), amp5: crossing(pendulumError, 0.1, 89.9, TOL2),   // 32.4°, 51.3°
  alt2: crossing(gravityError, 0, 400, TOL1), alt5: crossing(gravityError, 0, 400, TOL2)              // 63 km, 157 km
};

const MODEL_TEXT = {
  1: 'Model 1, small-angle pendulum: T = 2π√(L/g) with L = 1.00 m and g = 9.81 m/s², so T = 2.006 s. Reference: ' +
    'the exact period of an ideal pendulum at that starting angle. Percent error = (reference − model) / reference × 100.',
  2: 'Model 2, constant g: g = 9.81 m/s² at any height. Reference: g(h) = 9.81 × (6371 / (6371 + h))² with h in km. ' +
    'Percent error = (model − reference) / reference × 100.'
};

// ---------- state ----------

let phase = 'part1';     // 'part1', 'part2', 'curves' or 'summary'
let pos = 0;
let marks = [];          // Part 1: 'Valid' or 'Not valid' per case, the single attempt
let pending = null;
let part2 = null;        // the set of case indexes the learner selected, once committed
let message = '';
let resetScroll = false;

let validButton, notValidButton, commitButton, nextButton, summaryButton, curvesButton, retryButton, summaryPanel;
let boxes = [];

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  validButton = makeButton('Valid', () => choose('Valid'));
  notValidButton = makeButton('Not valid', () => choose('Not valid'));
  for (let i = 0; i < CASES.length; i++) {
    const cb = createCheckbox(' ' + (i + 1), false);
    cb.parent(document.querySelector('main'));
    cb.style('font-size', '15px');
    cb.style('white-space', 'nowrap');
    cb.attribute('aria-label', 'Case ' + (i + 1) + ': ' + shortName(CASES[i]));
    cb.changed(() => { message = ''; redraw(); });
    cb.position(0, 0);   // absolute first, so offsetWidth measures the control
    boxes.push(cb);
  }
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next case', nextCase);
  summaryButton = makeButton('Show summary', () => { phase = 'summary'; showSummary(); refresh(); });
  curvesButton = makeButton('Show curves', () => { phase = 'curves'; refresh(); });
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
  describe('Twelve cases from two models: the small-angle pendulum period and the constant-g weight model. ' +
    'For each case the model value and the reference value are shown; mark the model Valid or Not valid at ' +
    'a 2% tolerance and commit to see the percent error. Then tick the cases whose verdict changes at 5%, ' +
    'and see both error curves on one chart with the 2% and 5% tolerance lines.', LABEL);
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
  text('Model Validity Range Explorer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (phase === 'summary') {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  if (phase === 'part1') drawPart1(w, narrow);
  else if (phase === 'part2') drawPart2(w, narrow);
  else drawCurves(w, narrow);
}

// ---------- Part 1: one case at a time ----------

function drawPart1(w, narrow) {
  const c = CASES[pos];
  const done = marks[pos] !== undefined;
  const size = narrow ? 13 : 14;
  let y = drawHeader('Part 1 · Case ' + (pos + 1) + ' of 12', 'Right: ' + countPart1() + ' of 12', 42);
  y = drawBox([{ t: MODEL_TEXT[c.model], size: size, color: 'black' },
    { t: 'Tolerance: 2%. The model is valid when the percent error is at most 2%.', size: size, color: 'dimgray' },
    { t: QUESTION, size: narrow ? 14 : 15, color: 'black', bold: true }], margin, y, w) + 6;

  const ph = narrow ? 132 : 150;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(margin, y, w, ph, 6);
  const iw = narrow ? 120 : 170;
  if (c.model === 1) drawPendulum(c, margin, y, iw, ph);
  else drawAltitude(c, margin, y, iw, ph);

  // the values
  const vx = margin + iw + 8, vw = w - iw - 16;
  const fs = narrow ? 14 : 15, lead = fs + 6;
  let ty = y + 10;
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(fs);
  text('Case ' + (pos + 1) + ': ' + caseName(c), vx, ty);
  textStyle(NORMAL);
  ty += lead;
  text('Model value: ' + modelValue(c), vx, ty);
  ty += lead;
  text('Reference value: ' + refValue(c), vx, ty);
  ty += lead;
  if (done) {
    textStyle(BOLD);
    text('Percent error: ' + c.err.toFixed(2) + '%', vx, ty);
    textStyle(NORMAL);
    drawGauge(c.err, vx, ty + lead + 2, Math.min(vw, 320), narrow);
  } else {
    fill('dimgray');
    ty = wrapText('Percent error: work it out, then commit to see it.', vx, ty, vw, lead - 2);
  }
  y += ph + 6;

  textSize(narrow ? 13 : 15);
  const lead2 = (narrow ? 13 : 15) + 4;
  let paras;
  if (done) {
    const ok = isRight(pos);
    paras = [{ t: 'You marked: ' + marks[pos] + '. At 2% the model is ' + (c.valid2 ? 'Valid' : 'Not valid') + '.',
      color: 'black' },
      { t: (ok ? 'Correct: ' : 'Not quite: ') + c.why, color: ok ? 'seagreen' : 'chocolate', bold: true }];
  } else {
    paras = [];
    if (message) paras.push({ t: message, color: 'firebrick', bold: true });
    paras.push({ t: 'Compare the model value with the reference value, then choose Valid or Not valid and press ' +
      'Commit. One attempt per case.', color: 'black' });
  }
  y = drawParas(paras, margin, y, w, lead2);
  contentBottom = y;
}

// Percent error on a fixed 0 to 16% scale, with the 2% and 5% tolerance marks
function drawGauge(err, x, y, w, narrow) {
  const top = 16;
  const sx = v => x + w * Math.min(v, top) / top;
  fill('gainsboro');
  noStroke();
  rect(x, y, w, 12);
  fill(err <= TOL1 ? 'seagreen' : err <= TOL2 ? 'darkorange' : 'firebrick');
  rect(x, y, Math.max(1, sx(err) - x), 12);
  stroke('black');
  strokeWeight(2);
  line(sx(TOL1), y - 4, sx(TOL1), y + 16);
  strokeWeight(1);
  drawingContext.setLineDash([3, 3]);
  line(sx(TOL2), y - 4, sx(TOL2), y + 16);
  drawingContext.setLineDash([]);
  noStroke();
  fill('black');
  textSize(12);
  textAlign(CENTER, TOP);
  text('2%', sx(TOL1), y + 18);
  text('5%', sx(TOL2), y + 18);
  textAlign(RIGHT, TOP);
  text('16%', x + w, y + 18);
  textAlign(LEFT, TOP);
  text('0', x, y + 18);
}

// A 1.00 m pendulum released at the case's amplitude, angle drawn true
function drawPendulum(c, x, y, w, h) {
  const px = x + w / 2, py = y + 16;
  const Lp = Math.min(h - 36, w / 2 - 14);
  const t = c.x * Math.PI / 180;
  stroke('gray');
  strokeWeight(1);
  drawingContext.setLineDash([3, 3]);
  line(px, py, px, py + Lp + 8);
  // the mirror position at the other end of the swing
  line(px, py, px - Lp * Math.sin(t), py + Lp * Math.cos(t));
  drawingContext.setLineDash([]);
  noFill();
  stroke('darkorange');
  arc(px, py, Lp * 0.7, Lp * 0.7, HALF_PI - t, HALF_PI);
  stroke('dimgray');
  strokeWeight(2);
  line(px, py, px + Lp * Math.sin(t), py + Lp * Math.cos(t));
  fill('steelblue');
  noStroke();
  circle(px + Lp * Math.sin(t), py + Lp * Math.cos(t), 14);
  fill('black');
  rect(px - 14, py - 4, 28, 4);
  textSize(13);
  fill('darkorange');
  textAlign(LEFT, TOP);
  text(c.x + '°', px + 4, py + Lp * 0.38);
  fill('dimgray');
  textAlign(CENTER, BOTTOM);
  text('L = 1.00 m', px, y + h - 4);
  textAlign(LEFT, TOP);
}

// Altitude on a 0 to 400 km scale above Earth's surface
function drawAltitude(c, x, y, w, h) {
  const base = y + h - 32, top = y + 14;
  const ax = x + 46;
  const sy = km => base - (base - top) * km / 400;
  fill('lightgreen');
  stroke('seagreen');
  rect(x + 6, base + 6, w - 12, 8);
  stroke('gray');
  line(ax, base, ax, top);
  noStroke();
  fill('dimgray');
  textSize(12);
  textAlign(RIGHT, CENTER);
  for (const km of [0, 100, 200, 300, 400]) {
    stroke('gray');
    line(ax - 3, sy(km), ax + 3, sy(km));
    noStroke();
    text(km + ' km', ax - 6, sy(km));
  }
  fill('royalblue');
  circle(ax + 24, sy(c.x), 12);
  textAlign(LEFT, CENTER);
  textSize(13);
  const lab = 'h = ' + c.x + ' km';
  text(lab, Math.min(ax + 34, x + w - 4 - textWidth(lab)), sy(c.x) + (c.x >= 300 ? 14 : -14));
  fill('seagreen');
  textAlign(CENTER, TOP);
  textSize(12);
  text('Earth\'s surface', x + w / 2, base + 15);
  textAlign(LEFT, TOP);
}

// ---------- Part 2: which verdicts change at 5% ----------

function drawPart2(w, narrow) {
  let y = drawHeader('Part 2 · Tolerance 5%', 'Part 1: ' + countPart1() + ' of 12', 42);
  y = drawBox([{ t: 'Now the tolerance is relaxed from 2% to 5%. Tick the boxes below for every case whose verdict ' +
    'changes, then press Commit. One attempt.', size: narrow ? 13 : 15, color: 'black' }], margin, y, w) + 6;
  if (message) {
    noStroke();
    fill('firebrick');
    textStyle(BOLD);
    textSize(14);
    text(message, margin, y);
    textStyle(NORMAL);
    y += 20;
  }
  const rowH = narrow ? 18 : 19;
  const h = 26 + CASES.length * rowH + 6;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(margin, y, w, h, 6);
  const cols = narrow ? [8, 34, 200, 286] : [12, 50, 280, 420];
  const heads = ['#', 'Model and case', 'Percent error', 'At 2%'];
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(narrow ? 13 : 14);
  heads.forEach((hd, k) => text(narrow && k === 2 ? 'Error' : hd, margin + cols[k], y + 7));
  textStyle(NORMAL);
  CASES.forEach((c, i) => {
    const ry = y + 26 + i * rowH;
    if (boxes[i].checked()) {
      fill('lightyellow');
      rect(margin + 2, ry - 2, w - 4, rowH);
    }
    fill('black');
    text(String(i + 1), margin + cols[0], ry);
    text(shortName(c), margin + cols[1], ry);
    text(c.err.toFixed(2) + '%', margin + cols[2], ry);
    fill(c.valid2 ? 'seagreen' : 'firebrick');
    text(c.valid2 ? 'Valid' : 'Not valid', margin + cols[3], ry);
  });
  contentBottom = y + h;
}

// ---------- after Part 2: both error curves on one set of axes ----------

function drawCurves(w, narrow) {
  const right = sameSet(part2, CHANGES);
  let y = drawHeader('Error curves', 'Part 2: ' + (right ? 'right' : 'not right'), 42);
  const chosen = part2.length ? part2.map(i => i + 1).join(', ') : 'none';
  textSize(narrow ? 13 : 14);
  y = drawParas([{ t: (right ? 'Correct: ' : 'Not quite: you ticked ' + chosen + '. ') + 'Cases 5 and 11 change. ' +
    'They are not valid at 2% but valid at 5%; every other verdict stays the same.', color: right ? 'seagreen' : 'chocolate',
    bold: true }], margin, y, w, (narrow ? 13 : 14) + 4) + 6;

  const ch = drawHeight - y - 8;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(margin, y, w, ch, 6);
  const left = margin + 44, rgt = margin + w - 14;
  const top = y + 44, bot = y + ch - 62;
  const ymax = 16;
  const Y = e => bot - (bot - top) * e / ymax;
  const XA = a => left + (rgt - left) * a / 90;      // bottom axis: amplitude in degrees
  const XH = hk => left + (rgt - left) * hk / 400;   // top axis: altitude in km
  // grid and percent axis
  textSize(12);
  for (let e = 0; e <= ymax; e += 4) {
    stroke('gainsboro');
    line(left, Y(e), rgt, Y(e));
    noStroke();
    fill('dimgray');
    textAlign(RIGHT, CENTER);
    text(e + '%', left - 4, Y(e));
  }
  // tolerance lines
  stroke('black');
  strokeWeight(1.5);
  line(left, Y(TOL1), rgt, Y(TOL1));
  drawingContext.setLineDash([5, 4]);
  line(left, Y(TOL2), rgt, Y(TOL2));
  drawingContext.setLineDash([]);
  strokeWeight(1);
  noStroke();
  fill('black');
  textAlign(LEFT, BOTTOM);
  text('2% tolerance', left + 4, Y(TOL1) - 1);
  text('5% tolerance', left + 4, Y(TOL2) - 1);
  // axes
  stroke('gray');
  line(left, bot, rgt, bot);
  line(left, top, rgt, top);
  line(left, top, left, bot);
  noStroke();
  textAlign(CENTER, TOP);
  fill('darkorange');
  for (let a = narrow ? 30 : 15; a <= 90; a += narrow ? 30 : 15) text(a + '°', XA(a), bot + 3);
  text('Pendulum amplitude (bottom axis)', (left + rgt) / 2, bot + 18);
  fill('royalblue');
  textAlign(CENTER, BOTTOM);
  for (let hk = 100; hk <= 400; hk += 100) text(hk + ' km', XH(hk), top - 3);
  text('Altitude for constant g (top axis)', (left + rgt) / 2, top - 17);
  // curves
  noFill();
  strokeWeight(2.5);
  stroke('darkorange');
  beginShape();
  for (let a = 0; a <= 90; a += 1) vertex(XA(a), Y(pendulumError(a)));
  endShape();
  stroke('royalblue');
  beginShape();
  for (let hk = 0; hk <= 400; hk += 4) vertex(XH(hk), Y(gravityError(hk)));
  endShape();
  strokeWeight(1);
  // the twelve cases as dots; the two that change are labeled
  CASES.forEach((c, i) => {
    const px = c.model === 1 ? XA(c.x) : XH(c.x);
    noStroke();
    fill(c.model === 1 ? 'darkorange' : 'royalblue');
    circle(px, Y(c.err), CHANGES.includes(i) ? 10 : 7);
    if (CHANGES.includes(i)) {
      fill('black');
      textAlign(LEFT, BOTTOM);
      text(String(i + 1), px + 6, Y(c.err) - 2);
    }
  });
  // where each curve crosses the tolerances
  fill('black');
  textAlign(LEFT, TOP);
  textSize(narrow ? 12 : 13);
  const lines = ['Valid at 2%: pendulum up to about ' + LIMITS.amp2.toFixed(0) + '°, constant g up to about ' +
    LIMITS.alt2.toFixed(0) + ' km. At 5%: up to about ' + LIMITS.amp5.toFixed(0) + '° and ' + LIMITS.alt5.toFixed(0) + ' km.'];
  wrapText(lines[0], margin + 10, bot + 34, w - 20, narrow ? 15 : 16);
  textAlign(LEFT, TOP);
  contentBottom = y + ch;
}

// ---------- interaction ----------

function choose(v) {
  if (phase !== 'part1' || marks[pos]) return;
  pending = v;
  message = '';
  refresh();
}

function commit() {
  if (phase === 'part1') {
    if (marks[pos]) return;
    if (!pending) message = 'Choose Valid or Not valid first.';
    else { marks[pos] = pending; message = ''; }
  } else if (phase === 'part2') {
    part2 = boxes.map((b, i) => b.checked() ? i : -1).filter(i => i >= 0);
    phase = 'curves';
    message = '';
  }
  refresh();
}

function nextCase() {
  if (pos < CASES.length - 1) {
    pos++;
    pending = null;
  } else {
    phase = 'part2';
  }
  message = '';
  refresh();
}

function restart() {
  phase = 'part1';
  pos = 0;
  marks = [];
  pending = null;
  part2 = null;
  message = '';
  boxes.forEach(b => { b.elt.querySelector('input').checked = false; });
  refresh();
}

function isRight(i) {
  return marks[i] !== undefined && (marks[i] === 'Valid') === CASES[i].valid2;
}

function countPart1() {
  let n = 0;
  for (let i = 0; i < CASES.length; i++) if (isRight(i)) n++;
  return n;
}

function sameSet(a, b) {
  return a.length === b.length && a.every(v => b.includes(v));
}

function showSummary() {
  const n = countPart1();
  const p2 = sameSet(part2, CHANGES);
  let content = '<p style="font-size:19px"><b>Right: ' + n + ' of 12</b> in Part 1. Part 2: <b>' +
    (p2 ? 'right' : 'not right') + '</b>.</p>';
  if (n >= MASTERY && p2) {
    content += '<p><b>✓ Mastery reached</b> (at least 10 of 12 in Part 1 and Part 2 right).</p>';
  } else {
    content += '<p><b>Compare each percent error with the tolerance and try again.</b> Mastery is at least 10 of 12 ' +
      'in Part 1 and Part 2 right. Press <b>Try again</b> to restart at case 1.</p>';
  }
  const missed = CASES.map((c, i) => [c, i]).filter(([c, i]) => !isRight(i));
  if (missed.length) {
    content += '<p><b>Part 1 cases you missed</b></p><ul>' + missed.map(([c, i]) => '<li><b>Case ' + (i + 1) + ' (' +
      shortName(c) + '):</b> you marked ' + marks[i] + '. The percent error is ' + c.err.toFixed(2) + '%, so it is ' +
      (c.valid2 ? 'Valid' : 'Not valid') + ' at 2%. ' + c.why + '</li>').join('') + '</ul>';
  } else {
    content += '<p>Every Part 1 case was right.</p>';
  }
  content += '<p><b>Part 2:</b> you ticked ' + (part2.length ? part2.map(i => i + 1).join(', ') : 'none') +
    '. The verdict changes for cases 5 and 11 (3.84% and 3.16%), which are above 2% but at most 5%.</p>';
  content += '<p style="color:dimgray">Reference periods come from the arithmetic-geometric mean for an ideal ' +
    'pendulum, and reference values of g from the inverse-square formula with R = 6371 km, an approximate Earth ' +
    'radius. Both are computed values, not measurements.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const p1 = phase === 'part1';
  const answered = p1 && marks[pos] !== undefined;
  [validButton, notValidButton].forEach(button => {
    show(button, p1);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const v = button.html();
    const chosen = answered ? marks[pos] === v : pending === v;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    button.style('color', chosen ? 'black' : '');
  });
  boxes.forEach(b => show(b, phase === 'part2'));
  show(commitButton, (p1 && !answered) || phase === 'part2');
  show(nextButton, answered);
  nextButton.html(pos < CASES.length - 1 ? 'Next case' : 'Go to Part 2');
  show(summaryButton, phase === 'curves');
  show(curvesButton, phase === 'summary');
  show(retryButton, phase === 'summary');
  show(summaryPanel, phase === 'summary');
  if (resetScroll && phase === 'summary') {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y = drawHeight + 8;
  if (phase === 'part1') {
    flowElements([validButton, notValidButton, marks[pos] !== undefined ? nextButton : commitButton], 10, y);
  } else if (phase === 'part2') {
    flowElements(boxes.concat([commitButton]), 10, y);
  } else if (phase === 'curves') {
    summaryButton.position(10, y);
  } else {
    flowElements([retryButton, curvesButton], 10, y);
  }
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place controls left to right, wrapping to a new row when needed
function flowElements(elements, x, y) {
  let cx = x;
  for (const el of elements) {
    const w = el.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 38;
    }
    el.position(cx, y + (el.elt.tagName === 'BUTTON' ? 0 : 5));
    cx += w + (el.elt.tagName === 'BUTTON' ? 8 : 12);
  }
  return y + 38;
}

// ---------- shared drawing ----------

function drawHeader(left, right, y) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(canvasWidth < 520 ? 14 : 16);
  text(left, margin, y);
  textAlign(RIGHT, TOP);
  text(right, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  return y + 24;
}

// A box of wrapped parts, each with its own size, color, and weight
function drawBox(parts, x, y, w) {
  const inner = w - 24;
  let h = 14;
  for (const p of parts) {
    textSize(p.size);
    textStyle(p.bold ? BOLD : NORMAL);
    h += splitLines(p.t, inner).length * (p.size + 4) + 3;
  }
  textStyle(NORMAL);
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  let ty = y + 8;
  for (const p of parts) {
    textSize(p.size);
    textStyle(p.bold ? BOLD : NORMAL);
    fill(p.color);
    ty = wrapText(p.t, x + 12, ty, inner, p.size + 4) + 3;
  }
  textStyle(NORMAL);
  return y + h;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 24) return;   // ignore the last margin
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text('Scroll the summary to see more.', 10, drawHeight + 60);
}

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

function wrapText(str, x, y, w, lineHeight) {
  noStroke();
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  return y;
}

function measureParas(paras, w, lead) {
  let h = 0;
  for (const p of paras) {
    textStyle(p.bold ? BOLD : NORMAL);
    h += splitLines(p.t, w).length * lead + 4;
  }
  textStyle(NORMAL);
  return h - 4;
}

function drawParas(paras, x, y, w, lead) {
  const h = measureParas(paras, w - 24, lead) + 14;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 8);
  let ty = y + 8;
  for (const p of paras) {
    textStyle(p.bold ? BOLD : NORMAL);
    fill(p.color);
    ty = wrapText(p.t, x + 12, ty, w - 24, lead) + 4;
  }
  textStyle(NORMAL);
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
