// Motion Interval Calculator - p5.js MicroSim
// CANVAS_HEIGHT: 645
// Learning objective: calculate displacement, distance traveled, average velocity, average speed,
// acceleration, final velocity, and distance covered for eight one-dimensional motions,
// within 2% of the model value and with the correct sign.

let canvasWidth = 400;
let drawHeight = 560;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const G = 9.81;          // m/s², used throughout the book
const MASTERY = 7;       // of 8 challenges correct on the first attempt
const REL_TOL = 0.02;    // 2% of the model value
const ZERO_TOL = 0.005;  // in the answer's unit, when the model value is 0
const X_START = 0.040;   // m, where the hand starts in every horizontal challenge
const RAIL_MAX = 0.20;   // m, right end of the drawn rail

// Each challenge: the motion as legs of constant acceleration { t: duration (s), v0 (m/s), a (m/s²) },
// starting at X_START (or at z = 0 for the vertical drop). Model values are computed from the legs.
// field kinds: 'disp' displacement, 'dist' distance (a positive length), 'vavg' average velocity,
// 'savg' average speed, 'acc' acceleration, 'vfin' final velocity.
const CHALLENGES = [
  { situation: 'The hand moves from x = 0.040 m to x = 0.190 m in 0.50 s.',
    question: 'Where does the hand end up, and what was its average velocity?',
    legs: [{ t: 0.50, v0: 0.300, a: 0 }],
    fields: [['Δx', 'disp', 'm', 3], ['v avg', 'vavg', 'm/s', 3]],
    feedback: 'Displacement is final minus initial, 0.190 − 0.040 = 0.150 m. Divide by 0.50 s to get 0.300 m/s.',
    steps: 'Δx = 0.190 m − 0.040 m = +0.150 m. v avg = Δx / Δt = 0.150 m / 0.50 s = +0.300 m/s.' },
  { situation: 'The hand returns from x = 0.190 m to x = 0.040 m in 0.60 s.',
    question: 'What are its displacement and average velocity?',
    start: 0.190,
    legs: [{ t: 0.60, v0: -0.250, a: 0 }],
    fields: [['Δx', 'disp', 'm', 3], ['v avg', 'vavg', 'm/s', 3]],
    feedback: 'The hand moves toward −x, so both are negative. 0.150 / 0.60 = 0.250 m/s.',
    steps: 'Δx = 0.040 m − 0.190 m = −0.150 m. v avg = −0.150 m / 0.60 s = −0.250 m/s.' },
  { situation: 'Challenges 1 and 2 as one trip of 1.10 s: out from x = 0.040 m to 0.190 m in 0.50 s, then ' +
      'back to 0.040 m in 0.60 s.',
    question: 'What are the displacement, distance traveled, average velocity, and average speed for the whole trip?',
    legs: [{ t: 0.50, v0: 0.300, a: 0 }, { t: 0.60, v0: -0.250, a: 0 }],
    fields: [['Δx', 'disp', 'm', 3], ['dist', 'dist', 'm', 3], ['v avg', 'vavg', 'm/s', 3],
      ['spd avg', 'savg', 'm/s', 3]],
    feedback: 'The hand ends where it started, so displacement and average velocity are zero. Distance counts ' +
      'both legs, 0.300 m, and 0.300 / 1.10 = 0.273 m/s.',
    steps: 'Δx = 0.040 m − 0.040 m = 0.000 m. Distance = 0.150 m + 0.150 m = 0.300 m. v avg = 0.000 m / 1.10 s ' +
      '= 0.000 m/s. Average speed = 0.300 m / 1.10 s = 0.273 m/s.' },
  { situation: "The hand's velocity changes from +0.18 m/s to +0.30 m/s in 0.40 s.",
    question: 'What was its acceleration?',
    legs: [{ t: 0.40, v0: 0.18, a: 0.30 }],
    fields: [['a', 'acc', 'm/s²', 2]],
    feedback: 'a = (0.30 − 0.18) / 0.40 = 0.30 m/s².',
    steps: 'a = (v − v0) / t = (0.30 − 0.18) m/s / 0.40 s = 0.12 m/s / 0.40 s = +0.30 m/s².' },
  { situation: 'The hand, moving at +0.30 m/s, stops in 0.25 s.',
    question: 'What acceleration stops it?',
    legs: [{ t: 0.25, v0: 0.30, a: -1.2 }],
    fields: [['a', 'acc', 'm/s²', 1]],
    feedback: 'a = (0 − 0.30) / 0.25 = −1.2 m/s². The sign is negative because the change in velocity points ' +
      'toward −x.',
    steps: 'a = (v − v0) / t = (0 − 0.30) m/s / 0.25 s = −1.2 m/s². The hand still moves toward +x while it ' +
      'slows, but its acceleration points toward −x.' },
  { situation: 'The hand starts from rest and accelerates at +0.90 m/s² for 0.20 s.',
    question: 'How fast is it moving at the end, and how far did it go?',
    legs: [{ t: 0.20, v0: 0, a: 0.90 }],
    fields: [['v', 'vfin', 'm/s', 2], ['dist', 'dist', 'm', 3]],
    feedback: 'v = 0.90 × 0.20 = 0.18 m/s. Distance = ½ × 0.90 × 0.20² = 0.018 m.',
    steps: 'v = v0 + a t = 0 + 0.90 m/s² × 0.20 s = +0.18 m/s. Distance = v0 t + ½ a t² = 0 + ½ × 0.90 × ' +
      '0.20² = 0.018 m.' },
  { situation: "The hand's velocity changes from +0.20 m/s to −0.10 m/s in 0.30 s.",
    question: 'What was its acceleration?',
    legs: [{ t: 0.30, v0: 0.20, a: -1.0 }],
    fields: [['a', 'acc', 'm/s²', 1]],
    feedback: 'The change in velocity is −0.10 − 0.20 = −0.30 m/s. Divide by 0.30 s to get −1.0 m/s².',
    steps: 'Δv = −0.10 m/s − (+0.20 m/s) = −0.30 m/s. a = Δv / t = −0.30 m/s / 0.30 s = −1.0 m/s². The hand ' +
      'slows, stops at 0.20 s, then moves back toward −x.' },
  { situation: 'A pod is released from rest and falls for 0.15 s. Up is positive. Ignore air.',
    question: 'How fast is it moving at the end, and how far has it fallen?',
    vertical: true,
    legs: [{ t: 0.15, v0: 0, a: -G }],
    fields: [['v', 'vfin', 'm/s', 2], ['dist', 'dist', 'm', 3]],
    feedback: 'Falling is downward, so v = −9.81 × 0.15 = −1.47 m/s. The distance fallen is ½ × 9.81 × 0.15² = ' +
      '0.110 m, reported as a positive length.',
    steps: 'With up positive, a = −9.81 m/s². v = 0 + (−9.81 m/s²)(0.15 s) = −1.47 m/s. Δz = ½(−9.81)(0.15)² = ' +
      '−0.110 m, so the distance fallen is 0.110 m.' }
];

