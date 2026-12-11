// Energy Ledger Explorer - p5.js MicroSim
// CANVAS_HEIGHT: 625
// Learning objective: calculate the work done by each force on a sliding sled, its final speed, and the
// mechanical power and efficiency of a lifting servo for six cases, each within 2% of the model value,
// and state whether a claimed efficiency is physically possible.

let canvasWidth = 400;
let drawHeight = 505;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const G = 9.81;          // m/s²
const M_SLED = 0.50;     // kg
const D = 0.50;          // m, the sled slides this far from rest
const M_POD = 0.050;     // kg
const REL_TOL = 0.02;    // a value is right within 2% of the model value
const ETA_TOL = 1.0;     // an efficiency is right within 1 percentage point
const MASTERY = 5;       // of 6 cases correct on the first attempt

// The six cases in fixed order. Model values come from solve(), not from this table.
const CASES = [
  { part: 1, F: 2.0, theta: 30, mu: 0.30,
    feedback: 'The pull\'s x part, 1.732 N, acts over 0.50 m. N = 3.905 N, so friction is 1.1715 N and does ' +
      '−0.586 J. Weight and normal force do no work. v = √(2 × 0.280 / 0.50) = 1.06 m/s.' },
  { part: 1, F: 2.0, theta: 0, mu: 0.30,
    feedback: 'The string is horizontal, so N = 4.905 N and friction is 1.4715 N: −0.736 J. ' +
      'v = √(2 × 0.264 / 0.50) = 1.03 m/s.' },
  { part: 1, F: 3.0, theta: 30, mu: 0.50,
    feedback: 'N = 4.905 − 1.50 = 3.405 N, so friction is 1.7025 N: −0.851 J. v = √(2 × 0.448 / 0.50) = 1.34 m/s.' },
  { part: 2, h: 0.10, t: 0.50, V: 5.0, I: 0.10,
    feedback: 'P out = m g h / t = 0.4905 × 0.10 / 0.50. P in = V × I = 0.50 W. Efficiency = 0.0981 / 0.50.' },
  { part: 2, h: 0.10, t: 0.25, V: 5.0, I: 0.14,
    feedback: 'The same work in half the time doubles the output power to 0.196 W. P in = 5.0 × 0.14 = 0.70 W. ' +
      'Efficiency = 0.196 / 0.70.' },
  { part: 2, h: 0.10, t: 0.50, V: 5.0, I: 0.01, verdict: true,
    feedback: 'The output power exceeds the input power, so the efficiency is above 100%. That breaks ' +
      'conservation of energy, so the reading or the setup is wrong.' }
];

// The rules from the specification
function solve(c) {
  if (c.part === 1) {
    const r = c.theta * Math.PI / 180;
    const N = M_SLED * G - c.F * Math.sin(r);
    const f = c.mu * N;
    const wPull = c.F * Math.cos(r) * D;
    const wFric = -f * D;
    const net = wPull + wFric;
    return { N: N, f: f, values: [wPull, wFric, net, Math.sqrt(2 * net / M_SLED)] };
  }
  const pOut = M_POD * G * c.h / c.t;
  const pIn = c.V * c.I;
  return { values: [pOut, pIn, 100 * pOut / pIn], impossible: pOut > pIn };
}

for (const c of CASES) c.sol = solve(c);

const FIELDS = {
  1: [['Pull work', 'J', 'Work done by the pull in joules', 3], ['Friction work', 'J', 'Work done by friction in joules, with its sign', 3],
    ['Net work', 'J', 'Net work in joules', 3], ['Speed v', 'm/s', 'Final speed in meters per second', 2]],
  2: [['P out', 'W', 'Mechanical output power in watts', 3], ['P in', 'W', 'Electrical input power in watts', 2],
    ['Efficiency', '%', 'Efficiency in percent', 1]]
};
const NO_VERDICT = 'Verdict';

