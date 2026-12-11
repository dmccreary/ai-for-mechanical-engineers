// Vector Component Resolver - p5.js MicroSim
// CANVAS_HEIGHT: 625
// Learning objective: calculate the x and z components of a vector, and the components,
// magnitude, and direction of the sum of two vectors, within 2% of the model value.

let canvasWidth = 400;
let drawHeight = 540;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const WARM_QUESTION = 'Is this quantity a scalar or a vector?';
const MASTERY = 5;       // of 6 challenges correct on the first attempt
const REL_TOL = 0.02;    // 2% of the (larger) given magnitude
const DIR_TOL = 1;       // degrees

// Part A: practice sorting, one attempt each, reason shown at once
const WARMUPS = [
  { text: 'Mass of the pod, 0.050 kg', answer: 'Scalar',
    why: 'A number and a unit describe it completely.' },
  { text: 'Weight of the pod, 0.49 N straight down', answer: 'Vector',
    why: 'It has a direction, down.' },
  { text: 'Temperature of the room, 20 °C', answer: 'Scalar',
    why: 'No direction is involved.' },
  { text: 'Speed of the hand, 0.18 m/s', answer: 'Scalar',
    why: 'Speed is the magnitude of velocity and has no direction.' },
  { text: 'Velocity of the hand, 0.18 m/s in the +x direction', answer: 'Vector',
    why: 'A speed together with a direction.' },
  { text: 'Distance the hand travels along its curved path, 0.091 m', answer: 'Scalar',
    why: 'Path length has no direction.' },
  { text: 'Displacement of the hand from (0.0866, 0.150) m to (0.000, 0.1732) m', answer: 'Vector',
    why: 'It points from the start to the end.' },
  { text: 'Energy needed to lift the pod 0.10 m, 0.049 J', answer: 'Scalar',
    why: 'Energy has no direction.' }
];

