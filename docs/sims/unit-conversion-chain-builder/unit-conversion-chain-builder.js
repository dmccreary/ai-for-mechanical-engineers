// Unit Conversion Chain Builder - p5.js MicroSim
// CANVAS_HEIGHT: 630
// Learning objective: calculate three unit conversions by assembling a chain
// of conversion factors whose units cancel to the target unit.

let canvasWidth = 400;
let drawHeight = 470;
let controlHeight = 160;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

// Each factor is a fraction: topValue topUnit over bottomValue bottomUnit
function factor(topValue, topUnit, bottomValue, bottomUnit, correct) {
  return { topValue, topUnit, bottomValue, bottomUnit, correct };
}

const PROBLEMS = [
  {
    question: 'Convert 2.5 in to mm.',
    prompt: 'Which factor makes inches cancel?',
    value: '2.5', startNum: ['in'], startDen: [], startUnit: 'in',
    targetNum: ['mm'], targetDen: [], targetUnit: 'mm',
    answer: '63.5', low: 63.18, high: 63.82,
    factors: [
      factor('1', 'in', '25.4', 'mm', false),
      factor('25.4', 'mm', '1', 'in', true),
      factor('12', 'in', '1', 'ft', false)
    ]
  },
  {
    question: 'Convert 60 mi/h to m/s.',
    prompt: 'Which factors make miles and hours cancel?',
    value: '60', startNum: ['mi'], startDen: ['h'], startUnit: 'mi/h',
    targetNum: ['m'], targetDen: ['s'], targetUnit: 'm/s',
    answer: '26.8', low: 26.69, high: 26.96,
    factors: [
      factor('1609.344', 'm', '1', 'mi', true),
      factor('3600', 's', '1', 'h', false),
      factor('1', 'km', '1000', 'm', false),
      factor('1', 'mi', '1609.344', 'm', false),
      factor('1', 'h', '3600', 's', true)
    ]
  },
  {
    question: 'Convert 3.0 gal/min to L/s (US gallons).',
    prompt: 'Which factors make gallons and minutes cancel?',
    value: '3.0', startNum: ['gal'], startDen: ['min'], startUnit: 'gal/min',
    targetNum: ['L'], targetDen: ['s'], targetUnit: 'L/s',
    answer: '0.189', low: 0.1883, high: 0.1902,
    factors: [
      factor('1', 'gal', '3.785411784', 'L', false),
      factor('1', 'min', '60', 's', true),
      factor('1000', 'mL', '1', 'L', false),
      factor('3.785411784', 'L', '1', 'gal', true),
      factor('60', 's', '1', 'min', false)
    ]
  }
];

const MAX_ATTEMPTS = 2;

let problemIndex = 0;
let selected = [];          // indices of the factors in the chain
let stage = 'chain';        // 'chain', 'result', or 'done'
let chainMisses = 0;
let resultMisses = 0;
let feedback = null;        // { text, good }
let outcomes = [];          // true or false for each finished problem
let finished = false;

let factorButtons = [];
let checkChainButton, resultInput, checkResultButton, nextButton, restartButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  checkChainButton = makeButton('Check chain', checkChain);
  resultInput = createInput('', 'number');
  resultInput.parent(document.querySelector('main'));
  resultInput.attribute('step', 'any');
  resultInput.attribute('aria-label', 'Your numerical result');
  resultInput.style('font-size', '16px');
  resultInput.style('box-sizing', 'border-box');
  resultInput.size(110, 30);
  resultInput.input(updateResultButton);
  resultInput.elt.addEventListener('keydown', e => {
    if (e.key === 'Enter') checkResult();
  });
  checkResultButton = makeButton('Check result', checkResult);
  nextButton = makeButton('Next problem', nextProblem);
  restartButton = makeButton('Start over', restart);

  noLoop();
  restart();
  describe('A unit conversion exercise. Select conversion factors so that units cancel, ' +
    'check the chain, then type the numerical result for three problems.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '16px');
  button.style('height', '30px');
  button.mouseClicked(action);
  return button;
}

