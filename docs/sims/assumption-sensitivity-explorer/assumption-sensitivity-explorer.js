// Assumption Sensitivity Explorer - p5.js MicroSim
// CANVAS_HEIGHT: 650
// Learning objective: examine how the assumptions "the link has no mass" and
// "the arm is horizontal" change the required shoulder torque, by predicting
// the verdict at a 25 g link and the largest link mass that still passes.

let canvasWidth = 400;
let drawHeight = 530;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let sliderLeftMargin = 150;

// Illustrative values from the chapter's worked example
const G = 9.81;              // m/s²
const POD_MASS = 0.050;      // kg, at the tip
const LINK_LENGTH = 0.150;   // m
const LINK_ARM = 0.075;      // m, the link's weight acts at its midpoint
const LIMIT = 0.09;          // N·m, half of the 0.18 N·m stall torque
const BAR_MAX = 0.12;        // N·m, right end of the torque bar
const PREDICT_MASS = 25;     // g, the mass asked about in Prediction 1
const BREAK_EVEN_GUESS = 22; // g, the whole-gram answer for Prediction 2
const TOLERANCE = 3;         // g

// Pod and link torques in N·m; the angle is in degrees above horizontal.
// At 90 degrees cos is exactly 0, so the weight lines pass through the axis.
function cosDeg(angle) {
  return angle === 90 ? 0 : Math.cos(angle * Math.PI / 180);
}
function podTorque(angle) {
  return G * cosDeg(angle) * POD_MASS * LINK_LENGTH;
}
function linkTorque(massGrams, angle) {
  return G * cosDeg(angle) * (massGrams / 1000) * LINK_ARM;
}
function totalTorque(massGrams, angle) {
  return podTorque(angle) + linkTorque(massGrams, angle);
}
// Link mass in grams at which the torque equals the limit (null = no limit)
function breakEven(angle) {
  const c = cosDeg(angle);
  if (c === 0) return null;
  return (LIMIT / (G * c) - POD_MASS * LINK_LENGTH) / LINK_ARM * 1000;
}

let stage = 0;            // 0: Prediction 1, 1: Prediction 2, 2: revealed
let pendingVerdict = null;
let prediction1 = null;   // 'Pass' or 'Fail'
let prediction2 = null;   // whole grams
let message = '';

let massSlider, angleSlider, passButton, failButton, commitButton;
let massInput, commit2Button, startOverButton;
let rowLabel = '';

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  massSlider = createSlider(0, 60, 0, 5);
  massSlider.parent(document.querySelector('main'));
  massSlider.attribute('aria-label', 'Link mass in grams');
  massSlider.input(() => redraw());

  angleSlider = createSlider(0, 90, 0, 15);
  angleSlider.parent(document.querySelector('main'));
  angleSlider.attribute('aria-label', 'Arm angle above horizontal in degrees');
  angleSlider.input(() => redraw());

  passButton = makeButton('Pass', () => chooseVerdict('Pass'));
  failButton = makeButton('Fail', () => chooseVerdict('Fail'));
  commitButton = makeButton('Commit', commitPrediction1);

  massInput = createInput('');
  massInput.parent(document.querySelector('main'));
  massInput.attribute('aria-label', 'Largest passing link mass in grams');
  massInput.attribute('inputmode', 'numeric');
  massInput.size(48);
  massInput.style('font-size', '15px');
  massInput.style('height', '24px');
  massInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') commitPrediction2(); });
  commit2Button = makeButton('Commit', commitPrediction2);

  startOverButton = makeButton('Start over', startOver);

  noLoop();
  startOver();
  describe('A shoulder servo holds a 50 g sensor pod at the end of a 150 mm link. A torque bar ' +
    'compares the required torque with a 0.09 N·m limit. Predict the verdict for a 25 g link and ' +
    'the largest link mass that still passes, then move the link mass and arm angle sliders.', LABEL);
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

