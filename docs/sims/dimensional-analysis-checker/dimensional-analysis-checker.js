// Dimensional Analysis Checker - p5.js MicroSim
// CANVAS_HEIGHT: 600
// Learning objective: distinguish dimensionally balanced equations from
// unbalanced ones by finding the dimensions of each side.

let canvasWidth = 400;
let drawHeight = 460;
let controlHeight = 140;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

// Dimensions are exponents of [M, L, T]
const EQUATIONS = [
  { eq: 'F = m a', symbols: 'F force, m mass, a acceleration',
    left: [1, 1, -2], right: [1, 1, -2],
    reason: 'Mass times acceleration has the dimensions of force.',
    leftSteps: 'F is a force: (1, 1, −2).',
    rightSteps: 'm is a mass (1, 0, 0). a is an acceleration (0, 1, −2). For a product, add the exponents.' },
  { eq: 'v = a t', symbols: 'v speed, a acceleration, t time',
    left: [0, 1, -1], right: [0, 1, -1],
    reason: 'Acceleration times time has the dimensions of speed.',
    leftSteps: 'v is a speed: (0, 1, −1).',
    rightSteps: 'a is an acceleration (0, 1, −2). t is a time (0, 0, 1). For a product, add the exponents.' },
  { eq: 'd = v t²', symbols: 'd distance, v speed, t time',
    left: [0, 1, 0], right: [0, 1, 1],
    reason: 'The right side has an extra factor of time.', fix: 'd = v t',
    leftSteps: 'd is a distance, which is a length: (0, 1, 0).',
    rightSteps: 'v is a speed (0, 1, −1). t² is a time squared (0, 0, 2). For a product, add the exponents.' },
  { eq: 'E = ½ m v²', symbols: 'E energy, m mass, v speed',
    left: [1, 2, -2], right: [1, 2, -2],
    reason: 'The ½ has no dimensions, and mass times speed squared has the dimensions of energy.',
    leftSteps: 'E is an energy: (1, 2, −2).',
    rightSteps: '½ is a pure number (0, 0, 0). m is a mass (1, 0, 0). v² is a speed squared (0, 2, −2). Add the exponents.' },
  { eq: 'P = F v', symbols: 'P power, F force, v speed',
    left: [1, 2, -3], right: [1, 2, -3],
    reason: 'Force times speed has the dimensions of power.',
    leftSteps: 'P is a power: (1, 2, −3).',
    rightSteps: 'F is a force (1, 1, −2). v is a speed (0, 1, −1). For a product, add the exponents.' },
  { eq: 'v = √(2 g h)', symbols: 'v speed, g gravitational acceleration, h height',
    left: [0, 1, -1], right: [0, 1, -1],
    reason: 'The square root of acceleration times length has the dimensions of speed.',
    leftSteps: 'v is a speed: (0, 1, −1).',
    rightSteps: '2 is a pure number (0, 0, 0). g is an acceleration (0, 1, −2). h is a length (0, 1, 0). Add the exponents, then halve them for the square root.' },
  { eq: 'tₚ = 2π √(g / L)', symbols: 'tₚ period, g gravitational acceleration, L length',
    left: [0, 0, 1], right: [0, 0, -1],
    reason: 'The right side has dimension of 1/time.', fix: 'tₚ = 2π √(L / g)',
    leftSteps: 'tₚ is a period, which is a time: (0, 0, 1).',
    rightSteps: '2π is a pure number (0, 0, 0). g is an acceleration (0, 1, −2). L is a length (0, 1, 0). Subtract L from g, then halve for the square root.' },
  { eq: 'p = F A', symbols: 'p pressure, F force, A area',
    left: [1, -1, -2], right: [1, 3, -2],
    reason: 'Force times area is not a pressure.', fix: 'p = F / A',
    leftSteps: 'p is a pressure: (1, −1, −2).',
    rightSteps: 'F is a force (1, 1, −2). A is an area (0, 2, 0). For a product, add the exponents.' }
];

const MASTERY = 7;
const MAX_ATTEMPTS = 2;
const SIDES = ['left', 'right'];

let index = 0;
let stage = 'verdict';      // 'verdict', 'dims', or 'reveal'
let verdicts = [];          // true = learner said "Balanced"
let sides = {};             // attempts and result for each side
let finished = false;

