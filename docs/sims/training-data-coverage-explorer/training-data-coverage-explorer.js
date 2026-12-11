// Training Data Coverage Explorer - p5.js MicroSim
// CANVAS_HEIGHT: 640
// Learning objective: differentiate between a prediction made inside the
// range of the training data and one made outside it, and find the current
// above which the model's error passes 10%.

let canvasWidth = 400;
let drawHeight = 525;
let controlHeight = 115;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let sliderLeftMargin = 250;

const MAX_CURRENT = 2.5;      // A, right end of the chart
const MAX_TORQUE = 0.25;      // N·m, top of the chart
const SLOPE = 0.10;           // N·m/A, slope of the illustrative servo
const STALL = 0.18;           // N·m, illustrative stall torque
const LIMIT = 0.10;           // 10% error limit
const TOLERANCE = 0.1;        // A, a check within 0.1 A counts as correct

// Illustrative servo: torque rises at 0.10 N·m/A and flattens at 0.18 N·m (at 1.8 A).
function trueTorque(current) {
  return Math.min(SLOPE * current, STALL);
}

// Training points: the first five are the chapter's measurements.
// The rest lie on the curve with small fixed offsets.
const POINTS = [
  { i: 0.2, t: 0.021 }, { i: 0.4, t: 0.040 }, { i: 0.6, t: 0.062 },
  { i: 0.8, t: 0.079 }, { i: 1.0, t: 0.101 }, { i: 1.5, t: 0.149 },
  { i: 2.0, t: 0.179 }, { i: 2.4, t: 0.181 }
];

let k = null;              // learned constant, N·m/A (null until fitted)
let fittedLimit = null;    // largest training current actually used, A
let fittedCount = 0;
let predictions = [];      // { current, model, truth, error, inside }
let checkResult = null;    // { answer, crossover, correct, lowBad, lowEdge }
let message = '';

let limitSlider, fitButton, currentInput, predictButton, answerInput, checkButton;
let askLabelX = 0, askLabel = '', checkLabel = '';

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  limitSlider = createSlider(0.4, 2.5, 1.0, 0.1);
  limitSlider.parent(document.querySelector('main'));
  limitSlider.attribute('aria-label', 'Largest training current in amperes');
  limitSlider.input(sliderMoved);

  fitButton = makeButton('Fit the model', fitModel);
  currentInput = makeInput('Ask the model at current in amperes', predict);
  predictButton = makeButton('Predict', predict);
  answerInput = makeInput('Current at which the error passes 10 percent, in amperes', check);
  checkButton = makeButton('Check', check);

  noLoop();
  fitModel();          // starting state: training limit 1.0 A, model fitted
  message = '';
  layoutControls();
  describe('A chart of servo torque against motor current. A gray curve rises and then flattens at ' +
    'the stall torque. Choose how many training points the model sees, fit a straight line ' +
    'through the origin, ask for predictions, and find the current where the error passes 10%.', LABEL);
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