function fmt4(x) {
  return x.toFixed(4);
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
  text('Assumption Sensitivity Explorer', canvasWidth / 2, 10);
  textAlign(LEFT, TOP);

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  textSize(narrow ? 15 : 16);
  let y = wrapText('If the link weighs 25 g, does the design still pass?', margin, 42, w, 20);
  textStyle(NORMAL);
  textSize(14);
  fill('dimgray');
  y = wrapText('Illustrative: pod 50 g at the tip of a 150 mm link, g = 9.81 m/s², ' +
    'limit 0.09 N·m (half of a 0.18 N·m stall torque).', margin, y + 2, w, 18);

  const mass = massSlider.value();
  const angle = angleSlider.value();
  y = drawArmAndNumbers(y + 6, mass, angle);
  y = drawTorqueBar(y + 4, mass, angle);
  drawFeedback(y + 8);
  drawControlLabels(mass, angle);
}

// ---------- arm sketch and numbers ----------

function drawArmAndNumbers(top, mass, angle) {
  const narrow = canvasWidth < 560;
  const armW = narrow ? 150 : Math.min(300, (canvasWidth - 2 * margin) * 0.48);
  const L = narrow ? 86 : 120;                 // link length in pixels
  const armH = L + 86;
  const ox = margin + 24;
  const oy = top + L + 16;
  const a = angle * Math.PI / 180;
  const tipX = ox + L * cosDeg(angle);
  const tipY = oy - L * Math.sin(a);
  const midX = (ox + tipX) / 2;
  const midY = (oy + tipY) / 2;

  // horizontal reference line and angle arc
  stroke('silver');
  strokeWeight(1);
  drawingContext.setLineDash([4, 4]);
  line(ox, oy, ox + L + 10, oy);
  drawingContext.setLineDash([]);
  if (angle > 0) {
    noFill();
    stroke('gray');
    arc(ox, oy, 56, 56, -a, 0);
  }

  // the link: thicker and darker as it gets heavier, outlined when massless
  if (mass === 0) {
    stroke('gray');
    strokeWeight(2);
    drawingContext.setLineDash([6, 4]);
    line(ox, oy, tipX, tipY);
    drawingContext.setLineDash([]);
  } else {
    stroke('darkorange');
    strokeWeight(4 + mass / 10);
    line(ox, oy, tipX, tipY);
  }
  strokeWeight(1);

  // weight arrows, length proportional to weight (pod 0.49 N = 36 px)
  const pxPerN = 36 / (POD_MASS * G);
  drawArrow(tipX, tipY + 10, POD_MASS * G * pxPerN, 'steelblue');
  if (mass > 0) drawArrow(midX, midY + 4, (mass / 1000) * G * pxPerN, 'darkorange');

  // pod and shoulder axis
  stroke('black');
  fill('steelblue');
  rectMode(CENTER);
  rect(tipX, tipY, 18, 18, 3);
  rectMode(CORNER);
  fill('white');
  circle(ox, oy, 12);
  fill('black');
  circle(ox, oy, 4);
  noStroke();
  fill('black');
  textSize(13);
  text('O', ox - 18, oy - 6);
  textAlign(LEFT, TOP);
  text('θ = ' + angle + '°, ' + (mass === 0 ? 'massless link' : 'link ' + mass + ' g'), ox - 18, oy + 52);

  // numbers column
  const nx = margin + armW + 12;
  const nw = canvasWidth - margin - nx;
  let y = top + 4;
  const size = narrow ? 14 : 16;
  const lead = narrow ? 19 : 22;
  textSize(size);
  const rows = [
    ['steelblue', 'Pod: ' + fmt4(podTorque(angle)) + ' N·m'],
    ['darkorange', 'Link: ' + fmt4(linkTorque(mass, angle)) + ' N·m'],
    ['black', 'Total τ: ' + fmt4(totalTorque(mass, angle)) + ' N·m'],
    ['black', 'Limit: ' + fmt4(LIMIT) + ' N·m']
  ];
  rows.forEach(([color, label], i) => {
    noStroke();
    fill(color);
    textStyle(i === 2 ? BOLD : NORMAL);
    y = wrapText(label, nx, y, nw, lead);
  });
  textStyle(NORMAL);

  // verdict, in words and color
  const pass = totalTorque(mass, angle) <= LIMIT + 1e-12;
  y += 4;
  textSize(narrow ? 17 : 19);
  textStyle(BOLD);
  const verdict = pass ? 'PASS' : 'FAIL';
  const vw = textWidth(verdict) + 24;
  fill(pass ? 'honeydew' : 'mistyrose');
  stroke(pass ? 'seagreen' : 'firebrick');
  strokeWeight(2);
  rect(nx, y, vw, 30, 6);
  strokeWeight(1);
  noStroke();
  fill(pass ? 'seagreen' : 'firebrick');
  text(verdict, nx + 12, y + 6);
  textStyle(NORMAL);
  y += 38;

  // break-even mass, only after both predictions are committed
  if (stage === 2) {
    textSize(narrow ? 14 : 15);
    fill('black');
    const be = breakEven(angle);
    const beText = be === null ? 'no limit' : be.toFixed(1) + ' g';
    y = wrapText('Break-even mass at ' + angle + '°: ' + beText, nx, y, nw, lead);
  }
  return Math.max(top + armH, y);
}