let mode = 'case';       // 'case' or 'summary'
let cIndex = 0;
let attempts = CASES.map(() => []);   // per case: list of { values, raw, ok, verdict }
let status = [];         // per case: 'first', 'second' or 'missed'
let message = '';
let resetScroll = false;
let fieldSpots = [];

let inputs = [];
let verdictSelect, checkButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (let k = 0; k < 4; k++) {
    const input = createInput('');
    input.parent(document.querySelector('main'));
    input.attribute('inputmode', 'decimal');
    input.style('font-size', '15px');
    input.style('height', '24px');
    input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    inputs.push(input);
  }
  verdictSelect = createSelect();
  verdictSelect.parent(document.querySelector('main'));
  verdictSelect.attribute('aria-label', 'Is this efficiency possible?');
  verdictSelect.style('font-size', '15px');
  verdictSelect.style('height', '30px');
  for (const v of [NO_VERDICT, 'Possible', 'Impossible']) verdictSelect.option(v);
  verdictSelect.changed(() => { message = ''; redraw(); });
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next case', nextCase);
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
  describe('Six cases. In cases 1 to 3 a 0.50 kg sled is pulled 0.50 m from rest along a level bench; type the ' +
    'work done by the pull and by friction, the net work, and the final speed. In cases 4 to 6 a servo lifts ' +
    'a 0.050 kg pod 0.10 m; type the output power, the input power, and the efficiency, and in case 6 judge ' +
    'whether the efficiency is possible. Press Check to see an energy or power ledger drawn as bars.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 8px');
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
  text('Energy Ledger Explorer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (mode === 'summary') {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 13 : 15;
  const lead = small + 4;
  const c = CASES[cIndex];

  let y = drawHeader('Case ' + (cIndex + 1) + ' of 6 · Part ' + c.part,
    'First-attempt correct: ' + firstCount() + ' of 6', 42);
  y = drawBox(givenText(c), c.part === 1 ? 'Where does the pull\'s energy go?' :
    'Where does the servo\'s electrical power go?', noteText(c), margin, y, w, narrow ? 14 : 15, narrow ? 13 : 14) + 6;

  // the scene and the ledger: side by side when wide, stacked when narrow
  const done = status[cIndex] !== undefined;
  const tries = attempts[cIndex];
  const ledger = done ? { kind: 'model', v: c.sol.values } :
    (tries.length ? { kind: 'yours', v: tries[tries.length - 1].values } : null);
  if (narrow) {
    drawScene(c, margin, y, w, 68, done);
    y += 68 + 4;
    drawLedger(c, ledger, margin, y, w, 120);
    y += 120 + 6;
  } else {
    const sw = Math.round(w * 0.40);
    drawScene(c, margin, y, sw, 160, done);
    drawLedger(c, ledger, margin + sw + 8, y, w - sw - 8, 160);
    y += 160 + 6;
  }

  textSize(small);
  y = drawParas(feedbackParas(c, narrow), margin, y, w, lead);
  contentBottom = y;
  drawFieldLabels();
}

function givenText(c) {
  if (c.part === 1) {
    return 'Pull F = ' + c.F.toFixed(1) + ' N at θ = ' + c.theta + '° above +x, μ = ' + c.mu.toFixed(2) +
      '. The 0.50 kg sled (g = 9.81 m/s²) slides 0.50 m from rest along a level bench.';
  }
  return 'A servo lifts the 0.050 kg pod ' + c.h.toFixed(2) + ' m in ' + c.t.toFixed(2) + ' s. The supply reads ' +
    c.V.toFixed(1) + ' V at ' + c.I.toFixed(2) + ' A (illustrative readings).';
}

function noteText(c) {
  if (c.part === 1) return 'Work in J (friction work with its sign), speed in m/s. Each within 2%.';
  return 'Powers in W within 2%, efficiency in % within 1 point.' + (c.verdict ? ' Also judge: is it possible?' : '');
}

// ---------- scene ----------

