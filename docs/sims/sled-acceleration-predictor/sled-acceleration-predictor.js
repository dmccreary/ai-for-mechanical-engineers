// Sled Acceleration Predictor - p5.js MicroSim
// CANVAS_HEIGHT: 650
// Learning objective: calculate the normal force, the friction force, and the acceleration of a
// 0.50 kg sled pulled by a string, for six combinations of pull, angle, and friction coefficient.

let canvasWidth = 400;
let drawHeight = 530;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)
let sliderLeftMargin = 150;

const M = 0.50;          // kg, sled mass
const G = 9.81;          // m/s²
const W = M * G;         // 4.905 N, the sled's weight
const TOL = 0.05;        // ± on N (N), f (N), and a (m/s²)
const MASTERY = 5;       // of 6 challenges correct on the first attempt
const RUN = 0.50;        // m, the release animation stops after this distance
const MAX_T = 1.5;       // s, or after this time
const QUESTION = 'How fast does the sled speed up?';

// The six challenges in fixed order. Model values come from solve(), not from this table.
const CHALLENGES = [
  { F: 2.0, theta: 30, mu: 0.30,
    feedback: 'N = mg − F sin θ = 4.905 − 1.000 = 3.905 N, so f = 0.30 × 3.905 = 1.17 N and a = ' +
      '(1.732 − 1.17) / 0.50 = 1.12 m/s². Using N = mg gives 0.52 m/s², which is wrong.' },
  { F: 2.0, theta: 0, mu: 0.30,
    feedback: 'The string is horizontal, so it does not change N: N = 4.905 N, f = 1.47 N, and a = ' +
      '(2.0 − 1.47) / 0.50 = 1.06 m/s².' },
  { F: 2.0, theta: 60, mu: 0.30,
    feedback: 'A steep pull lifts more weight off the bench: N = 4.905 − 1.732 = 3.17 N. The horizontal pull ' +
      'is only 1.00 N, so a = (1.00 − 0.95) / 0.50 = 0.10 m/s². A bigger angle is not always better.' },
  { F: 3.0, theta: 30, mu: 0.50,
    feedback: 'N = 4.905 − 1.50 = 3.405 N and f = 0.50 × 3.405 = 1.70 N. The horizontal pull is 2.598 N, so ' +
      'a = (2.598 − 1.70) / 0.50 = 1.79 m/s².' },
  { F: 1.5, theta: 30, mu: 0.50,
    feedback: 'The largest friction is 0.50 × 4.155 = 2.08 N, which is more than the horizontal pull of ' +
      '1.299 N, so the sled does not move. Friction equals the pull, 1.30 N, not μN.' },
  { F: 4.0, theta: 45, mu: 0.20,
    feedback: 'N = 4.905 − 2.828 = 2.077 N and f = 0.20 × 2.077 = 0.415 N. The horizontal pull is 2.828 N, ' +
      'so a = (2.828 − 0.415) / 0.50 = 4.83 m/s².' }
];

// The rules: Fx = F cos θ, Fz = F sin θ, N = m g − Fz, largest friction μN (one coefficient for
// sliding and not sliding). If Fx ≤ μN the sled stays put, a = 0 and f = Fx; otherwise f = μN and
// a = (Fx − μN) / m. Within the slider ranges Fz ≤ 4.33 N < 4.905 N, so N stays positive.
function solve(F, theta, mu) {
  const r = theta * Math.PI / 180;
  const Fx = F * Math.cos(r);
  const Fz = F * Math.sin(r);
  const N = W - Fz;
  const fmax = mu * N;
  const moves = Fx > fmax;
  return { Fx: Fx, Fz: Fz, N: N, fmax: fmax, moves: moves, f: moves ? fmax : Fx, a: moves ? (Fx - fmax) / M : 0 };
}

for (const c of CHALLENGES) c.sol = solve(c.F, c.theta, c.mu);

const FIELDS = [['N', 'N', 'Normal force N in newtons'], ['f', 'N', 'Friction force f in newtons'],
  ['a', 'm/s²', 'Acceleration a in meters per second squared']];

let mode = 'challenge';  // 'challenge', 'summary' or 'explore'
let cIndex = 0;
let attempts = CHALLENGES.map(() => []);   // per challenge: list of { values, raw, ok }
let status = [];         // per challenge: 'first', 'second' or 'missed'
let message = '';
let resetScroll = false;
let fieldSpots = [];
let playing = false;     // the sled is released only by Check or Replay
let playStart = 0;
let simTime = 0;

