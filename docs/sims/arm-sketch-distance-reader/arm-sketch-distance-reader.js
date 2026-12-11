// Arm Sketch Distance Reader - p5.js MicroSim
// CANVAS_HEIGHT: 570
// Learning objective: calculate the horizontal distance and the pod torque
// from an engineering sketch of the arm at three angles.

let canvasWidth = 400;
let drawHeight = 520;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

// Illustrative values from the chapter's worked example
const POD_MASS = 0.050;    // kg
const G = 9.81;            // m/s²
const LINK = 0.150;        // m
const WEIGHT = POD_MASS * G;   // 0.4905 N
const TOL_D = 0.002;       // m
const TOL_T = 0.002;       // N·m
const MASTERY = 5;

const QUESTION = "How far, horizontally, is the pod's weight from the shoulder axis?";

const SKETCHES = [
  { name: 'A', angle: 0, dText: '0.150', tText: '0.074',
    why: 'The link is horizontal, so d = 0.150 m and τ = 0.4905 × 0.150 = 0.0736 N·m.' },
  { name: 'B', angle: 30, dText: '0.130', tText: '0.064',
    why: 'd = 0.150 cos 30° = 0.1299 m, so τ = 0.4905 × 0.1299 = 0.0637 N·m.' },
  { name: 'C', angle: 60, dText: '0.075', tText: '0.037',
    why: 'd = 0.150 cos 60° = 0.075 m, so τ = 0.4905 × 0.075 = 0.0368 N·m.' }
];
const COLORS = ['steelblue', 'darkorange', 'seagreen'];

// d = L cos θ and τ = m g d, computed rather than copied
function trueD(s) {
  return LINK * Math.cos(s.angle * Math.PI / 180);
}
function trueT(s) {
  return WEIGHT * trueD(s);
}

let index = 0;
let answers = [];       // { d, t } per sketch, first try only
let finished = false;
let message = '';

let dInput, tInput, checkButton, nextButton, retryButton;
let labels = { d: 'd (m):', t: 'τ (N·m):', dx: 10, tx: 0 };

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  dInput = makeInput('Horizontal distance d in meters');
  tInput = makeInput('Pod torque in newton meters');
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next sketch', nextSketch);
  retryButton = makeButton('Try again', restart);

  noLoop();
  restart();
  describe('An engineering sketch of a servo arm: the shoulder axis O, a 0.150 m link at an angle, a ' +
    '50 g pod at the tip, and its weight arrow pointing down. A horizontal dimension line from O to ' +
    'the weight line is unlabeled. Type the horizontal distance and the torque for three angles.', LABEL);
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

function makeInput(ariaLabel) {
  const input = createInput('');
  input.parent(document.querySelector('main'));
  input.attribute('aria-label', ariaLabel);
  input.attribute('inputmode', 'decimal');
  input.size(62);
  input.style('font-size', '15px');
  input.style('height', '24px');
  input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  return input;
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
  text('Arm Sketch Distance Reader', canvasWidth / 2, 10);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);

  if (finished) drawSummary();
  else drawSketchView();
  drawControlLabels();
}

// ---------- one sketch ----------

function drawSketchView() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const s = SKETCHES[index];
  const answer = answers[index];

  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  let y = wrapText(QUESTION, margin, 42, w, 20);
  textStyle(NORMAL);
  textSize(14);
  fill('dimgray');
  y = wrapText('Illustrative: pod 0.050 kg, link 0.150 m, g = 9.81 m/s². Ignore the link\'s own weight. ' +
    'Torque τ = m·g·d.', margin, y + 2, w, 18) + 6;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Sketch ' + s.name + ' of 3:  θ = ' + s.angle + '°', margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of 6', canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  y = drawSketch(s, y, answer !== undefined) + 6;

  textSize(small);
  if (answer !== undefined) {
    const lines = feedbackLines(index);
    const allRight = answerOk(index, 'd') && answerOk(index, 't');
    drawBox(lines, margin, y, w, allRight ? 'honeydew' : 'seashell', allRight ? 'seagreen' : 'chocolate', lead);
  } else if (message) {
    drawBox([message], margin, y, w, 'lightyellow', 'goldenrod', lead);
  } else {
    fill('black');
    wrapText('Read the sketch. Type d in meters and the torque in N·m below, then press Check. ' +
      'You get one try per sketch.', margin, y, w, lead);
  }
}