function drawArrow(x, y, len, color) {
  stroke(color);
  strokeWeight(2.5);
  line(x, y, x, y + len);
  noStroke();
  fill(color);
  triangle(x - 5, y + len - 7, x + 5, y + len - 7, x, y + len + 1);
  strokeWeight(1);
}

// ---------- torque bar ----------

function drawTorqueBar(top, mass, angle) {
  const left = margin + 4;
  const right = canvasWidth - margin - 4;
  const barY = top + 4;
  const barH = 22;
  const scale = (right - left) / BAR_MAX;
  const pod = podTorque(angle);
  const link = linkTorque(mass, angle);

  noStroke();
  fill('white');
  rect(left, barY, right - left, barH);
  fill('steelblue');
  rect(left, barY, pod * scale, barH);
  fill('darkorange');
  rect(left + pod * scale, barY, link * scale, barH);
  noFill();
  stroke('gray');
  rect(left, barY, right - left, barH);

  // the limit
  const lx = left + LIMIT * scale;
  stroke('firebrick');
  strokeWeight(3);
  line(lx, barY - 4, lx, barY + barH + 4);
  strokeWeight(1);

  // ticks
  textSize(13);
  textAlign(CENTER, TOP);
  for (let t = 0; t <= BAR_MAX + 1e-9; t += 0.03) {
    const x = left + t * scale;
    stroke('gray');
    line(x, barY + barH, x, barY + barH + 4);
    noStroke();
    fill(Math.abs(t - LIMIT) < 1e-9 ? 'firebrick' : 'black');
    const label = Math.abs(t - LIMIT) < 1e-9 ? '0.09 limit' : t.toFixed(2);
    const x2 = constrain(x, left + textWidth(label) / 2, right - textWidth(label) / 2);
    text(label, x2, barY + barH + 6);
  }
  textAlign(LEFT, TOP);
  noStroke();
  fill('black');
  textSize(13);
  return barY + barH + 24;
}

// ---------- predictions and feedback ----------

function prediction1Correct() {
  return prediction1 === 'Fail';
}
function prediction2Correct() {
  return prediction2 !== null && Math.abs(prediction2 - BREAK_EVEN_GUESS) <= TOLERANCE;
}

function drawFeedback(y) {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const lead = narrow ? 18 : 20;
  textSize(narrow ? 14 : 15);
  textStyle(NORMAL);
  if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
    return;
  }
  if (stage === 0) {
    fill('black');
    const choice = pendingVerdict ? ' You chose ' + pendingVerdict + '.' : '';
    wrapText('Prediction 1: with a 25 g link and the arm horizontal, will the design Pass or Fail? ' +
      'Choose, then press Commit.' + choice + ' The sliders unlock after both predictions.',
      margin, y, w, lead);
    return;
  }
  if (stage === 1) {
    fill('black');
    wrapText('Prediction 1 recorded: ' + prediction1 + '. Prediction 2: what is the largest link ' +
      'mass, in whole grams, that still passes with the arm horizontal? Type it, then press Commit.',
      margin, y, w, lead);
    return;
  }
  const ok1 = prediction1Correct();
  const t1 = ok1
    ? '✓ Prediction 1 (' + prediction1 + '). Fail: the torque is 0.092 N·m, above 0.09 N·m.'
    : '✗ Prediction 1 (' + prediction1 + '). Not quite: with a 25 g link the torque is 0.092 N·m. ' +
      'A massless link hides 0.018 N·m.';
  y = drawBox(t1, margin, y, w, ok1 ? 'honeydew' : 'seashell', ok1 ? 'seagreen' : 'chocolate', lead) + 5;
  const ok2 = prediction2Correct();
  let t2 = ok2
    ? '✓ Prediction 2 (' + prediction2 + ' g). Correct: the break-even link mass is about 22 g.'
    : '✗ Prediction 2 (' + prediction2 + ' g). Not quite: the break-even link mass is about 22 g, ' +
      "where 0.0736 plus the link's torque reaches 0.09 N·m.";
  if (ok2 && prediction2 > BREAK_EVEN_GUESS) {
    t2 += ' Your answer is within 3 g, but any link above 22.3 g fails.';
  }
  y = drawBox(t2, margin, y, w, ok2 ? 'honeydew' : 'seashell', ok2 ? 'seagreen' : 'chocolate', lead) + 5;
  const n = (ok1 ? 1 : 0) + (ok2 ? 1 : 0);
  textStyle(BOLD);
  fill('black');
  y = wrapText('Predictions correct: ' + n + ' of 2' + (n === 2 ? '   ✓ Mastery reached' : ''),
    margin, y, w, lead);
  textStyle(NORMAL);
  wrapText('Now set the link mass to 25 g, then raise the arm angle in 15° steps.', margin, y, w, lead);
}