// Part B: six challenges in fixed order. vectors are [magnitude, angle in degrees CCW from +x].
// Model values are computed below from the vectors, never typed in.
// L is the half-width of the plot and step the grid spacing, both in the challenge's unit.
const CHALLENGES = [
  { task: 'Resolve', unit: 'N', vectors: [[2.0, 30]], names: ['Fx', 'Fz'], dec: 2, L: 2.5, step: 0.5,
    given: 'A string pulls with a force of 2.0 N at 30°. Find its components Fx and Fz.',
    feedback: 'Fx = 2.0 cos 30° = 1.73 N and Fz = 2.0 sin 30° = 1.00 N. At 30° from the x axis the x part ' +
      'is the larger one.',
    steps: 'Fx = 2.0 N × cos 30° = 2.0 × 0.866 = 1.73 N. Fz = 2.0 N × sin 30° = 2.0 × 0.500 = 1.00 N.' },
  { task: 'Resolve', unit: 'm/s', vectors: [[0.18, 120]], names: ['vx', 'vz'], dec: 3, L: 0.20, step: 0.05,
    given: "The hand's velocity is 0.18 m/s at 120°. Find its components vx and vz.",
    feedback: 'cos 120° = −0.5, so vx = −0.09 m/s, which means moving toward −x. sin 120° = 0.866 gives ' +
      'vz = 0.156 m/s.',
    steps: 'vx = 0.18 m/s × cos 120° = 0.18 × (−0.500) = −0.090 m/s. vz = 0.18 m/s × sin 120° = ' +
      '0.18 × 0.866 = +0.156 m/s.' },
  { task: 'Resolve', unit: 'N', vectors: [[0.49, 270]], names: ['Fx', 'Fz'], dec: 2, L: 0.60, step: 0.20,
    given: "The pod's weight, 0.49 N, acts straight down (270°). Find its components Fx and Fz.",
    feedback: 'cos 270° = 0 and sin 270° = −1, so all of the weight is in the z direction and it is ' +
      'negative because it points down.',
    steps: 'Fx = 0.49 N × cos 270° = 0.49 × 0 = 0.00 N. Fz = 0.49 N × sin 270° = 0.49 × (−1) = −0.49 N.' },
  { task: 'Add', unit: 'm', vectors: [[0.10, 30], [0.10, 90]], names: ['Rx', 'Rz', '|R|', 'θ'], dec: 4,
    L: 0.20, step: 0.05,
    given: 'Link 1 is 0.10 m at 30° and link 2 is 0.10 m at 90°. Find the components, magnitude, and ' +
      'direction of their sum R.',
    feedback: 'Add components: x = 0.0866 + 0.0000 and z = 0.0500 + 0.1000. Adding the lengths gives ' +
      '0.20 m, which is wrong because the links do not point the same way.',
    steps: 'Link 1 = (0.10 cos 30°, 0.10 sin 30°) = (0.0866, 0.0500) m. Link 2 = (0.10 cos 90°, ' +
      '0.10 sin 90°) = (0.0000, 0.1000) m. R = (0.0866, 0.1500) m. |R| = √(0.0866² + 0.1500²) = ' +
      '0.1732 m. θ = atan2(0.1500, 0.0866) = 60.0°.' },
  { task: 'Add', unit: 'N', vectors: [[3.0, 0], [4.0, 90]], names: ['Rx', 'Rz', '|R|', 'θ'], dec: 1,
    L: 6, step: 1,
    given: 'Force 1 is 3.0 N at 0° and force 2 is 4.0 N at 90°. Find the components, magnitude, and ' +
      'direction of their sum R.',
    feedback: 'The components are (3.0, 0.0) and (0.0, 4.0), so the sum is (3.0, 4.0) and the magnitude ' +
      'is 5.0 N. Adding magnitudes gives 7.0 N, which is wrong.',
    steps: 'Force 1 = (3.0, 0.0) N. Force 2 = (4.0 cos 90°, 4.0 sin 90°) = (0.0, 4.0) N. R = (3.0, 4.0) N. ' +
      '|R| = √(3.0² + 4.0²) = 5.0 N. θ = atan2(4.0, 3.0) = 53.1°.' },
  { task: 'Add', unit: 'N', vectors: [[5.0, 0], [5.0, 180]], names: ['Rx', 'Rz', '|R|'], dec: 1,
    L: 6, step: 1,
    given: 'Force 1 is 5.0 N at 0° and force 2 is 5.0 N at 180°. Find the components and magnitude of ' +
      'their sum R. (A zero vector has no direction, so none is asked.)',
    feedback: 'The forces point in opposite directions and cancel. The sum of magnitudes, 10 N, is wrong. ' +
      'No direction is asked, because a zero vector has none.',
    steps: 'Force 1 = (5.0, 0.0) N. Force 2 = (5.0 cos 180°, 5.0 sin 180°) = (−5.0, 0.0) N. ' +
      'R = (0.0, 0.0) N, so |R| = 0.0 N.' }
];

// Model values and tolerances from the rules: Ax = A cos θ, Az = A sin θ, sums by components
for (const c of CHALLENGES) {
  let x = 0, z = 0;
  for (const [a, deg] of c.vectors) {
    x += a * Math.cos(deg * Math.PI / 180);
    z += a * Math.sin(deg * Math.PI / 180);
  }
  if (Math.abs(x) < 1e-12) x = 0;   // cos 90° and cos 270° are not exactly 0 in floating point
  if (Math.abs(z) < 1e-12) z = 0;
  const mag = Math.hypot(x, z);
  const dir = (Math.atan2(z, x) * 180 / Math.PI + 360) % 360;
  c.model = [x, z, mag, dir].slice(0, c.names.length);
  c.units = c.names.map(n => n === 'θ' ? '°' : c.unit);
  c.tol = REL_TOL * Math.max(...c.vectors.map(v => v[0]));
}

let phase = 'warmup';    // 'warmup', 'challenge' or 'summary'
let wIndex = 0;
let wAnswers = [];
let cIndex = 0;
let attempts = CHALLENGES.map(() => []);   // per challenge: list of { values, raw, ok }
let status = [];         // per challenge: 'first', 'second' or 'missed' once finished
let message = '';
let resetScroll = false;
let fieldSpots = [];     // where each visible input sits, for its label and unit

