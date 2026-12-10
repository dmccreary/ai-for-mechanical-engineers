// Fermi Estimate Stepper - p5.js MicroSim
// CANVAS_HEIGHT: 580
// Learning objective: solve a Fermi estimate of the mass of air in a
// classroom by estimating four factors and multiplying them.

let canvasWidth = 400;
let drawHeight = 495;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let inputLeftMargin = 150;

const FACTORS = [
  { label: 'Length', unit: 'm', prompt: 'About how long is the room?',
    reference: 10, low: 5, high: 20, min: 0.1, max: 100, step: 0.1,
    hint: 'A classroom is about ten strides long.' },
  { label: 'Width', unit: 'm', prompt: 'About how wide is the room?',
    reference: 8, low: 4, high: 16, min: 0.1, max: 100, step: 0.1,
    hint: 'The width is a little less than the length.' },
  { label: 'Height', unit: 'm', prompt: 'About how tall is the room?',
    reference: 3, low: 1.5, high: 6, min: 0.1, max: 100, step: 0.1,
    hint: 'A door is about 2 m tall, and the ceiling is higher.' },
  { label: 'Density', unit: 'kg/m³', prompt: 'About how many kilograms is one cubic meter of air?',
    reference: 1.2, low: 0.6, high: 2.4, min: 0.01, max: 5000, step: 0.01,
    hint: 'Water is 1,000 kg/m³, and air is about 800 times lighter.' }
];

const PRODUCT_STEP = FACTORS.length;        // typing the product
const RESULT_STEP = FACTORS.length + 1;     // comparing with the reference
const REFERENCE_MASS = 288;
const REFERENCE_ORDER = 2;
const MAX_ATTEMPTS = 2;

let step = 0;
let estimates = [];     // { value, attempts, resolved, inRange }
let answer = null;      // the product the learner typed
let resolved = false;   // is the current step finished?
let feedback = null;    // { text, good }