let inputs = [];
let checkButton, replayButton, nextButton, retryButton, exploreButton, summaryPanel;
let forceSlider, angleSlider, muSlider;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const [name, unit, aria] of FIELDS) {
    const input = createInput('');
    input.parent(document.querySelector('main'));
    input.attribute('inputmode', 'decimal');
    input.attribute('aria-label', aria);
    input.style('font-size', '15px');
    input.style('height', '24px');
    input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    inputs.push(input);
  }
  checkButton = makeButton('Check', check);
  replayButton = makeButton('Replay', replay);
  nextButton = makeButton('Next challenge', nextChallenge);
  retryButton = makeButton('Try again', restart);
  exploreButton = makeButton('Free exploration', explore);

  forceSlider = makeSlider(0, 5, 2.0, 0.5, 'Pull force F in newtons');
  angleSlider = makeSlider(0, 60, 30, 15, 'Pull angle theta in degrees');
  muSlider = makeSlider(0.05, 0.5, 0.30, 0.05, 'Friction coefficient mu');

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
  describe('A sled of mass 0.50 kg on a bench is pulled by a string at an angle above horizontal. For six ' +
    'challenges, type the normal force, the friction force, and the acceleration, then press Check to ' +
    'release the sled and see the full free-body diagram with weight, normal force, pull, and friction ' +
    'arrows labeled. After the challenges, sliders for pull, angle, and friction coefficient unlock.', LABEL);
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