let scalarButton, vectorButton, nextWarmButton, checkButton, nextButton, retryButton, summaryPanel;
let inputs = [];

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  scalarButton = makeButton('Scalar', () => sortWarmup('Scalar'));
  vectorButton = makeButton('Vector', () => sortWarmup('Vector'));
  nextWarmButton = makeButton('Next quantity', nextWarmup);
  for (let k = 0; k < 4; k++) {
    const input = createInput('');
    input.parent(document.querySelector('main'));
    input.attribute('inputmode', 'decimal');
    input.size(66);
    input.style('font-size', '15px');
    input.style('height', '24px');
    input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    inputs.push(input);
  }
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next challenge', nextChallenge);
  retryButton = makeButton('Try the challenges again', restartChallenges);

  summaryPanel = createDiv('');
  summaryPanel.parent(document.querySelector('main'));
  summaryPanel.style('box-sizing', 'border-box');
  summaryPanel.style('overflow-y', 'auto');
  summaryPanel.style('padding', '0 16px 12px 16px');
  summaryPanel.style('line-height', '1.35');
  summaryPanel.style('background', 'aliceblue');
  summaryPanel.elt.addEventListener('scroll', () => redraw());

  noLoop();
  refresh();
  describe('A vector practice exercise. Part A shows eight quantities to label as scalar or vector. ' +
    'Part B gives six challenges: resolve a vector into x and z components, or add two vectors and find ' +
    'the components, magnitude, and direction of the sum. After you type your values and press Check, ' +
    'the sim draws the given vectors, your answer, and the model answer on x and z axes.', LABEL);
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
  text('Vector Component Resolver', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (phase === 'summary') {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  if (phase === 'warmup') drawWarmup();
  else drawChallenge();
  drawFieldLabels();
}

// ---------- Part A ----------

function drawWarmup() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const item = WARMUPS[wIndex];
  const choice = wAnswers[wIndex];

  let y = drawHeader('Part A warm-up: quantity ' + (wIndex + 1) + ' of ' + WARMUPS.length,
    'Practice correct: ' + warmCorrect() + ' of ' + WARMUPS.length, 42);

  textSize(small);
  fill('dimgray');
  y = wrapText('Part A is practice and is not scored. Part B has six scored challenges.', margin, y, w, lead) + 6;

  textSize(small + 1);
  textStyle(BOLD);
  fill('black');
  y = wrapText(WARM_QUESTION, margin, y, w, lead + 1) + 6;
  textStyle(NORMAL);

  textSize(narrow ? 17 : 19);
  y = drawBox(item.text, margin, y, w, 'white', 'steelblue', narrow ? 22 : 25) + 12;

  if (choice !== undefined) {
    const right = choice === item.answer;
    textSize(narrow ? 15 : 16);
    y = drawBox((right ? '✓ Correct: ' : '✗ Not quite: ') + item.answer + '. ' + item.why, margin, y, w,
      right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', narrow ? 20 : 22) + 10;
  }

  // the sign convention the challenges use
  textSize(small);
  fill('black');
  y = wrapText('Convention for Part B: x is to the right, z is up, and angles are measured counterclockwise ' +
    'from the +x axis, in degrees.', margin, y + 4, w, lead);
  contentBottom = y;
}

// ---------- Part B ----------

function drawChallenge() {
  const c = CHALLENGES[cIndex];
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 600;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  let y = drawHeader('Challenge ' + (cIndex + 1) + ' of 6: ' + c.task,
    'First-attempt correct: ' + firstCount() + ' of 6', 42);

  const tolText = 'Each value within ±' + fmtTol(c.tol) + ' ' + c.unit +
    (c.names.includes('θ') ? ', direction within ±1°' : '') + '. Keep three significant figures.';
  textSize(narrow ? 15 : 16);
  y = drawBox(c.given, margin, y, w, 'white', 'steelblue', narrow ? 20 : 21, tolText, small, lead,
    narrow ? 15 : 16) + 8;

  const paras = feedbackParas(c);
  const legendRows = legendItems(c);
  if (narrow) {
    // plot on top, feedback below; the plot takes whatever height is left
    textSize(small);
    const fbH = paras.length ? measureParas(paras, w - 24, lead) + 14 : 0;
    const legendH = measureLegend(legendRows, w, 14);
    const size = Math.max(140, Math.min(w, 260, drawHeight - y - legendH - fbH - 20));
    const px = margin + (w - size) / 2;
    drawPlot(c, px, y, size);
    y = drawLegend(legendRows, margin, y + size + 4, w, 14) + 6;
    if (paras.length) y = drawParas(paras, margin, y, w, lead);
    contentBottom = y;
  } else {
    const legendW = 290;
    const size = Math.min(300, drawHeight - y - 10 - measureLegend(legendRows, legendW, 14) - 4);
    drawPlot(c, margin, y, size);
    let ly = drawLegend(legendRows, margin, y + size + 4, Math.max(size, legendW), 14);
    const fx = margin + Math.max(size, legendW) + 16;
    textSize(small);
    let fy = paras.length ? drawParas(paras, fx, y, canvasWidth - margin - fx, lead) : y;
    contentBottom = Math.max(ly, fy);
  }
}

// Paragraphs for the feedback box: what was typed, the verdict, and the next step
function feedbackParas(c) {
  const tries = attempts[cIndex];
  const st = status[cIndex];
  const paras = [];
  if (message) paras.push({ t: message, color: 'firebrick' });
  if (tries.length === 0) {
    if (!message) paras.push({ t: 'Type every value below, with its sign, and press Check. The arrows appear ' +
      'after you check.', color: 'black' });
    return paras;
  }
  const last = tries[tries.length - 1];
  const marks = c.names.map((n, k) => n + ' = ' + last.raw[k] + (c.units[k] === '°' ? '°' : ' ' + c.units[k]) +
    (last.ok[k] ? ' ✓' : ' ✗'));
  paras.push({ t: (tries.length === 1 ? 'Your values: ' : 'Your second try: ') + marks.join(', '), color: 'black' });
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

// Extra hints for the two slips the chapter warns about
function diagnose(c, v) {
  const [mx, mz] = c.model;
  const near = (a, b) => Math.abs(a - b) <= c.tol;
  if (c.task === 'Resolve' && near(v[0], mz) && near(v[1], mx) && !near(mx, mz)) {
    return 'Your two values are swapped: the cosine goes with x and the sine with z.';
  }
  for (let k = 0; k < 2; k++) {
    if (c.model[k] !== 0 && near(-v[k], c.model[k])) {
      return 'The size of ' + c.names[k] + ' is right but its sign is not. A negative component points ' +
        'toward the negative end of the axis.';
    }
  }
  return null;
}

function modelText(c) {
  return c.names.map((n, k) => n + ' = ' + fmt(c.model[k], c.units[k] === '°' ? 1 : c.dec) +
    (c.units[k] === '°' ? '°' : ' ' + c.units[k])).join(', ');
}

// ---------- plot ----------

function drawPlot(c, x0, y0, size) {
  const cx = x0 + size / 2;
  const cy = y0 + size / 2;
  const s = (size / 2 - 14) / c.L;          // pixels per unit
  const toX = v => cx + v * s;
  const toY = v => cy - v * s;               // p5's y grows downward, so +z is up

  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x0, y0, size, size);
  // grid
  stroke('gainsboro');
  const n = Math.round(c.L / c.step);
  for (let k = -n; k <= n; k++) {
    line(toX(k * c.step), y0 + 1, toX(k * c.step), y0 + size - 1);
    line(x0 + 1, toY(k * c.step), x0 + size - 1, toY(k * c.step));
  }
  // axes
  stroke('black');
  strokeWeight(1.5);
  line(x0 + 4, cy, x0 + size - 4, cy);
  line(cx, y0 + size - 4, cx, y0 + 4);
  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, BOTTOM);
  text('+x', x0 + size - 4, cy - 8);      // above any arrowhead lying on the axis
  textAlign(LEFT, TOP);
  text('+z', cx + 9, y0 + 3);

  const tries = attempts[cIndex];
  if (tries.length === 0) {
    fill('dimgray');
    textAlign(CENTER, CENTER);
    text('Arrows appear after Check.', cx, y0 + size * 0.78);
    textAlign(LEFT, TOP);
    return;
  }

  // the learner's answer first, so the thinner given and model arrows stay visible on top of it:
  // the arrow to the (x, z) they typed, shortened if it runs off the plot
  const last = tries[tries.length - 1];
  let ux = last.values[0], uz = last.values[1];
  const room = c.L;   // the arrow may reach the last grid line, no further
  const len = Math.hypot(ux, uz);
  if (len > room) {
    ux *= room / len;
    uz *= room / len;
  }
  legs(toX, toY, ux, uz, 'darkorange');
  arrow(cx, cy, toX(ux), toY(uz), 'darkorange', 5);

  // given vectors, tip to tail
  let px = 0, pz = 0;
  const collinear = c.vectors.length === 2 &&
    Math.abs(Math.sin((c.vectors[1][1] - c.vectors[0][1]) * Math.PI / 180)) < 1e-9;
  c.vectors.forEach(([a, deg], k) => {
    const dx = a * Math.cos(deg * Math.PI / 180);
    const dz = a * Math.sin(deg * Math.PI / 180);
    // when the second vector lies along the first, lift it 7 px so both stay visible
    const lift = collinear && k === 1 ? -7 : 0;
    const x1 = toX(px), y1 = toY(pz) + lift, x2 = toX(px + dx), y2 = toY(pz + dz) + lift;
    arrow(x1, y1, x2, y2, 'gray', 3);
    if (c.vectors.length === 2) {
      noStroke();
      fill('dimgray');
      textStyle(BOLD);
      textAlign(CENTER, CENTER);
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;   // a perpendicular, for the label offset
      text(String(k + 1), (x1 + x2) / 2 + nx * 12, (y1 + y2) / 2 + ny * 12);
      textStyle(NORMAL);
      textAlign(LEFT, TOP);
    }
    px += dx;
    pz += dz;
  });

  // the model answer, once the challenge is finished
  if (status[cIndex]) {
    legs(toX, toY, c.model[0], c.model[1], 'royalblue');
    arrow(cx, cy, toX(c.model[0]), toY(c.model[1]), 'royalblue', 2.5);
  }
}