// Position, velocity, and acceleration at time t along a challenge's legs
function stateAt(c, t) {
  let x = c.start !== undefined ? c.start : (c.vertical ? 0 : X_START);
  let elapsed = 0;
  for (let k = 0; k < c.legs.length; k++) {
    const leg = c.legs[k];
    const last = k === c.legs.length - 1;
    const dt = Math.min(Math.max(t - elapsed, 0), leg.t);
    if (t - elapsed <= leg.t || last) {
      return { x: x + leg.v0 * dt + 0.5 * leg.a * dt * dt, v: leg.v0 + leg.a * dt, a: leg.a };
    }
    x += leg.v0 * leg.t + 0.5 * leg.a * leg.t * leg.t;
    elapsed += leg.t;
  }
}

// Model values from the rules: displacement = final − initial, distance = path length,
// averages divide by the elapsed time, acceleration = change in velocity / time
for (const c of CHALLENGES) {
  c.T = c.legs.reduce((s, leg) => s + leg.t, 0);
  const x0 = stateAt(c, 0).x;
  const end = stateAt(c, c.T);
  // path length: within a leg the hand can reverse once, where v0 + a t = 0
  let dist = 0;
  for (const leg of c.legs) {
    const dx = t => leg.v0 * t + 0.5 * leg.a * t * t;
    const tStop = leg.a !== 0 ? -leg.v0 / leg.a : -1;
    if (tStop > 0 && tStop < leg.t) dist += Math.abs(dx(tStop)) + Math.abs(dx(leg.t) - dx(tStop));
    else dist += Math.abs(dx(leg.t));
  }
  const values = { disp: end.x - x0, dist: dist, vavg: (end.x - x0) / c.T, savg: dist / c.T,
    acc: (end.v - c.legs[0].v0) / c.T, vfin: end.v };
  c.names = c.fields.map(f => f[0]);
  c.units = c.fields.map(f => f[2]);
  c.model = c.fields.map(f => Math.abs(values[f[1]]) < 1e-12 ? 0 : values[f[1]]);
  // largest speed in the motion (at the start or end of a leg, since each leg has constant a), for arrow scales
  c.vmax = Math.max(...c.legs.map(leg => Math.max(Math.abs(leg.v0), Math.abs(leg.v0 + leg.a * leg.t))));
  c.amax = Math.max(...c.legs.map(leg => Math.abs(leg.a)));
  c.slow = Math.max(4, Math.ceil(2.4 / c.T));   // playback slow-motion factor
}