function drawControlLabels(mass, angle) {
  noStroke();
  fill(stage === 2 ? 'black' : 'gray');
  textSize(15);
  textAlign(LEFT, CENTER);
  text('Link mass: ' + mass + ' g', 10, drawHeight + 20);
  text('Arm angle: ' + angle + '°', 10, drawHeight + 54);
  fill('black');
  if (stage === 1) text(rowLabel, 10, drawHeight + 93);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function chooseVerdict(name) {
  if (stage !== 0) return;
  pendingVerdict = name;
  message = '';
  refresh();
}

function commitPrediction1() {
  if (stage !== 0) return;
  if (!pendingVerdict) {
    message = 'Choose Pass or Fail first, then press Commit.';
    redraw();
    return;
  }
  prediction1 = pendingVerdict;
  stage = 1;
  message = '';
  refresh();
  massInput.elt.focus();
}

function commitPrediction2() {
  if (stage !== 1) return;
  const raw = String(massInput.value()).trim();
  const value = Number(raw);
  if (raw === '' || !Number.isInteger(value) || value < 0 || value > 1000) {
    message = 'Type the largest passing link mass as a whole number of grams, such as 15, then press Commit.';
    redraw();
    return;
  }
  prediction2 = value;
  stage = 2;
  message = '';
  refresh();
}

function startOver() {
  stage = 0;
  pendingVerdict = null;
  prediction1 = null;
  prediction2 = null;
  message = '';
  massSlider.value(0);
  angleSlider.value(0);
  massInput.value('');
  refresh();
}

function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const locked = stage !== 2;
  for (const s of [massSlider, angleSlider]) {
    if (locked) s.attribute('disabled', ''); else s.removeAttribute('disabled');
  }
  show(passButton, stage === 0);
  show(failButton, stage === 0);
  show(commitButton, stage === 0);
  for (const [button, name] of [[passButton, 'Pass'], [failButton, 'Fail']]) {
    const chosen = pendingVerdict === name;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  }
  show(massInput, stage === 1);
  show(commit2Button, stage === 1);
  show(startOverButton, stage === 2);
  layoutControls();
  redraw();
}

function layoutControls() {
  const sliderW = canvasWidth - sliderLeftMargin - 20;
  massSlider.position(sliderLeftMargin, drawHeight + 12);
  massSlider.size(sliderW);
  angleSlider.position(sliderLeftMargin, drawHeight + 46);
  angleSlider.size(sliderW);

  const y = drawHeight + 78;
  passButton.position(10, y);
  failButton.position(10 + passButton.elt.offsetWidth + 6, y);
  commitButton.position(10 + passButton.elt.offsetWidth + failButton.elt.offsetWidth + 18, y);

  textSize(15);
  rowLabel = canvasWidth < 520 ? 'Largest passing (g):' : 'Largest passing link mass (g):';
  const inputX = 10 + textWidth(rowLabel) + 8;
  massInput.position(inputX, y + 2);
  commit2Button.position(inputX + massInput.elt.offsetWidth + 8, y);
  startOverButton.position(10, y);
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

// Draw wrapped text in a rounded box and return the y position below it
function drawBox(str, x, y, w, background, border, lineHeight) {
  const h = splitLines(str, w - 24).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  wrapText(str, x + 12, y + 8, w - 24, lineHeight);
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