// Dashed component legs: along x from the origin, then along z to the tip
function legs(toX, toY, x, z, col) {
  stroke(col);
  strokeWeight(1.5);
  drawingContext.setLineDash([5, 4]);
  line(toX(0), toY(0), toX(x), toY(0));
  line(toX(x), toY(0), toX(x), toY(z));
  drawingContext.setLineDash([]);
}

function arrow(x1, y1, x2, y2, col, weight) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) {
    // a zero vector is a dot
    noStroke();
    fill(col);
    circle(x1, y1, weight + 7);
    return;
  }
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const head = Math.min(11, len * 0.6);
  stroke(col);
  strokeWeight(weight);
  line(x1, y1, x2 - ux * head * 0.7, y2 - uy * head * 0.7);
  noStroke();
  fill(col);
  triangle(x2, y2, x2 - ux * head - uy * head * 0.45, y2 - uy * head + ux * head * 0.45,
    x2 - ux * head + uy * head * 0.45, y2 - uy * head - ux * head * 0.45);
}

function legendItems(c) {
  const tries = attempts[cIndex];
  const items = [{ col: 'gray', w: 3, label: c.vectors.length === 2 ? 'given vectors 1 and 2, tip to tail' :
    'given vector' }];
  if (tries.length) {
    const last = tries[tries.length - 1];
    const shortened = Math.hypot(last.values[0], last.values[1]) > c.L;
    items.push({ col: 'darkorange', w: 5, label: 'your (x, z)' + (shortened ? ', shortened to fit' : '') });
  }
  if (status[cIndex]) items.push({ col: 'royalblue', w: 2.5, label: 'model answer' });
  items.push({ dash: true, label: 'dashed: components' });
  items.push({ text: true, label: 'grid square = ' + c.step + ' ' + c.unit });
  return items;
}