let valueInput, checkButton, nextButton, restartButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  valueInput = createInput('', 'number');
  valueInput.parent(document.querySelector('main'));
  valueInput.style('font-size', '16px');
  valueInput.style('box-sizing', 'border-box');
  valueInput.size(110, 30);
  valueInput.input(updateCheckButton);
  valueInput.elt.addEventListener('keydown', e => {
    if (e.key === 'Enter') check();
  });

  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next factor', next);
  restartButton = makeButton('Try again', restart);

  noLoop();
  restart();
  describe('A Fermi estimate exercise. Estimate the length, width, and height of a classroom ' +
    'and the density of air, multiply them, and compare the mass with a reference value.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '16px');
  button.style('height', '30px');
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
  text('Fermi Estimate Stepper', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  const w = canvasWidth - 2 * margin;
  textSize(16);
  textStyle(BOLD);
  let y = wrapText('Estimate the mass of the air in a typical classroom, in kg.', margin, 44, w, 21) + 4;
  textStyle(NORMAL);
  textSize(15);
  y = wrapText('mass = length × width × height × density of air', margin, y, w, 19) + 8;

  y = drawTable(y, w) + 8;

  textSize(15);
  noStroke();
  fill('black');
  text('Factors in range: ' + countInRange() + ' of ' + FACTORS.length, margin, y);
  y += 28;

  if (step === RESULT_STEP) {
    drawResult(y, w);
    return;
  }

  textSize(17);
  textStyle(BOLD);
  const prompt = step === PRODUCT_STEP
    ? 'Multiply your four values. What mass do you get, in kg?'
    : FACTORS[step].prompt;
  y = wrapText(prompt, margin, y, w, 22) + 8;
  textStyle(NORMAL);
  textSize(15);
  if (feedback) {
    drawBox(feedback.text, margin, y, w, feedback.good ? 'honeydew' : 'seashell',
      feedback.good ? 'seagreen' : 'chocolate', 20);
  } else if (step < PRODUCT_STEP) {
    const f = FACTORS[step];
    wrapText('Type your best guess from ' + f.min + ' to ' + f.max + ' ' + f.unit +
      ', then press Check.', margin, y, w, 20);
  }

  noStroke();
  fill('black');
  textSize(16);
  textAlign(LEFT, CENTER);
  text(inputLabel() + ':', 10, drawHeight + 25);
  textAlign(LEFT, TOP);
}

// One row per factor. The reference value appears once that factor is finished.
function drawTable(y, w) {
  const rowHeight = 23;
  const col2 = margin + w * 0.42;
  const col3 = margin + w * 0.73;
  const rows = FACTORS.length + 2;

  fill('white');
  stroke('silver');
  rect(margin, y, w, rows * rowHeight + 4, 8);
  if (step <= PRODUCT_STEP) {
    noStroke();
    fill('lemonchiffon');
    rect(margin + 2, y + (step + 1) * rowHeight + 2, w - 4, rowHeight);
  }

  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  textStyle(BOLD);
  let rowY = y + rowHeight / 2 + 2;
  text('Factor', margin + 10, rowY);
  text('Yours', col2, rowY);
  text('Reference', col3, rowY);
  textStyle(NORMAL);

  FACTORS.forEach((f, i) => {
    rowY += rowHeight;
    const e = estimates[i];
    text(f.label + ' (' + f.unit + ')', margin + 10, rowY);
    if (e.value !== null) {
      const mark = e.resolved ? (e.inRange ? ' ✓' : ' ✗') : '';
      text(format(e.value) + mark, col2, rowY);
    }
    text(e.resolved ? String(f.reference) : '?', col3, rowY);
  });

  rowY += rowHeight;
  textStyle(BOLD);
  text('Mass (kg)', margin + 10, rowY);
  if (answer !== null) text(format(answer), col2, rowY);
  text(step === RESULT_STEP ? String(REFERENCE_MASS) : '?', col3, rowY);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  return y + rows * rowHeight + 4;
}

function drawResult(y, w) {
  const order = orderOfMagnitude(answer);
  const close = Math.abs(order - REFERENCE_ORDER) <= 1;
  const mastered = close && countInRange() === FACTORS.length;

  textSize(15);
  y = wrapText('Reference: 10 m × 8 m × 3 m × 1.2 kg/m³ = 288 kg, or 2.9 × 10² kg. ' +
    'The room sizes are illustrative.', margin, y, w, 20) + 8;
  textSize(16);
  y = drawBox('Your answer is of order ' + powerOfTen(order) + '; the reference is of order ' +
    powerOfTen(REFERENCE_ORDER) + '. ' +
    (close ? 'They are within one power of ten.' : 'They are more than one power of ten apart.'),
    margin, y, w, close ? 'honeydew' : 'seashell', close ? 'seagreen' : 'chocolate', 21) + 10;
  textStyle(BOLD);
  wrapText(mastered ? '✓ Mastery reached'
    : 'Mastery needs all four factors in range and a close final answer.',
    margin, y, w, 21);
  textStyle(NORMAL);
}

// ---------- logic ----------

function format(n) {
  return String(Number(n.toPrecision(3)));
}

function orderOfMagnitude(n) {
  return Math.round(Math.log10(n));
}

function powerOfTen(e) {
  const digits = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return '10' + String(e).split('').map(c => digits[c] || c).join('');
}

function ownProduct() {
  return estimates.reduce((product, e) => product * e.value, 1);
}

function countInRange() {
  return estimates.filter(e => e.resolved && e.inRange).length;
}

function inputLabel() {
  if (step === PRODUCT_STEP) return 'Mass (kg)';
  return FACTORS[step].label + ' (' + FACTORS[step].unit + ')';
}

// The typed value, or null if it is empty or outside the input limits
function typedValue() {
  if (valueInput.value() === '') return null;
  const n = Number(valueInput.value());
  if (!isFinite(n) || n <= 0) return null;
  if (step < PRODUCT_STEP && (n < FACTORS[step].min || n > FACTORS[step].max)) return null;
  return n;
}

// ---------- interaction ----------

function check() {
  const n = typedValue();
  if (resolved || n === null || step === RESULT_STEP) return;

  if (step === PRODUCT_STEP) {
    answer = n;
    resolved = true;
    const mine = ownProduct();
    const working = estimates.map(e => format(e.value)).join(' × ') + ' = ' + format(mine) + ' kg';
    const right = Math.abs(n - mine) <= 0.05 * mine;
    feedback = right
      ? { text: '✓ Your multiplication is right: ' + working + '.', good: true }
      : { text: '✗ Recompute: ' + working + '.', good: false };
  } else {
    const f = FACTORS[step];
    const e = estimates[step];
    e.value = n;
    e.attempts++;
    if (n >= f.low && n <= f.high) {
      e.resolved = true;
      e.inRange = true;
      feedback = { text: '✓ In range: the reference is ' + f.reference + ' ' + f.unit + '.', good: true };
    } else if (e.attempts < MAX_ATTEMPTS) {
      feedback = { text: '✗ Not within a factor of two yet. Hint: ' + f.hint + ' Try again.', good: false };
    } else {
      e.resolved = true;
      feedback = { text: '✗ The reference is ' + f.reference + ' ' + f.unit + '. Any value from ' +
        f.low + ' to ' + f.high + ' counts as within a factor of two.', good: false };
    }
    resolved = e.resolved;
  }
  refresh();
}

function next() {
  if (!resolved) return;
  step++;
  startStep();
}

function restart() {
  step = 0;
  estimates = FACTORS.map(() => ({ value: null, attempts: 0, resolved: false, inRange: false }));
  answer = null;
  startStep();
}

function startStep() {
  resolved = false;
  feedback = null;
  valueInput.value('');
  if (step < PRODUCT_STEP) {
    const f = FACTORS[step];
    valueInput.attribute('min', f.min);
    valueInput.attribute('max', f.max);
    valueInput.attribute('step', f.step);
  } else {
    valueInput.removeAttribute('max');
    valueInput.attribute('step', 'any');
  }
  refresh();
}

function updateCheckButton() {
  if (resolved || typedValue() === null) checkButton.attribute('disabled', '');
  else checkButton.removeAttribute('disabled');
}

function refresh() {
  const entering = step < RESULT_STEP;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(valueInput, entering);
  show(checkButton, entering && !resolved);
  show(nextButton, entering && resolved);
  show(restartButton, !entering);
  if (entering) {
    valueInput.attribute('aria-label', inputLabel());
    if (resolved) valueInput.attribute('disabled', ''); else valueInput.removeAttribute('disabled');
  }
  nextButton.html(step < PRODUCT_STEP - 1 ? 'Next factor'
    : step === PRODUCT_STEP - 1 ? 'Multiply them' : 'Show result');
  updateCheckButton();
  layoutControls();
  redraw();
}

function layoutControls() {
  valueInput.position(inputLeftMargin, drawHeight + 10);
  checkButton.position(inputLeftMargin + 120, drawHeight + 10);
  nextButton.position(10, drawHeight + 48);
  restartButton.position(10, drawHeight + 10);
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

function wrapText(str, x, y, w, lineHeight) {
  noStroke();
  fill('black');
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  return y;
}

function drawBox(str, x, y, w, background, border, lineHeight) {
  const h = splitLines(str, w - 24).length * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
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