function makeInput(ariaLabel, action) {
  const input = createInput('');
  input.parent(document.querySelector('main'));
  input.attribute('aria-label', ariaLabel);
  input.attribute('inputmode', 'decimal');
  input.size(56);
  input.style('font-size', '15px');
  input.style('height', '24px');
  input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') action(); });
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
  text('Training Data Coverage Explorer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  let y = drawLegend(42);
  y = drawChart(y + 8);
  drawReadout(y + 6);
  drawControlLabels();
}

// ---------- chart ----------

function drawLegend(y) {
  textSize(14);
  const items = [
    { kind: 'curve', label: 'true torque (illustrative servo, not a measurement)' },
    { kind: 'line', label: 'model τ = kI' },
    { kind: 'dot', label: 'training point' },
    { kind: 'hollow', label: 'hidden from training' }
  ];
  let x = margin;
  for (const item of items) {
    const w = 26 + textWidth(item.label) + 16;
    if (x + w > canvasWidth - margin && x > margin) {
      x = margin;
      y += 20;
    }
    drawLegendMark(item.kind, x + 10, y + 8);
    noStroke();
    fill('black');
    text(item.label, x + 24, y);
    x += w;
  }
  return y + 20;
}

function drawLegendMark(kind, x, y) {
  if (kind === 'curve') { stroke('gray'); strokeWeight(3); line(x - 10, y, x + 10, y); }
  if (kind === 'line') { stroke('royalblue'); strokeWeight(2); line(x - 10, y, x + 10, y); }
  if (kind === 'dot') { stroke('black'); strokeWeight(1); fill('darkorange'); circle(x, y, 9); }
  if (kind === 'hollow') { stroke('gray'); strokeWeight(1.5); fill('aliceblue'); circle(x, y, 9); }
  strokeWeight(1);
}

// Chart geometry is shared with the drawing helpers below
let plotLeft, plotRight, plotTop, plotBottom;

function px(current) { return map(current, 0, MAX_CURRENT, plotLeft, plotRight); }
function py(torque) { return map(torque, 0, MAX_TORQUE, plotBottom, plotTop); }

function drawChart(top) {
  plotLeft = margin + 56;
  plotRight = canvasWidth - margin - 6;
  plotTop = top + 4;
  plotBottom = plotTop + (canvasWidth < 520 ? 150 : 215);

  noStroke();
  fill('white');
  rect(plotLeft, plotTop, plotRight - plotLeft, plotBottom - plotTop);

  // training range, shaded
  if (k !== null) {
    fill(173, 216, 230, 110);
    rect(plotLeft, plotTop, px(fittedLimit) - plotLeft, plotBottom - plotTop);
    fill('steelblue');
    textSize(13);
    textAlign(LEFT, TOP);
    text('training data', plotLeft + 4, plotTop + 4);
  }

  // the ±10% band around the true torque, after Check
  if (checkResult) {
    fill(46, 139, 87, 60);
    beginShape();
    for (let c = 0; c <= MAX_CURRENT + 1e-9; c += 0.02) vertex(px(c), py(1.1 * trueTorque(c)));
    for (let c = MAX_CURRENT; c >= -1e-9; c -= 0.02) vertex(px(c), py(0.9 * trueTorque(Math.max(c, 0))));
    endShape(CLOSE);
  }

  // grid and ticks
  textSize(13);
  for (let c = 0; c <= MAX_CURRENT + 1e-9; c += 0.5) {
    stroke('gainsboro');
    line(px(c), plotTop, px(c), plotBottom);
    noStroke();
    fill('black');
    textAlign(CENTER, TOP);
    text(c.toFixed(1), px(c), plotBottom + 4);
  }
  for (let t = 0; t <= MAX_TORQUE + 1e-9; t += 0.05) {
    stroke('gainsboro');
    line(plotLeft, py(t), plotRight, py(t));
    noStroke();
    fill('black');
    textAlign(RIGHT, CENTER);
    text(t.toFixed(2), plotLeft - 4, py(t));
  }
  stroke('black');
  noFill();
  rect(plotLeft, plotTop, plotRight - plotLeft, plotBottom - plotTop);

  // axis titles
  noStroke();
  fill('black');
  textSize(14);
  textAlign(CENTER, TOP);
  text('Motor current I (A)', (plotLeft + plotRight) / 2, plotBottom + 20);
  push();
  translate(4, (plotTop + plotBottom) / 2);
  rotate(-HALF_PI);
  textAlign(CENTER, TOP);
  text('Torque τ (N·m)', 0, 0);
  pop();

  // true torque curve
  stroke('gray');
  strokeWeight(3);
  line(px(0), py(0), px(STALL / SLOPE), py(STALL));
  line(px(STALL / SLOPE), py(STALL), px(MAX_CURRENT), py(STALL));
  noStroke();
  fill('dimgray');
  textSize(13);
  textAlign(RIGHT, BOTTOM);
  text('stall 0.18 N·m', plotRight - 4, py(STALL) - 7);

  // model line, clipped to the chart
  if (k !== null) {
    const end = Math.min(MAX_CURRENT, MAX_TORQUE / k);
    stroke('royalblue');
    strokeWeight(2);
    line(px(0), py(0), px(end), py(k * end));
  }

  // crossover marker, after Check
  if (checkResult && checkResult.crossover !== null) {
    const x = px(checkResult.crossover);
    stroke('crimson');
    strokeWeight(2);
    drawingContext.setLineDash([5, 4]);
    line(x, plotTop, x, plotBottom);
    drawingContext.setLineDash([]);
    noStroke();
    fill('crimson');
    textSize(13);
    textAlign(x > (plotLeft + plotRight) / 2 ? RIGHT : LEFT, TOP);
    text(checkResult.crossover.toFixed(2) + ' A', x + (x > (plotLeft + plotRight) / 2 ? -4 : 4), plotBottom - 20);
  }

  // training points
  const limit = limitValue();
  for (const p of POINTS) {
    const used = p.i <= limit + 1e-9;
    stroke(used ? 'black' : 'gray');
    strokeWeight(used ? 1 : 1.5);
    fill(used ? 'darkorange' : 'white');
    circle(px(p.i), py(p.t), 9);
  }

  // predictions
  predictions.forEach((p, n) => {
    const x = px(p.current);
    stroke('purple');
    strokeWeight(1.5);
    line(x, py(p.model), x, py(p.truth));
    noStroke();
    fill('purple');
    quad(x, py(Math.min(p.model, MAX_TORQUE)) - 6, x + 5, py(Math.min(p.model, MAX_TORQUE)),
      x, py(Math.min(p.model, MAX_TORQUE)) + 6, x - 5, py(Math.min(p.model, MAX_TORQUE)));
    fill('dimgray');
    circle(x, py(p.truth), 8);
    fill('purple');
    textSize(13);
    textAlign(CENTER, BOTTOM);
    text('P' + (n + 1), x, py(Math.min(p.model, MAX_TORQUE)) - 7);
  });
  strokeWeight(1);
  textAlign(LEFT, TOP);
  return plotBottom + 40;
}

// ---------- text below the chart ----------

function drawReadout(y) {
  const narrow = canvasWidth < 520;
  const w = canvasWidth - 2 * margin;
  const size = narrow ? 14 : 15;
  const lead = size + 4;
  fill('black');
  textSize(size);
  textStyle(BOLD);
  if (k === null) {
    y = wrapText('Training range changed. Press Fit the model to train on the points up to ' +
      limitValue().toFixed(1) + ' A.', margin, y, w, lead);
  } else {
    y = wrapText('Model: τ = ' + k.toFixed(3) + ' N·m/A × I (' + fittedCount +
      ' points, up to ' + fittedLimit.toFixed(1) + ' A)', margin, y, w, lead);
  }
  textStyle(NORMAL);
  y += 2;

  if (predictions.length > 0) y = drawTable(y, size, lead);

  let box = null;
  if (message) {
    box = { text: message, bg: 'lightyellow', border: 'goldenrod' };
  } else if (checkResult) {
    box = { text: checkText(), bg: checkResult.correct ? 'honeydew' : 'seashell',
      border: checkResult.correct ? 'seagreen' : 'chocolate' };
  } else if (predictions.length > 0) {
    const p = predictions[predictions.length - 1];
    box = { text: 'P' + predictions.length + ' at ' + p.current.toFixed(2) + ' A: ' +
      (p.inside ? 'Inside training range' : 'Outside training range') + ': error ' +
      p.error.toFixed(1) + '%', bg: 'white', border: 'steelblue' };
  } else if (k !== null) {
    fill('dimgray');
    wrapText('Ask the model at three currents, inside and outside the training range.', margin, y, w, lead);
  }
  if (box) {
    textSize(size);
    drawBox(box.text, margin, y + 6, w, box.bg, box.border, lead);
  }
}

// One row per prediction: current, model, true torque, range, error
function drawTable(y, size, lead) {
  const cols = ['', 'Current', 'Model', 'True', 'Range', 'Error'];
  const x = [0, 0.08, 0.27, 0.45, 0.63, 0.83].map(f => margin + f * (canvasWidth - 2 * margin));
  textSize(size);
  textStyle(BOLD);
  noStroke();
  fill('black');
  cols.forEach((c, i) => text(c, x[i], y));
  textStyle(NORMAL);
  y += lead;
  predictions.forEach((p, n) => {
    fill('purple');
    text('P' + (n + 1), x[0], y);
    fill('black');
    text(p.current.toFixed(2) + ' A', x[1], y);
    text(p.model.toFixed(3), x[2], y);
    text(p.truth.toFixed(3), x[3], y);
    text(p.inside ? 'inside' : 'outside', x[4], y);
    fill(p.error > 10 ? 'firebrick' : 'black');
    text(p.error.toFixed(1) + '%', x[5], y);
    y += lead;
  });
  fill('black');
  return y;
}

function checkText() {
  const r = checkResult;
  if (r.crossover === null) {
    return 'The error stays within 10% up to 2.5 A for this model.';
  }
  let s = r.correct
    ? '✓ Correct: the error passes 10% at about ' + r.crossover.toFixed(2) + ' A.'
    : '✗ Not quite: the error passes 10% at about ' + r.crossover.toFixed(2) + ' A. ' +
      (fittedLimit < 2.4 ? 'Try a larger training range and compare.' : 'Try a smaller training range and compare.');
  if (r.lowBad) {
    s += ' The line is also more than 10% low below ' + r.lowEdge.toFixed(2) +
      ' A: points on the flat part tilted it, so more data did not help.';
  }
  return s + ' Green band: within 10%.';
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text('Largest training current: ' + limitValue().toFixed(1) + ' A', 10, drawHeight + 20);
  text(askLabel, askLabelX, drawHeight + 59);
  text(checkLabel, 10, drawHeight + 95);
  textAlign(LEFT, TOP);
}

// ---------- model ----------

function limitValue() {
  return Number(limitSlider.value());
}

function fitModel() {
  const limit = limitValue();
  const used = POINTS.filter(p => p.i <= limit + 1e-9);
  let sumIT = 0, sumII = 0;
  for (const p of used) {
    sumIT += p.i * p.t;
    sumII += p.i * p.i;
  }
  k = sumIT / sumII;
  fittedLimit = used[used.length - 1].i;
  fittedCount = used.length;
  predictions = [];
  checkResult = null;
  message = 'Fitted k = ΣIτ / ΣI² = ' + sumIT.toFixed(4) + ' / ' + sumII.toFixed(2) +
    ' = ' + k.toFixed(3) + ' N·m/A.';
  redraw();
}

function errorAt(current) {
  const truth = trueTorque(current);
  return Math.abs(k * current - truth) / truth;
}

// The current above which the error stays above 10% (scan in 0.001 A steps)
function crossover() {
  let lastGood = null;
  let firstGood = null;
  for (let n = 1; n <= MAX_CURRENT * 1000; n++) {
    const c = n / 1000;
    if (errorAt(c) <= LIMIT) {
      lastGood = c;
      if (firstGood === null) firstGood = c;
    }
  }
  if (lastGood === null) return { crossover: 0, lowBad: false, lowEdge: 0 };
  const atEnd = lastGood >= MAX_CURRENT - 1e-9;
  return {
    crossover: atEnd ? null : lastGood,
    lowBad: errorAt(0.001) > LIMIT,
    lowEdge: firstGood
  };
}

// ---------- interaction ----------

function sliderMoved() {
  k = null;
  predictions = [];
  checkResult = null;
  message = '';
  redraw();
}

function readNumber(input) {
  const value = parseFloat(String(input.value()).replace(',', '.'));
  return isFinite(value) ? value : null;
}

function predict() {
  if (k === null) { message = 'Press Fit the model first.'; redraw(); return; }
  const current = readNumber(currentInput);
  if (current === null || current < 0.05 || current > MAX_CURRENT) {
    message = 'Type a current from 0.05 to 2.5 A, then press Predict.';
    redraw();
    return;
  }
  const truth = trueTorque(current);
  predictions.push({
    current: current,
    model: k * current,
    truth: truth,
    error: errorAt(current) * 100,
    inside: current <= fittedLimit + 1e-9
  });
  if (predictions.length > 3) predictions.shift();
  message = '';
  redraw();
}

function check() {
  if (k === null) { message = 'Press Fit the model first.'; redraw(); return; }
  const answer = readNumber(answerInput);
  if (answer === null || answer < 0 || answer > MAX_CURRENT) {
    message = 'Type the current (0 to 2.5 A) where you think the error first passes 10%, then press Check.';
    redraw();
    return;
  }
  const result = crossover();
  checkResult = {
    answer: answer,
    crossover: result.crossover,
    lowBad: result.lowBad,
    lowEdge: result.lowEdge,
    correct: result.crossover !== null && Math.abs(answer - result.crossover) <= TOLERANCE
  };
  message = '';
  redraw();
}

// ---------- layout ----------

function layoutControls() {
  limitSlider.position(sliderLeftMargin, drawHeight + 12);
  limitSlider.size(canvasWidth - sliderLeftMargin - 20);

  const narrow = canvasWidth < 560;
  fitButton.position(10, drawHeight + 44);
  textSize(15);
  askLabel = narrow ? 'Ask at (A):' : 'Ask the model at current (A):';
  askLabelX = 10 + fitButton.elt.offsetWidth + 12;
  const askInputX = askLabelX + textWidth(askLabel) + 8;
  currentInput.position(askInputX, drawHeight + 46);
  predictButton.position(askInputX + currentInput.elt.offsetWidth + 6, drawHeight + 44);

  checkLabel = narrow ? 'Error passes 10% at (A):' : 'Error first passes 10% at current (A):';
  const checkInputX = 10 + textWidth(checkLabel) + 8;
  answerInput.position(checkInputX, drawHeight + 82);
  checkButton.position(checkInputX + answerInput.elt.offsetWidth + 6, drawHeight + 80);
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
  if (!str) return y;
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  fill('black');
  return y;
}

// Draw wrapped text in a rounded box and return the y position below it
function drawBox(str, x, y, w, background, border, lineHeight) {
  const h = splitLines(str, w - 24).length * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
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