let cIndex = 0;
let attempts = CHALLENGES.map(() => []);   // per challenge: list of { values, raw, ok }
let status = [];         // per challenge: 'first', 'second' or 'missed'
let finished = false;
let message = '';
let resetScroll = false;
let fieldSpots = [];
let playing = false;     // the motion plays only after Check or Replay
let playStart = 0;
let simTime = 0;         // s of motion time shown

let inputs = [];
let checkButton, replayButton, nextButton, retryButton, summaryPanel;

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
  checkButton = makeButton('Check', check);
  replayButton = makeButton('Replay', replay);
  nextButton = makeButton('Next challenge', nextChallenge);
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
  describe('A motion calculation exercise with eight challenges. A hand slides along a horizontal rail ' +
    'marked in meters, and in the last challenge a pod falls down a vertical scale. Type the displacement, ' +
    'distance, average velocity, average speed, acceleration, or final velocity with its sign, press Check, ' +
    'and the motion plays in slow motion with a velocity arrow and an acceleration arrow.', LABEL);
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
  text('Motion Interval Calculator', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  // advance the playback clock only while playing
  const c = CHALLENGES[cIndex];
  if (playing) {
    simTime = (millis() - playStart) / 1000 / c.slow;
    if (simTime >= c.T) {
      simTime = c.T;
      playing = false;
      noLoop();
    }
  }

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  let y = drawHeader('Challenge ' + (cIndex + 1) + ' of 8', 'First-attempt correct: ' + firstCount() + ' of 8', 42);

  textSize(narrow ? 15 : 16);
  const tol = 'Within 2% (±0.005 if the value is 0), with the right sign. Keep three significant figures.';
  y = drawBox(c.situation, c.question, tol, margin, y, w, narrow ? 15 : 16, small) + 6;

  y = drawScene(c, y, w, narrow) + 6;

  textSize(small);
  const paras = feedbackParas(c);
  if (paras.length) y = drawParas(paras, margin, y, w, lead);
  contentBottom = y;
  drawFieldLabels();
}

// ---------- scene ----------