function drawScene(c, x, y, w, h, done) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 6);
  if (c.part === 1) drawSledScene(c, x, y, w, h, done);
  else drawLiftScene(c, x, y, w, h, done);
}

function drawSledScene(c, x, y, w, h, done) {
  const narrow = h < 100;
  const benchY = y + h - 26;
  const boxW = 40, boxH = narrow ? 18 : 20;
  const x0 = x + 12 + boxW / 2;                     // sled center at the start
  const pxPerM = (w - 24 - boxW - 40) / D;          // leaves room for the pull arrow at the end
  const s = 12;                                     // pixels per newton for the arrows
  // bench with 0.1 m ticks
  fill('burlywood');
  stroke('peru');
  rect(x + 6, benchY, w - 12, 7);
  stroke('saddlebrown');
  for (let k = 0; k <= 5; k++) line(x0 + k * 0.1 * pxPerM, benchY, x0 + k * 0.1 * pxPerM, benchY + 7);
  noStroke();
  fill('dimgray');
  textSize(12);
  textAlign(LEFT, TOP);
  text('0', x0 - 3, benchY + 9);
  textAlign(RIGHT, TOP);
  text('0.50 m', x0 + D * pxPerM + 4, benchY + 9);
  textAlign(LEFT, TOP);

  const cx = done ? x0 + D * pxPerM : x0;
  if (done) {   // ghost at the start
    noFill();
    stroke('lightsteelblue');
    drawingContext.setLineDash([4, 3]);
    rect(x0 - boxW / 2, benchY - boxH, boxW, boxH, 3);
    drawingContext.setLineDash([]);
  }
  fill('lightsteelblue');
  stroke('steelblue');
  strokeWeight(1.5);
  rect(cx - boxW / 2, benchY - boxH, boxW, boxH, 3);
  // pull, to scale
  const r = c.theta * Math.PI / 180;
  const ax = cx + boxW / 2, ay = benchY - boxH / 2;
  arrow(ax, ay, ax + c.F * Math.cos(r) * s, ay - c.F * Math.sin(r) * s, 'darkorange');
  if (done) {
    // friction, to the same scale
    arrow(cx - boxW / 2, benchY - 3, cx - boxW / 2 - c.sol.f * s, benchY - 3, 'seagreen');
    noStroke();
    fill('seagreen');
    textSize(13);
    textAlign(RIGHT, TOP);
    text('f = ' + c.sol.f.toFixed(2) + ' N', cx - boxW / 2 - c.sol.f * s - 4, benchY - (narrow ? 17 : 20));
  }
  // one text line at the top, on the side away from the sled
  noStroke();
  textSize(13);
  const pull = 'F = ' + c.F.toFixed(1) + ' N at ' + c.theta + '°';
  const state = done ? 'v = ' + c.sol.values[3].toFixed(2) + ' m/s after 0.50 m' : 'at rest';
  if (narrow) {
    const str = state + ' · ' + pull;
    fill('black');
    textAlign(done ? LEFT : RIGHT, TOP);
    text(str, done ? x + 8 : x + w - 8, y + 5);
  } else {
    fill('black');
    textAlign(LEFT, TOP);
    text(state, x + 8, y + 8);
    fill('darkorange');
    textAlign(RIGHT, TOP);
    text(pull, x + w - 8, y + 8);
  }
  textAlign(LEFT, TOP);
}