function measureLegend(items, w, size) {
  return layoutLegend(items, 0, 0, w, size, false);
}

function drawLegend(items, x, y, w, size) {
  return layoutLegend(items, x, y, w, size, true);
}

// Flow legend entries left to right, wrapping when needed; return the y below the last row
function layoutLegend(items, x, y, w, size, paint) {
  textSize(size);
  let cx = x;
  let cy = y;
  for (const it of items) {
    const mark = it.text ? 0 : 24;
    const iw = mark + textWidth(it.label) + 14;
    if (cx + iw > x + w + 10 && cx > x) {
      cx = x;
      cy += size + 6;
    }
    if (paint) {
      if (it.dash) {
        stroke('dimgray');
        strokeWeight(1.5);
        drawingContext.setLineDash([5, 4]);
        line(cx, cy + size / 2 + 1, cx + 18, cy + size / 2 + 1);
        drawingContext.setLineDash([]);
      } else if (!it.text) {
        stroke(it.col);
        strokeWeight(it.w);
        line(cx, cy + size / 2 + 1, cx + 18, cy + size / 2 + 1);
      }
      noStroke();
      fill('black');
      text(it.label, cx + mark, cy);
    }
    cx += iw;
  }
  return cy + size + 4;
}

// ---------- shared drawing ----------