function drawScene(c, y0, w, narrow) {
  const h = c.vertical ? 178 : (narrow ? 162 : 146);
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(margin, y0, w, h, 6);

  const tries = attempts[cIndex].length;
  const st = stateAt(c, simTime);
  const shown = tries > 0;          // arrows appear only after a Check

  // readout of time and state, top left
  noStroke();
  fill('black');
  textSize(14);
  const posName = c.vertical ? 'z' : 'x';
  const parts = ['t = ' + simTime.toFixed(2) + ' s', posName + ' = ' + fmt(st.x, 3, true) + ' m'];
  if (shown) {
    parts.push('v = ' + fmt(st.v, 2, true) + ' m/s');
    parts.push('a = ' + (st.a === 0 ? '0' : fmt(st.a, 2, true)) + ' m/s²');
  }
  if (c.vertical) {
    // stacked in the left column, beside the vertical scale
    parts.forEach((p, k) => text(p, margin + 8, y0 + 8 + k * 18));
  } else if (narrow) {
    text(parts.slice(0, 2).join('    '), margin + 8, y0 + 6);
    if (parts.length > 2) text(parts.slice(2).join('    '), margin + 8, y0 + 24);
  } else {
    text(parts.join('    '), margin + 8, y0 + 6);
  }
  textSize(13);
  fill('dimgray');
  const note = playing ? 'playing, slowed ×' + c.slow : (tries ? 'press Replay to watch again' :
    'the motion plays after Check');
  if (c.vertical) {
    // below the readout, left of the scale labels, wrapped to fit
    text(note, margin + 8, y0 + 84, margin + w * 0.58 - 60 - (margin + 8));
  } else {
    textAlign(RIGHT, TOP);
    text(note, margin + w - 8, y0 + 7);
  }
  textAlign(LEFT, TOP);

  if (c.vertical) drawVertical(c, st, y0, w, h, shown);
  else drawHorizontal(c, st, y0, w, h, narrow, shown);
  return y0 + h;
}

function drawHorizontal(c, st, y0, w, h, narrow, shown) {
  const arrowMax = Math.min(80, canvasWidth * 0.15);
  const left = margin + arrowMax + 14;
  const right = margin + w - arrowMax - 14;
  const toX = x => left + (x / RAIL_MAX) * (right - left);
  const railY = y0 + (narrow ? 118 : 102);

  // rail and ruler
  stroke('gray');
  strokeWeight(3);
  line(toX(0) - 8, railY, toX(RAIL_MAX) + 8, railY);
  strokeWeight(1);
  textSize(13);
  for (let i = 0; i <= 20; i++) {
    const x = toX(i * 0.01);
    stroke('gray');
    line(x, railY + 3, x, railY + (i % 5 === 0 ? 12 : 7));
    if (i % 5 === 0) {
      noStroke();
      fill('black');
      textAlign(CENTER, TOP);
      text((i * 0.01).toFixed(2), x, railY + 14);
    }
  }
  noStroke();
  fill('black');
  textAlign(RIGHT, TOP);
  text('x (m)', toX(0) - 22, railY + 14);
  textAlign(LEFT, TOP);

  // start marker, below the ruler so it never meets the arrows
  const xs = stateAt(c, 0).x;
  noStroke();
  fill('dimgray');
  triangle(toX(xs), railY + 31, toX(xs) - 5, railY + 40, toX(xs) + 5, railY + 40);
  textAlign(LEFT, TOP);
  text('start', toX(xs) + 8, railY + 29);

  // the hand
  const hx = toX(st.x);
  fill('peru');
  stroke('saddlebrown');
  strokeWeight(1.5);
  rect(hx - 11, railY - 11, 22, 22, 5);
  noStroke();
  fill('white');
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('H', hx, railY);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (!shown) return;
  // velocity arrow (blue) and acceleration arrow (orange), to scale within this challenge
  const vLen = st.v / c.vmax * arrowMax;
  vectorArrow(hx, railY - 30, hx + vLen, railY - 30, 'royalblue', 'v = ' + fmt(st.v, 2, true) + ' m/s');
  if (c.amax > 0) {
    const aLen = st.a / c.amax * arrowMax * 0.75;
    vectorArrow(hx, railY - 58, hx + aLen, railY - 58, 'darkorange', 'a = ' + fmt(st.a, 2, true) + ' m/s²');
  }
}