function drawLiftScene(c, x, y, w, h, done) {
  const narrow = h < 100;
  // pod lifted through h, drawn to a vertical scale that fits the panel
  const ps = narrow ? 12 : 16;                      // pod size in pixels
  const bottom = y + h - 8;
  const lift = h - 18 - ps;                         // pixels for c.h
  const px = x + (narrow ? 30 : w * 0.22);
  stroke('silver');
  strokeWeight(1);
  line(px - 24, bottom, px + 24, bottom);
  // start (dashed) and end (solid) positions
  noFill();
  stroke('steelblue');
  drawingContext.setLineDash([4, 3]);
  rect(px - ps / 2, bottom - ps, ps, ps, 3);
  drawingContext.setLineDash([]);
  fill('lightsteelblue');
  stroke('steelblue');
  strokeWeight(1.5);
  rect(px - ps / 2, bottom - ps - lift, ps, ps, 3);
  // the lift height, from the start position to the end position
  arrow(px + ps / 2 + 8, bottom - ps / 2, px + ps / 2 + 8, bottom - ps / 2 - lift, 'dimgray');
  noStroke();
  fill('black');
  textSize(13);
  textAlign(LEFT, CENTER);
  const mid = bottom - ps / 2 - lift / 2;
  text('h = ' + c.h.toFixed(2) + ' m', px + ps / 2 + 16, mid - 9);
  text('in t = ' + c.t.toFixed(2) + ' s', px + ps / 2 + 16, mid + 9);
  // the supply reading, at the right
  textAlign(RIGHT, TOP);
  const sy = narrow ? y + 12 : y + h - 44;
  fill('black');
  text('Supply ' + c.V.toFixed(1) + ' V, ' + c.I.toFixed(2) + ' A', x + w - 8, sy);
  fill('dimgray');
  text('(illustrative)', x + w - 8, sy + 17);
  textAlign(LEFT, TOP);
}

// ---------- ledger ----------

// Bars for the work (part 1) or power (part 2) that goes in and where it ends up
function drawLedger(c, ledger, x, y, w, h) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(14);
  const narrow = w < 330;
  const title = c.part === 1 ? 'Energy ledger (J)' : 'Power ledger (W)';
  text(title + (ledger ? (ledger.kind === 'model' ? ': model' : ': from your values') : ''), x + 8, y + 7);
  textStyle(NORMAL);
  const labW = narrow ? 78 : 92;
  const bx = x + 8 + labW, bw = w - 16 - labW;
  const row1 = y + 30, row2 = y + 58, bh = 20;
  textSize(13);
  fill('black');
  textAlign(LEFT, CENTER);
  text(c.part === 1 ? 'Pull in' : 'P in', x + 8, row1 + bh / 2);
  text(c.part === 1 ? 'KE + heat' : 'P out + loss', x + 8, row2 + bh / 2);
  textAlign(LEFT, TOP);
  if (!ledger) {
    noFill();
    stroke('silver');
    drawingContext.setLineDash([4, 3]);
    rect(bx, row1, bw, bh);
    rect(bx, row2, bw, bh);
    drawingContext.setLineDash([]);
    noStroke();
    fill('dimgray');
    textSize(13);
    wrapText('Empty until you press Check.', x + 8, row2 + bh + 10, w - 16, 16);
    return;
  }

  const v = ledger.v;
  let inVal, outA, outB, dec;
  if (c.part === 1) {
    inVal = v[0];
    outA = 0.5 * M_SLED * v[3] * v[3];           // kinetic energy at the end
    outB = Math.abs(v[1]);                        // thermal energy = size of the friction work
    dec = 3;
  } else {
    inVal = v[1];
    outA = v[0];
    outB = inVal - outA;                          // losses, negative if P out > P in
    dec = 3;
  }
  const top = Math.max(Math.abs(inVal), outA + Math.max(outB, 0), outA, 1e-9);
  const sc = bw / top;
  // row 1: what goes in
  fill('darkorange');
  noStroke();
  rect(bx, row1, Math.max(0, inVal) * sc, bh);
  // row 2: where it ends up
  fill('steelblue');
  rect(bx, row2, Math.max(0, outA) * sc, bh);
  if (outB >= 0) {
    fill('indianred');
    rect(bx + Math.max(0, outA) * sc, row2, outB * sc, bh);
  } else {
    // output larger than input: mark the excess beyond the input bar
    noFill();
    stroke('crimson');
    strokeWeight(2);
    drawingContext.setLineDash([4, 3]);
    rect(bx + Math.max(0, inVal) * sc, row2 - 3, (outA - Math.max(0, inVal)) * sc, bh + 6);
    drawingContext.setLineDash([]);
    strokeWeight(1);
  }
  // names inside the bar segments when they fit
  noStroke();
  textSize(12);
  textAlign(LEFT, CENTER);
  const tag = (str, x0, wSeg, yRow) => {
    if (wSeg > textWidth(str) + 8) {
      fill('white');
      text(str, x0 + 4, yRow + bh / 2);
    }
  };
  tag(c.part === 1 ? 'pull' : 'in', bx, Math.max(0, inVal) * sc, row1);
  tag(c.part === 1 ? 'KE' : 'out', bx, Math.max(0, outA) * sc, row2);
  if (outB > 0) tag(c.part === 1 ? 'heat' : 'loss', bx + Math.max(0, outA) * sc, outB * sc, row2);
  textAlign(LEFT, TOP);
  textSize(13);
  const f = val => fmt(val, dec);
  let lines;
  if (c.part === 1) {
    const balance = Math.abs(inVal - (outA + outB)) <= 0.02 * Math.max(Math.abs(inVal), 1e-9);
    lines = [{ t: 'pull ' + f(inVal) + (balance ? ' = ' : ' vs ') + 'KE ' + f(outA) + ' + heat ' + f(outB) + ' (J)',
      col: 'black' },
      { t: balance ? '✓ Balances. Weight and normal force do 0 J.' : '✗ Does not balance (KE from your v).',
        col: balance ? 'seagreen' : 'chocolate' }];
  } else if (outB < 0) {
    lines = [{ t: 'P out ' + sig(outA) + ' W > P in ' + sig(inVal) + ' W', col: 'black' },
      { t: '✗ Loss would be ' + sig(outB) + ' W: impossible.', col: 'crimson' }];
  } else {
    lines = [{ t: 'in ' + sig(inVal) + ' = out ' + sig(outA) + ' + loss ' + sig(outB) + ' (W)', col: 'black' },
      { t: 'The loss leaves as heat in the motor and gears.', col: 'dimgray' }];
  }
  let ty = row2 + bh + 7;
  for (const ln of lines) {
    fill(ln.col);
    ty = wrapText(ln.t, x + 8, ty, w - 16, 16);
  }
}