// Build one toggle button per factor, drawn as a stacked fraction
function buildFactorButtons() {
  for (const button of factorButtons) button.remove();
  factorButtons = PROBLEMS[problemIndex].factors.map((f, i) => {
    const button = createButton(
      '<span style="display:block;border-bottom:2px solid black;padding-bottom:1px">' +
      f.topValue + ' ' + f.topUnit + '</span>' +
      '<span style="display:block;padding-top:1px">' + f.bottomValue + ' ' + f.bottomUnit + '</span>');
    button.parent(document.querySelector('main'));
    button.style('font-size', '14px');
    button.style('line-height', '1.2');
    button.style('padding', '2px 4px');
    button.style('border-radius', '6px');
    button.style('color', 'black');
    button.attribute('aria-label', f.topValue + ' ' + f.topUnit + ' over ' +
      f.bottomValue + ' ' + f.bottomUnit);
    button.mouseClicked(() => toggleFactor(i));
    return button;
  });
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
  text('Unit Conversion Chain Builder', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawSummary();
    return;
  }

  const p = PROBLEMS[problemIndex];
  const w = canvasWidth - 2 * margin;

  textSize(15);
  noStroke();
  fill('black');
  text('Problem ' + (problemIndex + 1) + ' of ' + PROBLEMS.length, margin, 44);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + PROBLEMS.length, canvasWidth - margin, 44);
  textAlign(LEFT, TOP);

  textSize(19);
  textStyle(BOLD);
  let y = wrapText(p.question, margin, 68, w, 24);
  textStyle(NORMAL);
  textSize(15);
  y = wrapText('Target unit: ' + p.targetUnit + '.  ' + p.prompt, margin, y + 2, w, 19) + 8;

  y = drawChain(p, y) + 6;
  y = drawTally(p, y) + 8;

  textSize(15);
  if (feedback) {
    drawBox(feedback.text, margin, y, w, feedback.good ? 'honeydew' : 'seashell',
      feedback.good ? 'seagreen' : 'chocolate', 20);
  } else {
    drawBox('Press a factor to add it to the chain. Press it again to remove it. ' +
      'Then press Check chain.', margin, y, w, 'white', 'silver', 20);
  }

  if (stage === 'result') {
    textSize(16);
    noStroke();
    fill('black');
    textAlign(LEFT, CENTER);
    text('Result:', 10, resultRowY() + 15);
    text(p.targetUnit, 186, resultRowY() + 15);
    textAlign(LEFT, TOP);
  }
}

// The chain written out: start quantity × factor × factor ...
function drawChain(p, y) {
  textSize(16);
  const rowHeight = 46;
  const startText = p.value + ' ' + p.startUnit;
  noStroke();
  fill('black');
  textAlign(LEFT, CENTER);
  text(startText, margin, y + rowHeight / 2);
  let x = margin + textWidth(startText) + 8;

  for (const i of selected) {
    const f = p.factors[i];
    const top = f.topValue + ' ' + f.topUnit;
    const bottom = f.bottomValue + ' ' + f.bottomUnit;
    const w = Math.max(textWidth(top), textWidth(bottom)) + 8;
    if (x + 18 + w > canvasWidth - margin) {
      x = margin;
      y += rowHeight;
    }
    noStroke();
    fill('black');
    textAlign(CENTER, CENTER);
    text('×', x + 7, y + rowHeight / 2);
    x += 18;
    text(top, x + w / 2, y + 12);
    text(bottom, x + w / 2, y + 34);
    stroke('black');
    line(x, y + 23, x + w, y + 23);
    x += w + 8;
  }
  textAlign(LEFT, TOP);
  return y + rowHeight;
}