function drawVertical(c, st, y0, w, h, shown) {
  const railX = margin + w * 0.58;
  const top = y0 + 22;
  const zMin = -0.12;
  const toY = z => top + (z / zMin) * 120;   // z = 0 at the top, more negative is lower
  stroke('gray');
  strokeWeight(3);
  line(railX, toY(0) - 6, railX, toY(zMin) + 4);
  strokeWeight(1);
  textSize(13);
  for (let i = 0; i <= 12; i++) {
    const y = toY(-i * 0.01);
    stroke('gray');
    line(railX - (i % 5 === 0 ? 12 : 7), y, railX - 3, y);
    if (i % 5 === 0) {
      noStroke();
      fill('black');
      textAlign(RIGHT, CENTER);
      text((i === 0 ? '0.00' : '−' + (i * 0.01).toFixed(2)), railX - 15, y);
    }
  }
  noStroke();
  fill('black');
  textAlign(RIGHT, TOP);
  text('z (m), up +', railX - 15, toY(zMin) + 6);
  textAlign(LEFT, TOP);

  const py = toY(st.x);
  fill('mediumpurple');
  stroke('indigo');
  strokeWeight(1.5);
  circle(railX, py, 20);
  noStroke();
  fill('white');
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('P', railX, py);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (!shown) return;
  const arrowMax = 34;
  const vx = railX + 24, ax = railX + 50;
  // p5's y axis points down, so a negative (downward) value draws toward larger y
  vectorArrow(vx, py, vx, py - st.v / c.vmax * arrowMax, 'royalblue', null);
  vectorArrow(ax, py, ax, py - st.a / c.amax * arrowMax, 'darkorange', null);
  // the values are in the readout; name each arrow beside its tail
  noStroke();
  textSize(14);
  textStyle(BOLD);
  textAlign(CENTER, BOTTOM);
  fill('royalblue');
  text('v', vx, py - 6);
  fill('darkorange');
  text('a', ax, py - 6);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
}

// An arrow with an optional label centered above it; a zero vector shows only its label
function vectorArrow(x1, y1, x2, y2, col, label) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len >= 2) {
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const head = Math.min(10, len * 0.6);
    stroke(col);
    strokeWeight(3);
    line(x1, y1, x2 - ux * head * 0.7, y2 - uy * head * 0.7);
    noStroke();
    fill(col);
    triangle(x2, y2, x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5,
      x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5);
  } else {
    noStroke();
    fill(col);
    circle(x1, y1, 6);
  }
  if (label) {
    noStroke();
    fill(col);
    textSize(14);
    const tw = textWidth(label);
    const cx = Math.min(Math.max((x1 + x2) / 2, margin + 6 + tw / 2), canvasWidth - margin - 6 - tw / 2);
    textAlign(CENTER, BOTTOM);
    text(label, cx, y1 - 5);
    textAlign(LEFT, TOP);
  }
}

// ---------- feedback ----------

function feedbackParas(c) {
  const tries = attempts[cIndex];
  const st = status[cIndex];
  const paras = [];
  if (message) paras.push({ t: message, color: 'firebrick' });
  if (tries.length === 0) {
    if (!message) paras.push({ t: 'Type each value below with its sign, then press Check. The motion plays ' +
      'after you check.', color: 'black' });
    return paras;
  }
  const last = tries[tries.length - 1];
  const marks = c.names.map((n, k) => n + ' = ' + last.raw[k] + ' ' + c.units[k] + (last.ok[k] ? ' ✓' : ' ✗'));
  // on narrow screens the missed state skips this line; the boxes still show the values
  if (!(st === 'missed' && canvasWidth < 560)) {
    paras.push({ t: (tries.length === 1 ? 'Your values: ' : 'Your second try: ') + marks.join(', '), color: 'black' });
  }
  if (st === 'first' || st === 'second') {
    paras.push({ t: '✓ Correct' + (st === 'second' ? ' on the second try' : '') + '. Model values: ' +
      modelText(c) + '.', color: 'seagreen', bold: true });
  } else if (st === 'missed') {
    paras.push({ t: '✗ Missed. Model values: ' + modelText(c) + '.', color: 'chocolate', bold: true });
    paras.push({ t: 'Worked steps: ' + c.steps, color: 'black' });
  } else {
    paras.push({ t: '✗ Not yet. ' + c.feedback, color: 'chocolate' });
    const hint = diagnose(c, last.values);
    if (hint) paras.push({ t: hint, color: 'black' });
    paras.push({ t: 'Fix your values and press Check once more.', color: 'dimgray' });
  }
  return paras;
}