// ---------- feedback ----------

function feedbackParas(c, narrow) {
  const tries = attempts[cIndex];
  const st = status[cIndex];
  const paras = [];
  if (message) paras.push({ t: message, color: 'firebrick' });
  if (tries.length === 0) {
    if (!message) paras.push({ t: c.part === 1 ?
      'Find the work done by each force over 0.50 m, add them for the net work, and use the net work to get the ' +
      'speed. Type four values below and press Check.' :
      'Find the mechanical power the pod gains and the electrical power the servo draws, then their ratio. ' +
      'Type the values below' + (c.verdict ? ', choose a verdict,' : '') + ' and press Check.', color: 'black' });
    return paras;
  }
  const last = tries[tries.length - 1];
  const fields = FIELDS[c.part];
  const marks = fields.map(([n, u], k) => n + ' ' + last.raw[k] + ' ' + u + (last.ok[k] ? ' ✓' : ' ✗'));
  if (c.verdict) marks.push(last.verdict + (last.verdictOk ? ' ✓' : ' ✗'));
  if (!narrow) {
    paras.push({ t: (tries.length === 1 ? 'Your values: ' : 'Your second try: ') + marks.join(', '), color: 'black' });
  }
  if (st === 'first' || st === 'second') {
    paras.push({ t: '✓ Correct' + (st === 'second' ? ' on the second try' : '') + '. Model values: ' +
      modelText(c) + '.', color: 'seagreen', bold: true });
  } else if (st === 'missed') {
    paras.push({ t: '✗ Missed. Model values: ' + modelText(c) + '.', color: 'chocolate', bold: true });
    paras.push({ t: c.feedback, color: 'black' });
  } else {
    paras.push({ t: '✗ Not yet. ' + c.feedback, color: 'chocolate' });
    const hint = diagnose(c, last);
    if (hint) paras.push({ t: hint, color: 'black' });
    else if (!narrow) paras.push({ t: 'Fix your values and press Check once more.', color: 'dimgray' });
  }
  return paras;
}