// All units on one fraction bar, with matching pairs struck through
function drawTally(p, y) {
  const t = tally();
  textSize(15);
  noStroke();
  fill('black');
  textStyle(BOLD);
  text('Unit tally', margin, y);
  textAlign(RIGHT, TOP);
  text('Left over: ' + leftoverText(t), canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 22;

  textSize(20);
  const hasBottom = t.den.length > 0;
  const topWidth = unitRowWidth(t.num);
  const bottomWidth = unitRowWidth(t.den);
  const barWidth = Math.max(topWidth, bottomWidth, 40) + 16;
  const x = margin + 8;
  drawUnitRow(t.num, x + (barWidth - topWidth) / 2, y);
  if (hasBottom) {
    stroke('black');
    strokeWeight(1);
    line(x, y + 27, x + barWidth, y + 27);
    drawUnitRow(t.den, x + (barWidth - bottomWidth) / 2, y + 32);
  }

  textAlign(LEFT, TOP);
  return y + 58;
}

function unitRowWidth(items) {
  return items.reduce((sum, item) => sum + textWidth(item.unit), 0) +
    Math.max(0, items.length - 1) * 28;
}

function drawUnitRow(items, x, y) {
  items.forEach((item, i) => {
    noStroke();
    fill(item.cancelled ? 'gray' : 'black');
    if (i > 0) {
      textAlign(CENTER, TOP);
      text('×', x + 14, y);
      x += 28;
    }
    textAlign(LEFT, TOP);
    const w = textWidth(item.unit);
    text(item.unit, x, y);
    if (item.cancelled) {
      stroke('crimson');
      strokeWeight(2);
      line(x - 3, y + 15, x + w + 3, y + 6);
      strokeWeight(1);
    }
    x += w;
  });
}

function drawSummary() {
  const score = countCorrect();
  const w = canvasWidth - 2 * margin;
  textSize(20);
  textStyle(BOLD);
  let y = wrapText('Correct: ' + score + ' of ' + PROBLEMS.length, margin, 52, w, 26);
  textSize(16);
  y = wrapText(score === PROBLEMS.length ? '✓ Mastery reached' : 'Study the solutions, then try again.',
    margin, y + 4, w, 22) + 10;
  textStyle(NORMAL);
  PROBLEMS.forEach((p, i) => {
    textSize(15);
    y = drawBox((outcomes[i] ? '✓ ' : '✗ ') + workedSolution(p), margin, y, w, 'white',
      outcomes[i] ? 'seagreen' : 'chocolate', 21) + 10;
  });
}

// ---------- unit logic ----------

// Multiply the start units by each selected factor, then cancel matching pairs
function tally() {
  const p = PROBLEMS[problemIndex];
  const num = p.startNum.map(unit => ({ unit, cancelled: false }));
  const den = p.startDen.map(unit => ({ unit, cancelled: false }));
  for (const i of selected) {
    num.push({ unit: p.factors[i].topUnit, cancelled: false });
    den.push({ unit: p.factors[i].bottomUnit, cancelled: false });
  }
  for (const top of num) {
    const match = den.find(bottom => !bottom.cancelled && bottom.unit === top.unit);
    if (match) {
      top.cancelled = true;
      match.cancelled = true;
    }
  }
  return { num, den };
}

function remaining(items) {
  return items.filter(item => !item.cancelled).map(item => item.unit);
}

// Join units, writing a repeated unit with an exponent, such as in²
function joinUnits(units) {
  const counts = {};
  for (const u of units) counts[u] = (counts[u] || 0) + 1;
  const powers = { 2: '²', 3: '³', 4: '⁴' };
  return Object.keys(counts).map(u => u + (powers[counts[u]] || '')).join('·');
}

function leftoverText(t) {
  const num = joinUnits(remaining(t.num));
  const den = joinUnits(remaining(t.den));
  if (!den) return num || 'no units';
  return (num || '1') + '/' + den;
}

function sameUnits(a, b) {
  return a.slice().sort().join() === b.slice().sort().join();
}

// A unit that is left over but does not belong in the target
function wrongUnit(p, t) {
  const extras = [];
  for (const [have, want] of [[remaining(t.num), p.targetNum], [remaining(t.den), p.targetDen]]) {
    const wanted = want.slice();
    for (const u of have) {
      const k = wanted.indexOf(u);
      if (k >= 0) wanted.splice(k, 1); else extras.push(u);
    }
  }
  const starting = p.startNum.concat(p.startDen).find(u => extras.includes(u));
  return starting || extras[0];
}

function correctFactors(p) {
  // list them in the order the units appear in the start quantity
  const order = p.startNum.concat(p.startDen);
  const rank = f => order.findIndex(u => u === f.topUnit || u === f.bottomUnit);
  return p.factors.filter(f => f.correct).sort((a, b) => rank(a) - rank(b));
}

function workedSolution(p) {
  const chain = correctFactors(p)
    .map(f => ' × (' + f.topValue + ' ' + f.topUnit + ' / ' + f.bottomValue + ' ' + f.bottomUnit + ')')
    .join('');
  return p.value + ' ' + p.startUnit + chain + ' = ' + p.answer + ' ' + p.targetUnit;
}

function arithmetic(p) {
  return p.value + correctFactors(p)
    .map(f => ' × (' + f.topValue + ' ÷ ' + f.bottomValue + ')').join('');
}

// ---------- interaction ----------

function toggleFactor(i) {
  if (stage !== 'chain') return;
  const k = selected.indexOf(i);
  if (k >= 0) selected.splice(k, 1); else selected.push(i);
  feedback = null;
  refresh();
}

function checkChain() {
  if (stage !== 'chain' || selected.length === 0) return;
  const p = PROBLEMS[problemIndex];
  const t = tally();
  if (sameUnits(remaining(t.num), p.targetNum) && sameUnits(remaining(t.den), p.targetDen)) {
    stage = 'result';
    feedback = { text: 'Units cancel. You are left with ' + p.targetUnit +
      '. Now type the numerical result.', good: true };
  } else {
    chainMisses++;
    if (chainMisses >= MAX_ATTEMPTS) {
      miss(p);
    } else {
      feedback = { text: 'The units left over are ' + leftoverText(t) + ', not ' + p.targetUnit +
        '. Flip a factor so that ' + wrongUnit(p, t) + ' cancels.', good: false };
    }
  }
  refresh();
  if (stage === 'result') resultInput.elt.focus({ preventScroll: true });
}

function checkResult() {
  if (stage !== 'result') return;
  const entered = Number(resultInput.value());
  if (resultInput.value() === '' || !isFinite(entered)) return;
  const p = PROBLEMS[problemIndex];
  if (entered >= p.low && entered <= p.high) {
    stage = 'done';
    outcomes[problemIndex] = true;
    feedback = { text: '✓ Correct: ' + p.answer + ' ' + p.targetUnit + '.', good: true };
  } else {
    resultMisses++;
    if (resultMisses >= MAX_ATTEMPTS) {
      miss(p);
    } else {
      feedback = { text: 'Your chain is right, but the arithmetic is off. Recompute ' +
        arithmetic(p) + '.', good: false };
    }
  }
  refresh();
}

function miss(p) {
  stage = 'done';
  outcomes[problemIndex] = false;
  feedback = { text: 'Worked solution: ' + workedSolution(p), good: false };
}

function nextProblem() {
  if (problemIndex < PROBLEMS.length - 1) {
    problemIndex++;
    startProblem();
  } else {
    finished = true;
    refresh();
  }
}

function restart() {
  problemIndex = 0;
  outcomes = [];
  finished = false;
  startProblem();
}

function startProblem() {
  selected = [];
  stage = 'chain';
  chainMisses = 0;
  resultMisses = 0;
  feedback = null;
  resultInput.value('');
  buildFactorButtons();
  refresh();
}

function countCorrect() {
  return outcomes.filter(Boolean).length;
}

function updateResultButton() {
  if (resultInput.value() === '') checkResultButton.attribute('disabled', '');
  else checkResultButton.removeAttribute('disabled');
}

function refresh() {
  factorButtons.forEach((button, i) => {
    const on = selected.includes(i);
    button.style('background-color', on ? 'gold' : 'whitesmoke');
    button.style('border', on ? '3px solid navy' : '1px solid gray');
    button.attribute('aria-pressed', on ? 'true' : 'false');
    if (stage !== 'chain') button.attribute('disabled', ''); else button.removeAttribute('disabled');
    if (finished) button.hide(); else button.show();
  });

  if (!finished && stage === 'chain') checkChainButton.show(); else checkChainButton.hide();
  if (selected.length === 0) checkChainButton.attribute('disabled', '');
  else checkChainButton.removeAttribute('disabled');

  if (!finished && stage === 'result') {
    resultInput.show();
    checkResultButton.show();
  } else {
    resultInput.hide();
    checkResultButton.hide();
  }
  updateResultButton();

  if (!finished && stage === 'done') nextButton.show(); else nextButton.hide();
  nextButton.html(problemIndex < PROBLEMS.length - 1 ? 'Next problem' : 'Show summary');
  if (finished) restartButton.show(); else restartButton.hide();

  layoutControls();
  redraw();
}

function resultRowY() {
  return drawHeight + controlHeight - 40;
}

function layoutControls() {
  const buttonWidth = Math.min(124, Math.floor((canvasWidth - 32) / 3));
  let x = 10;
  let y = drawHeight + 8;
  for (const button of factorButtons) {
    button.size(buttonWidth, 48);
    if (x + buttonWidth > canvasWidth - 6) {
      x = 10;
      y += 54;
    }
    button.position(x, y);
    x += buttonWidth + 6;
  }
  const actionY = resultRowY();
  checkChainButton.position(10, actionY);
  resultInput.position(68, actionY);
  checkResultButton.position(240, actionY);
  nextButton.position(10, actionY);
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