// The engineering sketch: axis O, link, angle, pod, weight arrow, and dimension line d
function drawSketch(s, top, revealed) {
  const narrow = canvasWidth < 520;
  const L = narrow ? 120 : 180;            // link length in pixels
  const a = s.angle * Math.PI / 180;
  const ox = margin + 40;
  const oy = top + Math.round(L * Math.sin(Math.PI / 3)) + 30;   // room for the 60° sketch
  const tipX = ox + L * Math.cos(a);
  const tipY = oy - L * Math.sin(a);
  const dimY = oy + 44;
  const color = COLORS[index];

  // panel
  const panelH = dimY + 30 - top;
  fill('white');
  stroke('lightsteelblue');
  rect(margin, top, canvasWidth - 2 * margin, panelH, 6);

  // horizontal reference and angle arc
  stroke('silver');
  drawingContext.setLineDash([4, 4]);
  line(ox, oy, ox + L + 20, oy);
  // the weight's line of action, extended down to the dimension line
  stroke('gray');
  line(tipX, tipY, tipX, dimY + 8);
  drawingContext.setLineDash([]);
  if (s.angle > 0) {
    noFill();
    stroke('dimgray');
    arc(ox, oy, 70, 70, -a, 0);
    noStroke();
    fill('black');
    textSize(14);
    text(s.angle + '°', ox + 40 * Math.cos(a / 2) + 2, oy - 40 * Math.sin(a / 2) - 8);
  }

  // link with its length label
  stroke(color);
  strokeWeight(5);
  line(ox, oy, tipX, tipY);
  strokeWeight(1);
  noStroke();
  fill('black');
  textSize(14);
  push();
  translate((ox + tipX) / 2, (oy + tipY) / 2);
  rotate(-a);
  textAlign(CENTER, BOTTOM);
  text('link 0.150 m', 0, -6);
  pop();
  textAlign(LEFT, TOP);

  // weight arrow from the pod
  const arrowTop = tipY + 11;
  const arrowLen = 34;
  stroke('firebrick');
  strokeWeight(2.5);
  line(tipX, arrowTop, tipX, arrowTop + arrowLen);
  noStroke();
  fill('firebrick');
  triangle(tipX - 5, arrowTop + arrowLen - 8, tipX + 5, arrowTop + arrowLen - 8, tipX, arrowTop + arrowLen + 1);
  strokeWeight(1);
  textSize(14);
  text('weight m·g', tipX + 8, arrowTop + arrowLen / 2 - 6);

  // pod and axis
  stroke('black');
  fill(color);
  rectMode(CENTER);
  rect(tipX, tipY, 20, 20, 3);
  rectMode(CORNER);
  noStroke();
  fill('black');
  text('pod 0.050 kg', tipX + 14, tipY - 22);
  stroke('black');
  fill('white');
  circle(ox, oy, 14);
  fill('black');
  circle(ox, oy, 4);
  noStroke();
  textStyle(BOLD);
  text('O', ox - 24, oy - 8);
  textStyle(NORMAL);

  // dimension line d from O to the weight line (unlabeled until the answer is checked)
  stroke('black');
  line(ox, oy + 10, ox, dimY + 8);
  line(ox, dimY, tipX, dimY);
  noStroke();
  fill('black');
  triangle(ox, dimY, ox + 8, dimY - 4, ox + 8, dimY + 4);
  triangle(tipX, dimY, tipX - 8, dimY - 4, tipX - 8, dimY + 4);
  const label = revealed ? 'd = ' + s.dText + ' m' : 'd = ?';
  textSize(15);
  textStyle(BOLD);
  textAlign(CENTER, TOP);
  fill(revealed ? 'seagreen' : 'black');
  text(label, (ox + tipX) / 2, dimY + 5);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  return top + panelH;
}

// ---------- checking ----------