// Hints for the misconceptions the spec names
function diagnose(c, last) {
  const v = last.values;
  const near = (a, b) => Math.abs(a - b) <= REL_TOL * Math.abs(b) + 1e-12;
  if (c.part === 1) {
    const r = c.theta * Math.PI / 180;
    if (near(v[1], -c.sol.values[1])) return 'Friction opposes the motion, so its work is negative.';
    if (c.theta > 0 && near(v[0], c.F * D)) return 'Only the part of the pull along the motion does work: F cos θ × 0.50 m.';
    if (c.theta > 0 && near(Math.abs(v[1]), c.mu * M_SLED * G * D)) {
      return 'That friction uses N = m g. The string lifts F sin θ = ' + (c.F * Math.sin(r)).toFixed(3) + ' N, so N is smaller.';
    }
    if (near(v[3], Math.sqrt(2 * c.sol.values[0] / M_SLED))) return 'That speed ignores friction. Use the net work, not the pull\'s work.';
    if (near(v[3], Math.sqrt(c.sol.values[2] / M_SLED))) return 'KE = ½ m v², so v = √(2 × net work / m).';
    return null;
  }
  if (near(v[0], M_POD * G * c.h)) return 'That is the work in joules. Power is the work divided by the time.';
  if (near(v[2], c.sol.values[2] / 100)) return 'That looks like a fraction. Type the efficiency as a percentage.';
  if (c.verdict && last.verdict === 'Possible') {
    return 'An efficiency above 100% would mean the servo puts out more power than it draws.';
  }
  return null;
}

function modelText(c) {
  const v = c.sol.values;
  if (c.part === 1) {
    return 'pull ' + fmt(v[0], 3, true) + ' J, friction ' + fmt(v[1], 3, true) + ' J, net ' + fmt(v[2], 3, true) +
      ' J, v = ' + v[3].toFixed(2) + ' m/s';
  }
  return 'P out ' + v[0].toPrecision(3) + ' W, P in ' + v[1].toPrecision(2) + ' W, efficiency ' + v[2].toFixed(1) +
    '%' + (c.verdict ? ', ' + (c.sol.impossible ? 'Impossible' : 'Possible') : '');
}

// ---------- interaction ----------

function readNumber(raw) {
  const s = String(raw).trim().replace(/−/g, '-').replace(',', '.');
  const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
  return m ? { raw: m[0].replace('-', '−'), value: Number(m[0]) } : null;
}

function check() {
  if (mode !== 'case' || status[cIndex]) return;
  const c = CASES[cIndex];
  const fields = FIELDS[c.part];
  const nums = [];
  for (let k = 0; k < fields.length; k++) {
    const n = readNumber(inputs[k].value());
    if (!n) {
      message = String(inputs[k].value()).trim() === '' ? 'Fill in every box before you check. ' +
        fields[k][0] + ' is empty.' : fields[k][0] + ' is not a number. Type a number such as 0.25.';
      refresh();
      return;
    }
    nums.push(n);
  }
  let verdict = null;
  if (c.verdict) {
    verdict = verdictSelect.value();
    if (verdict === NO_VERDICT) {
      message = 'Choose a verdict, Possible or Impossible, before you check.';
      refresh();
      return;
    }
  }
  message = '';
  const model = c.sol.values;
  const values = nums.map(n => n.value);
  const ok = values.map((v, k) => {
    if (c.part === 2 && k === 2) return Math.abs(v - model[k]) <= ETA_TOL + 1e-9;
    return Math.abs(v - model[k]) <= REL_TOL * Math.abs(model[k]) + 1e-9;
  });
  const verdictOk = !c.verdict || (verdict === 'Impossible') === c.sol.impossible;
  attempts[cIndex].push({ values: values, raw: nums.map(n => n.raw), ok: ok, verdict: verdict, verdictOk: verdictOk });
  if (ok.every(Boolean) && verdictOk) {
    status[cIndex] = attempts[cIndex].length === 1 ? 'first' : 'second';
  } else if (attempts[cIndex].length === 2) {
    status[cIndex] = 'missed';
  }
  refresh();
}