function makeSlider(lo, hi, value, step, aria) {
  const slider = createSlider(lo, hi, value, step);
  slider.parent(document.querySelector('main'));
  slider.attribute('aria-label', aria);
  slider.input(() => redraw());
  return slider;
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
  text('Sled Acceleration Predictor', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (mode === 'summary') {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  let y;

  if (mode === 'explore') {
    const F = forceSlider.value(), theta = angleSlider.value(), mu = muSlider.value();
    const sol = solve(F, theta, mu);
    y = drawHeader('Free exploration (not scored)', '', 42);
    y = drawScene({ F: F, theta: theta, mu: mu, sol: sol }, y, w, narrow, true, 0) + 6;
    textSize(small);
    const paras = [{ t: 'Fx = ' + fmt(sol.Fx, 3) + ' N and Fz = ' + fmt(sol.Fz, 3) + ' N. N = 4.905 − ' +
      fmt(sol.Fz, 3) + ' = ' + fmt(sol.N, 3) + ' N. Largest friction μN = ' + fmt(sol.fmax, 3) + ' N.',
      color: 'black' }];
    if (sol.moves) {
      paras.push({ t: 'The sled slides: f = μN = ' + fmt(sol.f, 2) + ' N and a = (' + fmt(sol.Fx, 3) + ' − ' +
        fmt(sol.f, 3) + ') / 0.50 = ' + fmt(sol.a, 2) + ' m/s².', color: 'seagreen', bold: true });
    } else {
      paras.push({ t: 'The sled does not move: the pull\'s x part, ' + fmt(sol.Fx, 2) + ' N, is not more than ' +
        'μN, so friction just matches it, f = ' + fmt(sol.f, 2) + ' N, and a = 0.', color: 'chocolate', bold: true });
    }
    y = drawParas(paras, margin, y, w, lead);
    contentBottom = y;
    drawSliderLabels();
    return;
  }

  // challenge mode: advance the release clock only while playing
  const c = CHALLENGES[cIndex];
  if (playing) {
    simTime = (millis() - playStart) / 1000;
    const tEnd = releaseEnd(c.sol.a);
    if (simTime >= tEnd) {
      simTime = tEnd;
      playing = false;
      noLoop();
    }
  }

  y = drawHeader('Challenge ' + (cIndex + 1) + ' of 6', 'First-attempt correct: ' + firstCount() + ' of 6', 42);
  const given = 'Pull F = ' + c.F.toFixed(1) + ' N at θ = ' + c.theta + '° above +x, μ = ' + c.mu.toFixed(2) +
    '. Sled 0.50 kg, weight 4.905 N (g = 9.81 m/s²).';
  const note = 'N and f are sizes in N; a is in m/s², + toward +x. Each within ±0.05.';
  y = drawBox(given, QUESTION, note, margin, y, w, narrow ? 15 : 16, small) + 6;

  const shown = attempts[cIndex].length > 0;
  y = drawScene(c, y, w, narrow, shown, shown ? 0.5 * c.sol.a * simTime * simTime : 0) + 6;

  textSize(small);
  const paras = feedbackParas(c);
  if (paras.length) y = drawParas(paras, margin, y, w, lead);
  contentBottom = y;
  drawFieldLabels();
}

// Time at which the release animation stops
function releaseEnd(a) {
  if (a <= 0) return 0;
  return Math.min(MAX_T, Math.sqrt(2 * RUN / a));
}

// ---------- scene: bench, sled, and free-body diagram ----------

function drawScene(c, y0, w, narrow, full, xMoved) {
  const h = narrow ? 172 : 200;
  const s = narrow ? 14 : 17;              // pixels per newton, the same for every arrow
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(margin, y0, w, h, 6);

  const benchY = y0 + h - 4 - W * s + 13;  // leaves room for the weight arrow below the sled
  const boxW = 50, boxH = 26;
  const cx0 = margin + 110;
  const pxPerM = (canvasWidth - margin - 120 - cx0) / RUN;
  const cx = cx0 + xMoved * pxPerM;
  const cy = benchY - boxH / 2;

  // readout
  noStroke();
  fill('black');
  textSize(14);
  if (mode === 'challenge') {
    const v = c.sol.a * simTime;
    text('t = ' + simTime.toFixed(2) + ' s    x = ' + xMoved.toFixed(3) + ' m    v = ' + v.toFixed(2) + ' m/s',
      margin + 8, y0 + 6);
    fill('dimgray');
    textSize(13);
    textAlign(RIGHT, TOP);
    if (!narrow) text(full ? (playing ? 'released' : 'press Replay to release again') : 'N and f appear after Check',
      margin + w - 8, y0 + 7);
    textAlign(LEFT, TOP);
  }

  // bench, with a start mark and 0.1 m ticks
  fill('burlywood');
  stroke('peru');
  strokeWeight(1);
  rect(margin + 6, benchY, w - 12, 8);
  stroke('saddlebrown');
  for (let k = 0; k <= 5; k++) {
    const x = cx0 + k * 0.1 * pxPerM;
    line(x, benchY, x, benchY + 8);
  }

  // the sled
  fill('lightsteelblue');
  stroke('steelblue');
  strokeWeight(1.5);
  rect(cx - boxW / 2, benchY - boxH, boxW, boxH, 4);

  const sol = c.sol;
  const r = c.theta * Math.PI / 180;
  const ax = cx + boxW / 2, ay = cy;      // the string is tied to the front of the sled
  // weight and pull are always shown; normal force and friction only after Check
  arrow(cx, cy, cx, cy + W * s, 'firebrick');
  label('W = 4.91 N', cx + 6, cy + W * s - 16, LEFT, 'firebrick');
  if (c.F > 0) {
    const tx = ax + c.F * Math.cos(r) * s, ty = ay - c.F * Math.sin(r) * s;
    if (full && c.theta > 0) {
      // dashed components of the pull
      stroke('dimgray');
      strokeWeight(1);
      drawingContext.setLineDash([4, 4]);
      line(ax, ay, tx, ay);
      line(tx, ay, tx, ty);
      drawingContext.setLineDash([]);
    }
    arrow(ax, ay, tx, ty, 'darkorange');
    label('T = ' + c.F.toFixed(1) + ' N', tx + 6, ty - (c.theta > 0 ? 14 : 22), LEFT, 'darkorange');
  }
  if (full) {
    arrow(cx, cy, cx, cy - sol.N * s, 'royalblue');
    // keep the label above the sled even when N is small
    label('N = ' + fmt(sol.N, 2) + ' N', cx - 6, Math.min(cy - sol.N * s, cy - boxH / 2 - 10), RIGHT, 'royalblue');
    if (sol.f > 0.0005) {
      const fx = cx - boxW / 2;
      arrow(fx, benchY - 3, fx - sol.f * s, benchY - 3, 'seagreen');
    }
    label('f = ' + fmt(sol.f, 2) + ' N', cx - boxW / 2 - 4, benchY + 18, RIGHT, 'seagreen');   // below the bench
    if (!sol.moves) {
      noStroke();
      fill('chocolate');
      textSize(14);
      textStyle(BOLD);
      textAlign(RIGHT, BOTTOM);
      text('The sled does not move.', margin + w - 8, y0 + h - 6);   // bottom right, clear of the arrows
      textStyle(NORMAL);
      textAlign(LEFT, TOP);
    }
  }
  return y0 + h;
}

// Text label clamped inside the scene
function label(str, x, y, align, col) {
  noStroke();
  fill(col);
  textSize(14);
  const tw = textWidth(str);
  let left = align === RIGHT ? x - tw : x;
  left = Math.min(Math.max(left, margin + 4), canvasWidth - margin - 4 - tw);
  textAlign(LEFT, TOP);
  text(str, left, y - 7);
}

function arrow(x1, y1, x2, y2, col) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return;
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const head = Math.min(10, len * 0.6);
  stroke(col);
  strokeWeight(3);
  line(x1, y1, x2 - ux * head * 0.7, y2 - uy * head * 0.7);
  noStroke();
  fill(col);
  triangle(x2, y2, x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5,
    x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5);
}

// ---------- feedback ----------

function feedbackParas(c) {
  const tries = attempts[cIndex];
  const st = status[cIndex];
  const paras = [];
  if (message) paras.push({ t: message, color: 'firebrick' });
  if (tries.length === 0) {
    if (!message) paras.push({ t: 'Set up the vertical balance, then friction, then the horizontal balance. ' +
      'Type N, f, and a below and press Check to release the sled.', color: 'black' });
    return paras;
  }
  const last = tries[tries.length - 1];
  const marks = FIELDS.map(([n, u], k) => n + ' = ' + last.raw[k] + ' ' + u + (last.ok[k] ? ' ✓' : ' ✗'));
  if (!(st === 'missed' && canvasWidth < 560)) {
    paras.push({ t: (tries.length === 1 ? 'Your values: ' : 'Your second try: ') + marks.join(', '), color: 'black' });
  }
  if (st === 'first' || st === 'second') {
    paras.push({ t: '✓ Correct' + (st === 'second' ? ' on the second try' : '') + '. Model values: ' +
      modelText(c) + '.', color: 'seagreen', bold: true });
  } else if (st === 'missed') {
    paras.push({ t: '✗ Missed. Model values: ' + modelText(c) + '.', color: 'chocolate', bold: true });
    paras.push({ t: 'Worked steps: ' + c.feedback, color: 'black' });
  } else {
    paras.push({ t: '✗ Not yet. ' + c.feedback, color: 'chocolate' });
    const hint = diagnose(c, last.values);
    if (hint) paras.push({ t: hint, color: 'black' });
    if (canvasWidth >= 560) paras.push({ t: 'Fix your values and press Check once more.', color: 'dimgray' });
  }
  return paras;
}

// Hints for the misconceptions the spec names
function diagnose(c, v) {
  const sol = c.sol;
  const near = (a, b) => Math.abs(a - b) <= TOL;
  if (c.theta > 0 && near(v[0], W)) {
    return 'N equals the weight only when nothing else pushes or pulls vertically. Here the string lifts ' +
      'F sin θ = ' + fmt(sol.Fz, 3) + ' N.';
  }
  if (!sol.moves && near(v[1], sol.fmax)) {
    return 'μN is the largest friction can be. When the pull\'s x part is smaller than μN, friction only ' +
      'matches it.';
  }
  if (near(v[2], sol.Fx / M)) return 'That acceleration ignores friction. Subtract f from the pull\'s x part first.';
  if (v[2] < 0) return 'Friction only resists sliding, so it cannot drive the sled backward. The smallest a is 0.';
  return null;
}

function modelText(c) {
  const sol = c.sol;
  return 'N = ' + fmt(sol.N, 2) + ' N, f = ' + fmt(sol.f, 2) + ' N, a = ' + fmt(sol.a, 2) + ' m/s²';
}

// ---------- interaction ----------

function readNumber(raw) {
  const s = String(raw).trim().replace(/−/g, '-').replace(',', '.');
  const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
  return m ? { raw: m[0], value: Number(m[0]) } : null;
}

function check() {
  if (mode !== 'challenge' || status[cIndex]) return;
  const c = CHALLENGES[cIndex];
  const nums = [];
  for (let k = 0; k < FIELDS.length; k++) {
    const n = readNumber(inputs[k].value());
    if (!n) {
      message = String(inputs[k].value()).trim() === '' ? 'Fill in every box before you check. ' +
        FIELDS[k][0] + ' is empty.' : FIELDS[k][0] + ' is not a number. Type a number such as 1.25.';
      refresh();
      return;
    }
    nums.push(n);
  }
  message = '';
  const model = [c.sol.N, c.sol.f, c.sol.a];
  const values = nums.map(n => n.value);
  const ok = values.map((v, k) => Math.abs(v - model[k]) <= TOL + 1e-9);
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
  if (mode !== 'challenge' || attempts[cIndex].length === 0) return;
  simTime = 0;
  if (releaseEnd(CHALLENGES[cIndex].sol.a) > 0) {
    playStart = millis();
    playing = true;
    loop();
  } else {
    redraw();
  }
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
  inputs.forEach(input => input.value(''));
}

function nextChallenge() {
  if (cIndex < CHALLENGES.length - 1) {
    startChallenge(cIndex + 1);
  } else {
    stopPlayback();
    mode = 'summary';
    showSummary();
  }
  refresh();
}

function restart() {
  attempts = CHALLENGES.map(() => []);
  status = [];
  mode = 'challenge';
  startChallenge(0);
  refresh();
}

function explore() {
  mode = 'explore';
  forceSlider.value(2.0);
  angleSlider.value(30);
  muSlider.value(0.30);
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
    content += '<p><b>Mastery not yet reached.</b> Mastery is 5 of 6 on the first attempt. Reread ' +
      '"Friction" and "Newton\'s Second Law" in the chapter, then press <b>Try again</b>.</p>';
  }
  const missed = CHALLENGES.map((c, i) => [c, i]).filter(([c, i]) => status[i] !== 'first');
  if (missed.length) {
    content += '<p><b>Challenges not correct on the first attempt</b></p><ul>' + missed.map(([c, i]) =>
      '<li><b>Challenge ' + (i + 1) + ' (' + (status[i] === 'missed' ? 'missed' : 'correct on the second try') +
      '):</b> F = ' + c.F.toFixed(1) + ' N at ' + c.theta + '°, μ = ' + c.mu.toFixed(2) + '.<br>' + c.feedback +
      '<br><i>Model values:</i> ' + modelText(c) + '.</li>').join('') + '</ul>';
  } else {
    content += '<p>Every challenge was correct on the first attempt.</p>';
  }
  content += '<p>Press <b>Free exploration</b> to change the pull, angle, and friction coefficient yourself. ' +
    'Exploration is not scored.</p>';
  content += '<p style="color:dimgray">Challenge 1 is the chapter\'s worked example; the others are ' +
    'illustrative. One coefficient μ is used for sliding and not sliding.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const chal = mode === 'challenge';
  const done = chal && status[cIndex] !== undefined;
  inputs.forEach(input => {
    show(input, chal);
    if (done) input.attribute('disabled', ''); else input.removeAttribute('disabled');
  });
  show(checkButton, chal && !done);
  show(replayButton, chal && attempts[cIndex].length > 0);
  show(nextButton, done);
  show(retryButton, mode !== 'challenge');
  show(exploreButton, mode === 'summary');
  for (const slider of [forceSlider, angleSlider, muSlider]) show(slider, mode === 'explore');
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
    exploreButton.position(10 + retryButton.elt.offsetWidth + 10, y1);
  } else if (mode === 'explore') {
    const sw = Math.max(80, canvasWidth - sliderLeftMargin - margin - retryButton.elt.offsetWidth - 14);
    [forceSlider, angleSlider, muSlider].forEach((slider, k) => {
      slider.position(sliderLeftMargin, y1 + 4 + k * 38);
      slider.size(sw);
    });
    retryButton.position(canvasWidth - margin - retryButton.elt.offsetWidth, y1);
  } else {
    inputs.forEach(input => input.size(narrow ? 52 : 64));
    nextButton.html(cIndex < CHALLENGES.length - 1 ? (narrow ? 'Next' : 'Next challenge') :
      (narrow ? 'Summary' : 'Show summary'));
    textSize(15);
    let x = 10;
    let y = y1;
    for (let k = 0; k < FIELDS.length; k++) {
      const lw = textWidth(FIELDS[k][0] + ' =') + 5;
      const uw = textWidth(FIELDS[k][1]) + 4;
      const gw = lw + inputs[k].elt.offsetWidth + uw;
      if (x + gw > canvasWidth - 8 && x > 10) {
        x = 10;
        y += 38;
      }
      inputs[k].position(x + lw, y + 1);
      fieldSpots.push({ k: k, x: x, y: y + 15, ux: x + lw + inputs[k].elt.offsetWidth + 4 });
      x += gw + (narrow ? 10 : 14);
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
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  for (const spot of fieldSpots) {
    text(FIELDS[spot.k][0] + ' =', spot.x, spot.y);
    text(FIELDS[spot.k][1], spot.ux, spot.y);
  }
  textAlign(LEFT, TOP);
}

function drawSliderLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  const y = drawHeight + 8 + 13;
  text('Pull F: ' + forceSlider.value().toFixed(1) + ' N', 10, y);
  text('Angle θ: ' + angleSlider.value() + '°', 10, y + 38);
  text('Friction μ: ' + muSlider.value().toFixed(2), 10, y + 76);
  textAlign(LEFT, TOP);
}

// ---------- shared drawing ----------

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

// Fixed decimals with a true minus sign
function fmt(v, dec) {
  if (Math.abs(v) < 0.5 * Math.pow(10, -dec)) return (0).toFixed(dec);
  return (v < 0 ? '−' : '') + Math.abs(v).toFixed(dec);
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

// The challenge box: givens, bold question, and a smaller note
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