function drawHeader(left, right, y) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(canvasWidth < 520 ? 14 : 16);
  const rw = textWidth(right);
  if (textWidth(left) + rw + 24 > canvasWidth - 2 * margin) {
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

// ---------- interaction ----------

function sortWarmup(name) {
  if (wAnswers[wIndex] !== undefined) return;   // one attempt each
  wAnswers[wIndex] = name;
  refresh();
}

function nextWarmup() {
  if (wIndex < WARMUPS.length - 1) {
    wIndex++;
  } else {
    phase = 'challenge';
    startChallenge(0);
  }
  refresh();
}

function startChallenge(i) {
  cIndex = i;
  message = '';
  const c = CHALLENGES[i];
  inputs.forEach((input, k) => {
    input.value('');
    input.removeAttribute('disabled');
    if (k < c.names.length) input.attribute('aria-label', c.names[k] + ' in ' + (c.units[k] === '°' ?
      'degrees' : c.units[k]));
  });
}

function readNumber(raw) {
  const s = String(raw).trim().replace(/−/g, '-').replace(',', '.');
  const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
  return m ? { raw: m[0], value: Number(m[0]) } : null;
}

// A value is right when it is within tolerance and, for a nonzero model value, has the model's sign
function judge(c, k, v) {
  const m = c.model[k];
  if (c.names[k] === 'θ') {
    const d = Math.abs(((v - m) % 360 + 540) % 360 - 180);
    return d <= DIR_TOL + 1e-9;
  }
  if (m !== 0 && Math.sign(v) !== Math.sign(m)) return false;
  return Math.abs(v - m) <= c.tol + 1e-9;
}

function check() {
  if (phase !== 'challenge' || status[cIndex]) return;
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
  const ok = values.map((v, k) => judge(c, k, v));
  attempts[cIndex].push({ values: values, raw: nums.map(n => n.raw), ok: ok });
  if (ok.every(Boolean)) {
    status[cIndex] = attempts[cIndex].length === 1 ? 'first' : 'second';
  } else if (attempts[cIndex].length === 2) {
    status[cIndex] = 'missed';
  }
  refresh();
}

function nextChallenge() {
  if (cIndex < CHALLENGES.length - 1) {
    startChallenge(cIndex + 1);
  } else {
    phase = 'summary';
    showSummary();
  }
  refresh();
}

function restartChallenges() {
  attempts = CHALLENGES.map(() => []);
  status = [];
  phase = 'challenge';
  startChallenge(0);
  refresh();
}

function warmCorrect() {
  return WARMUPS.filter((it, i) => wAnswers[i] === it.answer).length;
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
    content += '<p><b>Mastery not yet reached.</b> Mastery is 5 of 6 on the first attempt. Reread ' +
      '"Vector Components" in the chapter, then press <b>Try the challenges again</b>.</p>';
  }
  const missed = CHALLENGES.map((c, i) => [c, i]).filter(([c, i]) => status[i] !== 'first');
  if (missed.length) {
    content += '<p><b>Challenges not correct on the first attempt</b></p><ul>' + missed.map(([c, i]) =>
      '<li><b>Challenge ' + (i + 1) + ' (' + (status[i] === 'missed' ? 'missed' : 'correct on the second try') +
      '):</b> ' + c.given + '<br>' + c.feedback + '<br><i>Model values:</i> ' + modelText(c) + '.</li>').join('') +
      '</ul>';
  } else {
    content += '<p>Every challenge was correct on the first attempt.</p>';
  }
  content += '<p>Part A warm-up (practice, not scored): ' + warmCorrect() + ' of 8.</p>';
  content += '<p style="color:dimgray">All values are illustrative. Angles are counterclockwise from +x; ' +
    'components follow Ax = A cos θ and Az = A sin θ.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const warm = phase === 'warmup';
  const chal = phase === 'challenge';
  const answered = wAnswers[wIndex] !== undefined;
  for (const [button, name] of [[scalarButton, 'Scalar'], [vectorButton, 'Vector']]) {
    show(button, warm);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered && wAnswers[wIndex] === name;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  }
  show(nextWarmButton, warm && answered);
  nextWarmButton.html(wIndex < WARMUPS.length - 1 ? 'Next quantity' : 'Start Part B challenges');

  const c = CHALLENGES[cIndex];
  const done = chal && status[cIndex] !== undefined;
  inputs.forEach((input, k) => {
    show(input, chal && k < c.names.length);
    if (done) input.attribute('disabled', ''); else input.removeAttribute('disabled');
  });
  show(checkButton, chal && !done);
  show(nextButton, done);
  nextButton.html(cIndex < CHALLENGES.length - 1 ? 'Next challenge' : 'Show summary');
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
  const y1 = drawHeight + 8;
  fieldSpots = [];
  if (phase === 'warmup') {
    scalarButton.position(10, y1);
    vectorButton.position(10 + scalarButton.elt.offsetWidth + 8, y1);
    nextWarmButton.position(10 + scalarButton.elt.offsetWidth + vectorButton.elt.offsetWidth + 32, y1);
  } else if (phase === 'challenge') {
    // flow label, box, and unit groups left to right, wrapping to a second row
    const c = CHALLENGES[cIndex];
    const narrow = canvasWidth < 520;
    inputs.forEach(input => input.size(narrow ? 54 : 66));
    nextButton.html(narrow ? 'Next' : (cIndex < CHALLENGES.length - 1 ? 'Next challenge' : 'Show summary'));
    if (narrow && cIndex === CHALLENGES.length - 1) nextButton.html('Summary');
    textSize(15);
    let x = 10;
    let y = y1;
    for (let k = 0; k < c.names.length; k++) {
      const lw = textWidth(c.names[k] + ' =') + 6;
      const uw = textWidth(c.units[k]) + 6;
      const gw = lw + inputs[k].elt.offsetWidth + uw;
      if (x + gw > canvasWidth - 8 && x > 10) {
        x = 10;
        y += 38;
      }
      inputs[k].position(x + lw, y + 1);
      fieldSpots.push({ k: k, x: x, y: y + 15, ux: x + lw + inputs[k].elt.offsetWidth + 5 });
      x += gw + (narrow ? 8 : 14);
    }
    const button = status[cIndex] ? nextButton : checkButton;
    if (x + button.elt.offsetWidth > canvasWidth - 8) {
      x = 10;
      y += 38;
    }
    checkButton.position(x, y);
    nextButton.position(x, y);
  } else {
    retryButton.position(10, y1);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Labels and units beside the answer boxes, drawn on the canvas after the drawing region
function drawFieldLabels() {
  if (phase !== 'challenge') return;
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

// ---------- text helpers ----------

function fmt(v, dec) {
  const s = Math.abs(v) < 0.5 * Math.pow(10, -dec) ? (0).toFixed(dec) : v.toFixed(dec);
  return s.replace('-', '−');
}

function fmtTol(t) {
  return t >= 0.1 ? t.toFixed(2) : t >= 0.01 ? t.toFixed(3) : t.toFixed(4);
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

// Draw wrapped text and return the y position below it
function wrapText(str, x, y, w, lineHeight) {
  noStroke();
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  return y;
}

// Draw wrapped text in a rounded box, with an optional smaller second paragraph; return the y below it
function drawBox(str, x, y, w, background, border, lineHeight, note, noteSize, noteLead, size) {
  const lines = splitLines(str, w - 24);
  let h = lines.length * lineHeight + 14;
  let noteLines = [];
  if (note) {
    textSize(noteSize);
    noteLines = splitLines(note, w - 24);
    h += noteLines.length * noteLead + 4;
    textSize(size);
  }
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  let ty = wrapText(str, x + 12, y + 9, w - 24, lineHeight);
  if (note) {
    textSize(noteSize);
    fill('dimgray');
    wrapText(note, x + 12, ty + 4, w - 24, noteLead);
    textSize(size);
  }
  return y + h;
}

// Height of feedback paragraphs at the current text size
function measureParas(paras, w, lead) {
  let h = 0;
  for (const p of paras) {
    textStyle(p.bold ? BOLD : NORMAL);
    h += splitLines(p.t, w).length * lead + 4;
  }
  textStyle(NORMAL);
  return h - 4;
}

// Feedback paragraphs in a white rounded box; return the y below it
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