function startCase(i) {
  cIndex = i;
  message = '';
  inputs.forEach(input => input.value(''));
  verdictSelect.selected(NO_VERDICT);
}

function nextCase() {
  if (cIndex < CASES.length - 1) {
    startCase(cIndex + 1);
  } else {
    mode = 'summary';
    showSummary();
  }
  refresh();
}

function restart() {
  attempts = CASES.map(() => []);
  status = [];
  mode = 'case';
  startCase(0);
  refresh();
}

function firstCount() {
  return status.filter(s => s === 'first').length;
}

function showSummary() {
  const n = firstCount();
  let content = '<p style="font-size:19px"><b>First-attempt correct: ' + n + ' of 6</b></p>';
  if (n >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b> (5 or more of 6 on the first attempt).</p>';
  } else {
    content += '<p><b>Mastery not yet reached.</b> Mastery is 5 of 6 on the first attempt. Reread "Work and ' +
      'Energy", "Power", and "Efficiency" in the chapter, then press <b>Try again</b>.</p>';
  }
  const missed = CASES.map((c, i) => [c, i]).filter(([c, i]) => status[i] !== 'first');
  if (missed.length) {
    content += '<p><b>Cases not correct on the first attempt</b></p><ul>' + missed.map(([c, i]) =>
      '<li><b>Case ' + (i + 1) + ' (' + (status[i] === 'missed' ? 'missed' : 'correct on the second try') +
      '):</b> ' + givenText(c) + '<br>' + c.feedback + '<br><i>Model values:</i> ' + modelText(c) + '.</li>').join('') +
      '</ul>';
  } else {
    content += '<p>Every case was correct on the first attempt.</p>';
  }
  content += '<p style="color:dimgray">Case 1 is the chapter\'s sled example and case 4 is the chapter\'s lift; ' +
    'cases 2, 3, 5, and 6 were made for this sim. All electrical readings are illustrative.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const active = mode === 'case';
  const c = CASES[cIndex];
  const nFields = FIELDS[c.part].length;
  const done = active && status[cIndex] !== undefined;
  const last = active ? attempts[cIndex][attempts[cIndex].length - 1] : null;
  inputs.forEach((input, k) => {
    show(input, active && k < nFields);
    // the last check's result for each field: green right, pink wrong
    input.style('background', last && k < nFields ? (last.ok[k] ? 'honeydew' : 'mistyrose') : 'white');
    if (k < nFields) input.attribute('aria-label', FIELDS[c.part][k][2]);
    if (done) input.attribute('disabled', ''); else input.removeAttribute('disabled');
  });
  show(verdictSelect, active && !!c.verdict);
  verdictSelect.style('background', last && c.verdict ? (last.verdictOk ? 'honeydew' : 'mistyrose') : 'white');
  if (done) verdictSelect.attribute('disabled', ''); else verdictSelect.removeAttribute('disabled');
  show(checkButton, active && !done);
  show(nextButton, done);
  show(retryButton, mode === 'summary');
  show(summaryPanel, mode === 'summary');
  if (resetScroll && mode === 'summary') {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y1 = drawHeight + 8;
  fieldSpots = [];
  const narrow = canvasWidth < 560;
  if (mode === 'summary') {
    retryButton.position(10, y1);
  } else {
    const c = CASES[cIndex];
    const fields = FIELDS[c.part];
    nextButton.html(cIndex < CASES.length - 1 ? 'Next case' : 'Show summary');
    textSize(15);
    let x = 10;
    let y = y1;
    for (let k = 0; k < fields.length; k++) {
      inputs[k].size(narrow ? 58 : 66);
      const lw = textWidth(fields[k][0] + ' =') + 5;
      const uw = textWidth(fields[k][1]) + 4;
      const gw = lw + inputs[k].elt.offsetWidth + uw;
      if (x + gw > canvasWidth - 8 && x > 10) {
        x = 10;
        y += 38;
      }
      inputs[k].position(x + lw, y + 1);
      fieldSpots.push({ k: k, x: x, y: y + 15, ux: x + lw + inputs[k].elt.offsetWidth + 4 });
      x += gw + (narrow ? 10 : 16);
    }
    const rest = [verdictSelect, checkButton, nextButton].filter(b => b.elt.style.display !== 'none');
    for (const b of rest) {
      if (x + b.elt.offsetWidth > canvasWidth - 8 && x > 10) {
        x = 10;
        y += 38;
      }
      b.position(x, y);
      x += b.elt.offsetWidth + 8;
    }
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

function drawFieldLabels() {
  const fields = FIELDS[CASES[cIndex].part];
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  for (const spot of fieldSpots) {
    text(fields[spot.k][0] + ' =', spot.x, spot.y);
    text(fields[spot.k][1], spot.ux, spot.y);
  }
  textAlign(LEFT, TOP);
}

// ---------- shared drawing ----------

function arrow(x1, y1, x2, y2, col) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return;
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const head = Math.min(9, len * 0.6);
  stroke(col);
  strokeWeight(3);
  line(x1, y1, x2 - ux * head * 0.7, y2 - uy * head * 0.7);
  noStroke();
  fill(col);
  triangle(x2, y2, x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5,
    x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5);
  strokeWeight(1);
}

function drawHeader(left, right, y) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(canvasWidth < 520 ? 14 : 16);
  if (right && textWidth(left) + textWidth(right) + 24 > canvasWidth - 2 * margin) {
    text(left, margin, y);
    y += 20;
    text(right, margin, y);
  } else {
    text(left, margin, y);
    textAlign(RIGHT, TOP);
    text(right, canvasWidth - margin, y);
    textAlign(LEFT, TOP);
  }
  textStyle(NORMAL);
  return y + 24;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text('Scroll the summary to see more.', 10, drawHeight + 60);
}

// ---------- text helpers ----------

// Three significant figures with a true minus sign
function sig(v) {
  if (Math.abs(v) < 5e-5) return '0';
  return (v < 0 ? '−' : '') + Math.abs(v).toPrecision(3);
}

// Fixed decimals with a true minus sign; plus adds a + sign to positive values
function fmt(v, dec, plus) {
  if (Math.abs(v) < 0.5 * Math.pow(10, -dec)) return (0).toFixed(dec);
  return (v < 0 ? '−' : (plus ? '+' : '')) + Math.abs(v).toFixed(dec);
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

// The case box: givens, bold question, and a smaller note
function drawBox(given, question, note, x, y, w, size, noteSize) {
  const lead = size + 4;
  const noteLead = noteSize + 3;
  textSize(size);
  const a = splitLines(given, w - 24).length;
  textStyle(BOLD);
  const b = splitLines(question, w - 24).length;
  textStyle(NORMAL);
  textSize(noteSize);
  const n = splitLines(note, w - 24).length;
  const h = (a + b) * lead + n * noteLead + 20;
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  textSize(size);
  let ty = wrapText(given, x + 12, y + 8, w - 24, lead);
  textStyle(BOLD);
  ty = wrapText(question, x + 12, ty, w - 24, lead);
  textStyle(NORMAL);
  textSize(noteSize);
  fill('dimgray');
  wrapText(note, x + 12, ty + 4, w - 24, noteLead);
  return y + h;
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