function answerOk(i, which) {
  const a = answers[i];
  const s = SKETCHES[i];
  if (!a) return false;
  if (which === 'd') return Math.abs(a.d - trueD(s)) <= TOL_D + 1e-9;
  // The torque is accepted when it is right for the sketch, or right for the learner's own d,
  // so that one wrong distance does not cause a second wrong answer.
  return Math.abs(a.t - trueT(s)) <= TOL_T + 1e-9 || Math.abs(a.t - WEIGHT * a.d) <= TOL_T + 1e-9;
}

function countCorrect() {
  let n = 0;
  answers.forEach((a, i) => { if (answerOk(i, 'd')) n++; if (answerOk(i, 't')) n++; });
  return n;
}

function fmtUser(x) {
  return String(Number(x.toPrecision(6)));
}

function feedbackLines(i) {
  const a = answers[i];
  const s = SKETCHES[i];
  const out = [];
  if (answerOk(i, 'd')) {
    out.push('d: ✓ Correct: ' + s.dText + ' m.');
  } else if (s.angle > 0 && Math.abs(a.d - LINK) <= TOL_D + 1e-9) {
    out.push('d: ✗ Not quite: 0.150 m is the link length. The weight acts straight down, so use the ' +
      'horizontal distance.');
  } else {
    let t = 'd: ✗ Not quite: you typed ' + fmtUser(a.d) + ' m; the distance is ' + s.dText + ' m.';
    if (a.d > 1) t += ' The box asks for meters, not millimeters.';
    out.push(t);
  }
  const tKey = Math.abs(a.t - trueT(s)) <= TOL_T + 1e-9;
  if (answerOk(i, 't') && tKey) {
    out.push('τ: ✓ Correct: ' + s.tText + ' N·m.');
  } else if (answerOk(i, 't')) {
    out.push('τ: ✓ Correct for your d (0.4905 × ' + fmtUser(a.d) + ' = ' + (WEIGHT * a.d).toFixed(4) +
      ' N·m). With the correct d it is ' + s.tText + ' N·m.');
  } else {
    out.push('τ: ✗ Not quite: you typed ' + fmtUser(a.t) + ' N·m; the torque is ' + s.tText + ' N·m.');
  }
  out.push(s.why);
  return out;
}

// ---------- summary ----------

function drawSummary() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const score = countCorrect();
  let y = 42;
  textSize(18);
  textStyle(BOLD);
  fill('black');
  y = wrapText('Correct: ' + score + ' of 6' + (score >= MASTERY ? '   ✓ Mastery reached'
    : '   Mastery is 5 of 6. Try again.'), margin, y, w, 24) + 4;
  textStyle(NORMAL);

  // the three arms from one axis
  const L = narrow ? 130 : 170;
  const ox = margin + 30;
  const oy = y + Math.round(L * Math.sin(Math.PI / 3)) + 14;
  const baseY = oy + 26;
  stroke('silver');
  drawingContext.setLineDash([4, 4]);
  line(ox, oy, ox + L + 14, oy);
  drawingContext.setLineDash([]);
  SKETCHES.forEach((s, i) => {
    const a = s.angle * Math.PI / 180;
    const tx = ox + L * Math.cos(a);
    const ty = oy - L * Math.sin(a);
    stroke(COLORS[i]);
    strokeWeight(4);
    line(ox, oy, tx, ty);
    strokeWeight(1);
    drawingContext.setLineDash([3, 3]);
    line(tx, ty, tx, baseY);
    drawingContext.setLineDash([]);
    noStroke();
    fill(COLORS[i]);
    rectMode(CENTER);
    rect(tx, ty, 14, 14, 2);
    rectMode(CORNER);
    textSize(14);
    textStyle(BOLD);
    text(s.name, tx + 11, ty - 8);
    textStyle(NORMAL);
  });
  stroke('black');
  fill('white');
  circle(ox, oy, 12);
  noStroke();
  fill('black');
  textSize(14);
  text('O', ox - 22, oy - 8);

  // the table, beside the arms when wide and below them when narrow
  const tableX = narrow ? margin : ox + L + 40;
  let ty = narrow ? baseY + 26 : y + 6;
  const tableW = canvasWidth - margin - tableX;
  const cols = narrow ? [0, 0.2, 0.4, 0.6, 0.8] : [0, 0.18, 0.39, 0.6, 0.8];
  const header = ['Sketch', 'd (m)', 'τ (N·m)', 'Your d', 'Your τ'];
  textSize(narrow ? 13 : 14);
  textStyle(BOLD);
  header.forEach((h, k) => text(h, tableX + cols[k] * tableW, ty));
  textStyle(NORMAL);
  ty += 22;
  SKETCHES.forEach((s, i) => {
    const a = answers[i];
    fill(COLORS[i]);
    textStyle(BOLD);
    text(s.name + ' ' + s.angle + '°', tableX, ty);
    textStyle(NORMAL);
    fill('black');
    text(s.dText, tableX + cols[1] * tableW, ty);
    text(s.tText, tableX + cols[2] * tableW, ty);
    text((answerOk(i, 'd') ? '✓ ' : '✗ ') + fmtUser(a.d), tableX + cols[3] * tableW, ty);
    text((answerOk(i, 't') ? '✓ ' : '✗ ') + fmtUser(a.t), tableX + cols[4] * tableW, ty);
    ty += 22;
  });

  textSize(narrow ? 14 : 15);
  const lead = narrow ? 18 : 20;
  const textTop = Math.max(baseY + 26, ty) + (narrow ? 4 : 10);
  fill('black');
  wrapText('The link is 0.150 m in every sketch, but the horizontal distance d = 0.150 cos θ shrinks as ' +
    'the arm rises, so the torque falls from 0.074 to 0.037 N·m. The horizontal pose is the worst case.',
    margin, textTop, w, lead);
}