// Targeted hints for sign slips and for a negative distance
function diagnose(c, v) {
  for (let k = 0; k < v.length; k++) {
    const kind = c.fields[k][1];
    const m = c.model[k];
    if (kind === 'dist' && v[k] < 0) {
      return 'A distance is a length along the path, so it is never negative.';
    }
    if (m !== 0 && Math.abs(-v[k] - m) <= REL_TOL * Math.abs(m)) {
      return 'The size of ' + c.names[k] + ' is right but its sign is not. Compare it with the direction of ' +
        'the arrow.';
    }
  }
  return null;
}

function modelText(c) {
  return c.names.map((n, k) => n + ' = ' + fmt(c.model[k], c.fields[k][3], c.fields[k][1] !== 'dist' &&
    c.fields[k][1] !== 'savg') + ' ' + c.units[k]).join(', ');
}

// ---------- interaction ----------

function readNumber(raw) {
  const s = String(raw).trim().replace(/−/g, '-').replace(',', '.');
  const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
  return m ? { raw: m[0], value: Number(m[0]) } : null;
}

// Within 2% of the model value (or 0.005 when it is 0), and with the model's sign
function judge(m, v) {
  if (m === 0) return Math.abs(v) <= ZERO_TOL + 1e-12;
  if (Math.sign(v) !== Math.sign(m)) return false;
  return Math.abs(v - m) <= REL_TOL * Math.abs(m) + 1e-12;
}

function check() {
  if (finished || status[cIndex]) return;
  const c = CHALLENGES[cIndex];
  const nums = [];
  for (let k = 0; k < c.names.length; k++) {
    const n = readNumber(inputs[k].value());
    if (!n) {
      message = String(inputs[k].value()).trim() === '' ? 'Fill in every box before you check. ' +
        c.names[k] + ' is empty.' : c.names[k] + ' is not a number. Type a number such as −0.25.';
      refresh();
      return;
    }
    nums.push(n);
  }
  message = '';
  const values = nums.map(n => n.value);
  const ok = values.map((v, k) => judge(c.model[k], v));
  attempts[cIndex].push({ values: values, raw: nums.map(n => n.raw), ok: ok });
  if (ok.every(Boolean)) {
    status[cIndex] = attempts[cIndex].length === 1 ? 'first' : 'second';
  } else if (attempts[cIndex].length === 2) {
    status[cIndex] = 'missed';
  }
  refresh();
  replay();
}

function replay() {
  if (attempts[cIndex].length === 0) return;
  simTime = 0;
  playStart = millis();
  playing = true;
  loop();
}

function stopPlayback() {
  playing = false;
  noLoop();
  simTime = 0;
}

function startChallenge(i) {
  cIndex = i;
  message = '';
  stopPlayback();
  const c = CHALLENGES[i];
  inputs.forEach((input, k) => {
    input.value('');
    if (k < c.names.length) input.attribute('aria-label', c.names[k] + ' in ' + c.units[k]);
  });
}