let balancedButton, unbalancedButton, checkButton, nextButton, restartButton, summaryPanel;
let selects = { left: [], right: [] };

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  balancedButton = makeButton('Balanced', () => commitVerdict(true));
  unbalancedButton = makeButton('Not balanced', () => commitVerdict(false));
  checkButton = makeButton('Check', checkDimensions);
  nextButton = makeButton('Next equation', nextEquation);
  restartButton = makeButton('Try again', restart);

  for (const side of SIDES) {
    for (const base of ['M', 'L', 'T']) {
      const select = createSelect();
      select.parent(document.querySelector('main'));
      for (let n = -3; n <= 3; n++) select.option(signed(n), String(n));
      select.attribute('aria-label', 'Exponent of ' + base + ' on the ' + side + ' side');
      select.style('font-size', '16px');
      select.size(58, 28);
      selects[side].push(select);
    }
  }

  summaryPanel = createDiv('');
  summaryPanel.parent(document.querySelector('main'));
  summaryPanel.style('box-sizing', 'border-box');
  summaryPanel.style('overflow-y', 'auto');
  summaryPanel.style('padding', '0 16px 12px 16px');
  summaryPanel.style('line-height', '1.35');
  summaryPanel.style('background', 'aliceblue');

  noLoop();
  restart();
  describe('A dimensional analysis exercise. For eight equations, judge whether both sides ' +
    'have the same dimensions, then enter the exponents of mass, length, and time.', LABEL);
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
  text('Dimensional Analysis Checker', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;
  }

  const item = EQUATIONS[index];
  const w = canvasWidth - 2 * margin;

  textSize(15);
  noStroke();
  fill('black');
  text('Equation ' + (index + 1) + ' of ' + EQUATIONS.length, margin, 44);
  textAlign(RIGHT, TOP);
  text('Verdicts correct: ' + countCorrect() + ' of ' + EQUATIONS.length, canvasWidth - margin, 44);

  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(margin, 68, w, 52, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  textSize(28);
  textAlign(CENTER, CENTER);
  text(item.eq, canvasWidth / 2, 95);
  textAlign(LEFT, TOP);

  textSize(15);
  let y = wrapText('Symbols: ' + item.symbols + '.', margin, 130, w, 19) + 10;

  if (stage === 'verdict') {
    textSize(17);
    textStyle(BOLD);
    y = wrapText('Do both sides of this equation have the same dimensions?', margin, y, w, 22) + 6;
    textStyle(NORMAL);
    textSize(15);
    wrapText('Choose before you work it out in detail. Your choice is locked once you make it.',
      margin, y, w, 19);
  } else if (stage === 'dims') {
    drawDimensionStage(item, y, w);
  } else {
    drawRevealStage(item, y, w);
  }

  if (stage === 'dims') drawSelectLabels();
}

function drawDimensionStage(item, y, w) {
  textSize(15);
  textStyle(BOLD);
  y = wrapText('Your verdict: ' + verdictName(verdicts[index]) + ' (locked)', margin, y, w, 19) + 4;
  textStyle(NORMAL);
  y = wrapText('Set the exponents of M (mass), L (length), and T (time) for each side, then press Check.',
    margin, y, w, 19) + 8;
  textSize(14);
  for (const side of SIDES) {
    const s = sides[side];
    const name = side === 'left' ? 'Left side' : 'Right side';
    if (s.done) {
      const note = s.ok ? '✓ ' + name + ' is correct.' : name + ' revealed: ' + triple(item[side]) + '.';
      y = drawBox(note, margin, y, w, s.ok ? 'honeydew' : 'seashell',
        s.ok ? 'seagreen' : 'chocolate', 18) + 6;
    } else if (s.attempts > 0) {
      y = drawBox('✗ ' + name + '. Recompute: ' + item[side + 'Steps'], margin, y, w,
        'seashell', 'chocolate', 18) + 6;
    }
  }
}

function drawRevealStage(item, y, w) {
  const balanced = isBalanced(item);
  const right = verdicts[index] === balanced;
  textSize(16);
  let message = right
    ? '✓ Correct: ' + verdictName(balanced) + '.'
    : '✗ Not quite: this one is ' + verdictName(balanced) + '.';
  message += ' ' + item.reason;
  y = drawBox(message, margin, y, w, right ? 'honeydew' : 'seashell',
    right ? 'seagreen' : 'chocolate', 21) + 10;

  textSize(16);
  y = wrapText('Left side: ' + triple(item.left) + ' = ' + powers(item.left), margin, y, w, 22);
  y = wrapText('Right side: ' + triple(item.right) + ' = ' + powers(item.right), margin, y, w, 22) + 8;
  if (item.fix) {
    textStyle(BOLD);
    y = wrapText('Corrected equation: ' + item.fix, margin, y, w, 22);
    textStyle(NORMAL);
  }
}

function drawSelectLabels() {
  noStroke();
  fill('black');
  textSize(16);
  textAlign(CENTER, CENTER);
  ['M', 'L', 'T'].forEach((base, i) => text(base, 129 + i * 68, drawHeight + 13));
  textAlign(LEFT, CENTER);
  text('Left side', 10, drawHeight + 39);
  text('Right side', 10, drawHeight + 73);
  textAlign(LEFT, TOP);
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  if (summaryPanel.elt.scrollHeight <= summaryPanel.elt.clientHeight) return;
  noStroke();
  fill('black');
  textSize(15);
  text('Scroll the summary to see more.', 10, drawHeight + 52);
}