// ---------- interaction ----------

function readNumber(input) {
  const raw = String(input.value()).trim().replace(',', '.');
  if (raw === '') return null;
  const value = Number(raw);
  return isFinite(value) ? value : null;
}

function check() {
  if (finished || answers[index] !== undefined) return;
  const d = readNumber(dInput);
  const t = readNumber(tInput);
  if (d === null || t === null) {
    message = 'Type both numbers, d in meters (such as 0.1) and the torque in N·m, then press Check.';
    redraw();
    return;
  }
  answers[index] = { d: d, t: t };
  message = '';
  refresh();
}

function nextSketch() {
  if (index < SKETCHES.length - 1) {
    index++;
    dInput.value('');
    tInput.value('');
  } else {
    finished = true;
  }
  message = '';
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  finished = false;
  message = '';
  dInput.value('');
  tInput.value('');
  refresh();
}

function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(dInput, !finished);
  show(tInput, !finished);
  for (const input of [dInput, tInput]) {
    if (answered) input.attribute('disabled', ''); else input.removeAttribute('disabled');
  }
  show(checkButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < SKETCHES.length - 1 ? 'Next sketch' : 'Show summary');
  show(retryButton, finished);
  layoutControls();
  redraw();
}

function layoutControls() {
  const y = drawHeight + 10;
  textSize(15);
  labels.dx = 10;
  const dInputX = labels.dx + textWidth(labels.d) + 6;
  dInput.position(dInputX, y + 2);
  labels.tx = dInputX + dInput.elt.offsetWidth + 14;
  const tInputX = labels.tx + textWidth(labels.t) + 6;
  tInput.position(tInputX, y + 2);
  const bx = tInputX + tInput.elt.offsetWidth + 10;
  checkButton.position(bx, y);
  nextButton.position(bx, y);
  retryButton.position(10, y);
}

function drawControlLabels() {
  if (finished) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text(labels.d, labels.dx, drawHeight + 25);
  text(labels.t, labels.tx, drawHeight + 25);
  textAlign(LEFT, TOP);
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

// Draw a list of paragraphs, wrapped, in a rounded box, and return the y position below it
function drawBox(paragraphs, x, y, w, background, border, lineHeight) {
  const count = paragraphs.reduce((n, p) => n + splitLines(p, w - 24).length, 0);
  const h = count * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  let ty = y + 9;
  for (const p of paragraphs) ty = wrapText(p, x + 12, ty, w - 24, lineHeight);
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