function nextChallenge() {
  if (cIndex < CHALLENGES.length - 1) {
    startChallenge(cIndex + 1);
  } else {
    stopPlayback();
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  attempts = CHALLENGES.map(() => []);
  status = [];
  finished = false;
  startChallenge(0);
  refresh();
}

function firstCount() {
  return status.filter(s => s === 'first').length;
}

function showSummary() {
  const n = firstCount();
  let content = '<p style="font-size:19px"><b>First-attempt correct: ' + n + ' of 8</b></p>';
  if (n >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b> (7 or more of 8 on the first attempt).</p>';
  } else {
    content += '<p><b>Mastery not yet reached.</b> Mastery is 7 of 8 on the first attempt. Reread ' +
      '"Displacement and Velocity" and "Acceleration" in the chapter, then press <b>Try again</b>.</p>';
  }
  const missed = CHALLENGES.map((c, i) => [c, i]).filter(([c, i]) => status[i] !== 'first');
  if (missed.length) {
    content += '<p><b>Challenges not correct on the first attempt</b></p><ul>' + missed.map(([c, i]) =>
      '<li><b>Challenge ' + (i + 1) + ' (' + (status[i] === 'missed' ? 'missed' : 'correct on the second try') +
      '):</b> ' + c.situation + '<br>' + c.feedback + '<br><i>Model values:</i> ' + modelText(c) + '.</li>')
      .join('') + '</ul>';
  } else {
    content += '<p>Every challenge was correct on the first attempt.</p>';
  }
  content += '<p style="color:dimgray">Values are illustrative. Challenges 1 to 3 are drawn at constant ' +
    'velocity on each leg; g = 9.81 m/s² and air is ignored.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const c = CHALLENGES[cIndex];
  const done = !finished && status[cIndex] !== undefined;
  inputs.forEach((input, k) => {
    show(input, !finished && k < c.names.length);
    if (done) input.attribute('disabled', ''); else input.removeAttribute('disabled');
  });
  show(checkButton, !finished && !done);
  show(replayButton, !finished && attempts[cIndex].length > 0);
  show(nextButton, done);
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
  const y1 = drawHeight + 8;
  fieldSpots = [];
  if (finished) {
    retryButton.position(10, y1);
  } else {
    const c = CHALLENGES[cIndex];
    const narrow = canvasWidth < 560;
    inputs.forEach(input => input.size(narrow ? 52 : 64));
    nextButton.html(cIndex < CHALLENGES.length - 1 ? (narrow ? 'Next' : 'Next challenge') :
      (narrow ? 'Summary' : 'Show summary'));
    textSize(15);
    let x = 10;
    let y = y1;
    for (let k = 0; k < c.names.length; k++) {
      const lw = textWidth(c.names[k] + ' =') + 5;
      const uw = textWidth(c.units[k]) + 4;
      const gw = lw + inputs[k].elt.offsetWidth + uw;
      if (x + gw > canvasWidth - 8 && x > 10) {
        x = 10;
        y += 38;
      }
      inputs[k].position(x + lw, y + 1);
      fieldSpots.push({ k: k, x: x, y: y + 15, ux: x + lw + inputs[k].elt.offsetWidth + 4 });
      x += gw + (narrow ? 8 : 14);
    }
    const buttons = [checkButton, replayButton, nextButton].filter(b => b.elt.style.display !== 'none');
    for (const b of buttons) {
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
  const c = CHALLENGES[cIndex];
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  for (const spot of fieldSpots) {
    text(c.names[spot.k] + ' =', spot.x, spot.y);
    text(c.units[spot.k], spot.ux, spot.y);
  }
  textAlign(LEFT, TOP);
}

// ---------- shared drawing ----------

function drawHeader(left, right, y) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(canvasWidth < 520 ? 14 : 16);
  if (textWidth(left) + textWidth(right) + 24 > canvasWidth - 2 * margin) {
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
  textAlign(RIGHT, CENTER);
  text('Scroll the summary to see more.', canvasWidth - 10, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- text helpers ----------

// Fixed decimals with a true minus sign; signed values get a leading + when positive
function fmt(v, dec, signed) {
  if (Math.abs(v) < 0.5 * Math.pow(10, -dec)) return (0).toFixed(dec);
  const s = Math.abs(v).toFixed(dec);
  return (v < 0 ? '−' : (signed ? '+' : '')) + s;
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

// The challenge box: situation, bold question, and a smaller tolerance note
function drawBox(situation, question, note, x, y, w, size, noteSize) {
  const lead = size + 4;
  const noteLead = noteSize + 3;
  textSize(size);
  const a = splitLines(situation, w - 24).length;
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
  let ty = wrapText(situation, x + 12, y + 8, w - 24, lead);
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