// ---------- helpers for dimensions ----------

function signed(n) {
  return n < 0 ? '−' + Math.abs(n) : String(n);
}

function triple(d) {
  return '(' + d.map(signed).join(', ') + ')';
}

// Write the exponents as M¹ L² T⁻², leaving out zero exponents
function powers(d) {
  const digits = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³' };
  const parts = ['M', 'L', 'T']
    .map((base, i) => d[i] === 0 ? '' : base + String(d[i]).split('').map(c => digits[c]).join(''))
    .filter(Boolean);
  return parts.join(' ') || 'no dimensions';
}

function sameDimensions(a, b) {
  return a.every((n, i) => n === b[i]);
}

function isBalanced(item) {
  return sameDimensions(item.left, item.right);
}

function verdictName(balanced) {
  return balanced ? 'Balanced' : 'Not balanced';
}

// Verdicts are scored only after they have been revealed
function countCorrect() {
  return EQUATIONS.filter((item, i) =>
    (i < index || stage === 'reveal' || finished) && verdicts[i] === isBalanced(item)).length;
}

// ---------- interaction ----------

function commitVerdict(saidBalanced) {
  if (stage !== 'verdict') return;
  verdicts[index] = saidBalanced;
  stage = 'dims';
  refresh();
}

function checkDimensions() {
  if (stage !== 'dims') return;
  const item = EQUATIONS[index];
  for (const side of SIDES) {
    const s = sides[side];
    if (s.done) continue;
    const entered = selects[side].map(select => Number(select.value()));
    if (sameDimensions(entered, item[side])) {
      s.done = true;
      s.ok = true;
    } else {
      s.attempts++;
      if (s.attempts >= MAX_ATTEMPTS) {
        s.done = true;
        selects[side].forEach((select, i) => select.selected(String(item[side][i])));
      }
    }
  }
  if (sides.left.done && sides.right.done) stage = 'reveal';
  refresh();
}

function nextEquation() {
  if (index < EQUATIONS.length - 1) {
    index++;
    startEquation();
  } else {
    finished = true;
    showSummary();
    refresh();
  }
}

function restart() {
  index = 0;
  verdicts = [];
  finished = false;
  startEquation();
}

function startEquation() {
  stage = 'verdict';
  sides = { left: { attempts: 0, done: false, ok: false }, right: { attempts: 0, done: false, ok: false } };
  for (const side of SIDES) selects[side].forEach(select => select.selected('0'));
  refresh();
}

function showSummary() {
  const score = countCorrect();
  const rows = EQUATIONS.map((item, i) => {
    const right = verdicts[i] === isBalanced(item);
    return '<li>' + (right ? '✓' : '✗') + ' <b>' + item.eq + '</b>: you said ' +
      verdictName(verdicts[i]) + '; it is ' + verdictName(isBalanced(item)) + '.</li>';
  }).join('');
  const fixes = EQUATIONS.filter(item => item.fix)
    .map(item => '<li>' + item.eq + ' should be <b>' + item.fix + '</b></li>').join('');
  summaryPanel.html(
    '<p style="font-size:19px;margin-top:4px"><b>Verdicts correct: ' + score + ' of ' +
    EQUATIONS.length + '</b></p><p><b>' +
    (score >= MASTERY ? '✓ Mastery reached' : 'Review the dimension rules and try again') +
    '</b></p><ul style="list-style:none;padding-left:0">' + rows +
    '</ul><p><b>The three corrected equations</b></p><ul>' + fixes + '</ul>' +
    '<p>Matching dimensions show that an equation is possible, not that it is right.</p>');
  summaryPanel.elt.scrollTop = 0;
}

function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(balancedButton, !finished && stage === 'verdict');
  show(unbalancedButton, !finished && stage === 'verdict');
  show(checkButton, !finished && stage === 'dims');
  show(nextButton, !finished && stage === 'reveal');
  show(restartButton, finished);
  show(summaryPanel, finished);
  nextButton.html(index < EQUATIONS.length - 1 ? 'Next equation' : 'Show summary');
  for (const side of SIDES) {
    for (const select of selects[side]) {
      show(select, !finished && stage === 'dims');
      if (sides[side] && sides[side].done) select.attribute('disabled', '');
      else select.removeAttribute('disabled');
    }
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  balancedButton.position(10, drawHeight + 10);
  unbalancedButton.position(120, drawHeight + 10);
  SIDES.forEach((side, row) => {
    selects[side].forEach((select, i) => select.position(100 + i * 68, drawHeight + 25 + row * 34));
  });
  checkButton.position(10, drawHeight + 100);
  nextButton.position(10, drawHeight + 10);
  restartButton.position(10, drawHeight + 10);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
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
