// Context Window Slider - p5.js MicroSim
// CANVAS_HEIGHT: 630
// Learning objective: calculate the exchange number at which a conversation
// overflows a given context window, and state which early instruction is lost.

let canvasWidth = 400;
let drawHeight = 510;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

const SCENARIOS = [
  { window: 8000, perExchange: 600 },
  { window: 4000, perExchange: 500 },
  { window: 16000, perExchange: 1200 }
];
const EXTRA = 3;          // exchanges shown after the overflow
const FRAMES_PER_EXCHANGE = 24;
const FIRST_MESSAGE = 'Use SI units. Board: Pico 2 W.';

// The exchange at which the total first exceeds the window
function overflowExchange(s) {
  return Math.floor(s.window / s.perExchange) + 1;
}
function lastExchange(s) {
  return overflowExchange(s) + EXTRA;
}

let scenarioIndex = 0;
let exchanges = 1;          // exchanges on the tape
let shownDrop = 0;          // dropped tokens as drawn (eases toward the true value)
let running = false;        // Run to the end in progress
let frameCounter = 0;
let predictions = [null, null, null];   // committed prediction per scenario
let reached = [false, false, false];      // has the tape reached the overflow in each scenario?
let message = '';

let scenarioSelect, resetButton, predictionInput, addButton, runButton;
let predictLabel = 'Overflow exchange:';

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  scenarioSelect = createSelect();
  scenarioSelect.parent(document.querySelector('main'));
  SCENARIOS.forEach((s, i) => scenarioSelect.option(scenarioName(s, i), String(i)));
  scenarioSelect.attribute('aria-label', 'Scenario');
  scenarioSelect.style('font-size', '15px');
  scenarioSelect.changed(() => { scenarioIndex = Number(scenarioSelect.value()); loadScenario(); });

  resetButton = makeButton('Reset', resetScenario);

  predictionInput = createInput('');
  predictionInput.parent(document.querySelector('main'));
  predictionInput.attribute('aria-label', 'Overflow exchange');
  predictionInput.attribute('inputmode', 'numeric');
  predictionInput.size(44);
  predictionInput.style('font-size', '15px');
  predictionInput.style('height', '24px');

  addButton = makeButton('Add exchange', addExchange);
  runButton = makeButton('Run to the end', runToEnd);

  noLoop();
  loadScenario();
  describe('A tape of conversation exchanges slides through a fixed context window. Predict the exchange ' +
    'at which the conversation overflows the window, then add exchanges and watch the first message, ' +
    'which sets SI units and the Pico 2 W board, slide out of view.', LABEL);
}

function scenarioName(s, i) {
  return (i + 1) + ': window ' + s.window.toLocaleString('en-US') + ', ' +
    s.perExchange.toLocaleString('en-US') + ' per exchange';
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

function fmt(n) {
  return Math.round(n).toLocaleString('en-US');
}

function draw() {
  update();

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
  text('Context Window Slider', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  const s = SCENARIOS[scenarioIndex];
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  let y = wrapText('Window: ' + fmt(s.window) + ' tokens.  Each exchange: ' + fmt(s.perExchange) +
    ' tokens.', margin, 44, w, 21);
  textStyle(NORMAL);
  y = drawTape(y + 8);
  y = drawStatus(y + 8);
  drawFeedback(y + 6);
  drawControlLabels();
}

// ---------- animation ----------

function update() {
  const s = SCENARIOS[scenarioIndex];
  if (running) {
    frameCounter++;
    if (frameCounter >= FRAMES_PER_EXCHANGE) {
      frameCounter = 0;
      if (exchanges < lastExchange(s)) exchanges++;
      if (exchanges >= overflowExchange(s)) reached[scenarioIndex] = true;
      if (exchanges >= lastExchange(s)) {
        running = false;
        refresh(false);
      }
    }
  }
  const target = Math.max(0, exchanges * s.perExchange - s.window);
  shownDrop += (target - shownDrop) * 0.2;
  if (Math.abs(target - shownDrop) < 1) shownDrop = target;
  if (!running && shownDrop === target) noLoop();
}

// ---------- tape ----------

function drawTape(top) {
  const s = SCENARIOS[scenarioIndex];
  const narrow = canvasWidth < 520;
  const tapeLeft = margin;
  const tapeRight = canvasWidth - margin;
  const frameW = 0.62 * (tapeRight - tapeLeft);
  const frameRight = tapeRight - 4;
  const frameLeft = frameRight - frameW;
  const scale = frameW / s.window;
  const calloutY = top;
  const labelY = top + 40;
  const tapeY = top + 64;
  const tapeH = 38;
  const firstLost = exchanges * s.perExchange > s.window;

  // window frame label
  noStroke();
  fill('steelblue');
  textSize(14);
  textStyle(BOLD);
  textAlign(CENTER, TOP);
  text('Context window: ' + fmt(s.window) + ' tokens', (frameLeft + frameRight) / 2, labelY);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);

  // blocks
  textSize(narrow ? 12 : 13);
  for (let i = 1; i <= exchanges; i++) {
    const x1 = frameLeft + ((i - 1) * s.perExchange - shownDrop) * scale;
    const x2 = x1 + s.perExchange * scale;
    if (x2 <= tapeLeft) continue;
    const left = Math.max(x1, tapeLeft);
    const inside = i === 1 ? 'gold' : 'lightsteelblue';
    // part outside the window is gray
    stroke('white');
    strokeWeight(1);
    if (left < frameLeft) {
      fill('lightgray');
      rect(left, tapeY, Math.min(x2, frameLeft) - left, tapeH);
    }
    if (x2 > frameLeft) {
      fill(inside);
      const start = Math.max(left, frameLeft);
      rect(start, tapeY, x2 - start, tapeH);
    }
    noStroke();
    fill(x2 <= frameLeft + 1 ? 'gray' : 'black');
    textAlign(CENTER, CENTER);
    if (x2 - left >= textWidth(String(i)) + 3) text(i, (left + x2) / 2, tapeY + tapeH / 2);
  }
  textAlign(LEFT, TOP);

  // the frame itself
  noFill();
  stroke('steelblue');
  strokeWeight(3);
  rect(frameLeft, tapeY - 6, frameW, tapeH + 12, 4);
  strokeWeight(1);

  // callout for message 1
  const b1 = frameLeft + (0 - shownDrop) * scale + s.perExchange * scale / 2;
  const bx = Math.max(b1, tapeLeft + 4);
  textSize(14);
  const label = 'Message 1: ' + FIRST_MESSAGE + (firstLost ? ' (dropped)' : '');
  const tw = textWidth(label);
  const tx = constrain(bx - 20, tapeLeft, tapeRight - tw);
  stroke(firstLost ? 'gray' : 'goldenrod');
  strokeWeight(1.5);
  line(bx, calloutY + 22, bx, tapeY);
  noStroke();
  fill(firstLost ? 'gainsboro' : 'lightyellow');
  rect(tx - 4, calloutY, tw + 8, 22, 4);
  fill(firstLost ? 'dimgray' : 'black');
  text(label, tx, calloutY + 4);
  if (firstLost) {
    stroke('dimgray');
    line(tx, calloutY + 11, tx + textWidth('Message 1: ' + FIRST_MESSAGE), calloutY + 11);
    noStroke();
  }
  if (shownDrop > 0) {
    noStroke();
    fill('dimgray');
    textSize(14);
    textAlign(LEFT, TOP);
    const full = 'dropped: the model cannot see these';
    text(textWidth(full) <= frameLeft - tapeLeft - 4 ? full : 'dropped', tapeLeft, tapeY + tapeH + 9);
    textAlign(LEFT, TOP);
  }
  return tapeY + tapeH + 28;
}

function drawStatus(y) {
  const s = SCENARIOS[scenarioIndex];
  const total = exchanges * s.perExchange;
  const inWindow = Math.min(total, s.window);
  const dropped = Math.max(0, total - s.window);
  const w = canvasWidth - 2 * margin;
  noStroke();
  fill('black');
  textSize(15);
  y = wrapText('Exchange ' + exchanges + ' of ' + lastExchange(s) + '.  Conversation: ' + fmt(total) +
    ' tokens.  In the window: ' + fmt(inWindow) + '.  Dropped: ' + fmt(dropped) + '.', margin, y, w, 20);

  // per-scenario results, shown once each scenario's tape has reached its overflow
  const marks = SCENARIOS.map((sc, i) => {
    if (!revealed(i)) return (i + 1) + ': —';
    return (i + 1) + ': ' + (isCorrect(i) ? '✓' : '✗');
  });
  const score = SCENARIOS.filter((sc, i) => revealed(i) && isCorrect(i)).length;
  textStyle(BOLD);
  y = wrapText('Scenarios correct: ' + score + ' of 3   (' + marks.join('  ') + ')' +
    (score === 3 ? '   ✓ Mastery reached' : ''), margin, y + 2, w, 20);
  textStyle(NORMAL);
  return y;
}

function revealed(i) {
  return predictions[i] !== null && reached[i];
}

function isCorrect(i) {
  return predictions[i] !== null && Math.abs(predictions[i] - overflowExchange(SCENARIOS[i])) <= 1;
}

function drawFeedback(y) {
  const s = SCENARIOS[scenarioIndex];
  const n = overflowExchange(s);
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const size = narrow ? 14 : 15;
  const lead = narrow ? 18 : 20;
  textSize(size);
  if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
    return;
  }
  const p = predictions[scenarioIndex];
  if (p === null) {
    fill('black');
    wrapText('How many exchanges fit before the conversation is longer than the window? ' +
      'Type the exchange at which it first overflows, then press Add exchange or Run to the end.',
      margin, y, w, lead);
    return;
  }
  if (!reached[scenarioIndex]) {
    fill('black');
    wrapText('Your prediction: overflow at exchange ' + p + '. Keep adding exchanges.', margin, y, w, lead);
    return;
  }
  const quotient = s.window / s.perExchange;
  const exact = Number.isInteger(quotient);
  const how = fmt(s.window) + ' / ' + fmt(s.perExchange) + ' = ' +
    (exact ? quotient : quotient.toFixed(1)) + ', so ' + (n - 1) + ' exchanges ' +
    (exact ? 'exactly fill' : 'fit in') + ' the window and exchange ' + n + ' overflows.';
  const good = isCorrect(scenarioIndex);
  const text1 = good
    ? '✓ Correct: overflow at exchange ' + n + (p === n ? '.' : ' (you said ' + p + ', within one).') + ' ' + how
    : '✗ Not quite: divide the window size by the tokens per exchange. ' + how;
  y = drawBox(text1, margin, y, w, good ? 'honeydew' : 'seashell', good ? 'seagreen' : 'chocolate', lead) + 6;
  if (exchanges >= lastExchange(s)) {
    drawBox('The first message, with your units and board, is no longer visible to the model. ' +
      'You ask: "What torque does the shoulder servo need for the 20 g marker at 150 mm?" ' +
      'Likely drifted answer: "About 0.022 ft·lbf (0.26 in·lbf)." The value matches 0.0294 N·m, ' +
      'but the units drifted, and nothing warned you.', margin, y, w, 'white', 'steelblue', lead);
  }
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text(predictLabel, 10, drawHeight + 61);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

// The first press of Add exchange or Run to the end locks the prediction
function lockPrediction() {
  if (predictions[scenarioIndex] !== null) return true;
  const raw = String(predictionInput.value()).trim();
  const value = Number(raw);
  if (raw === '' || !Number.isInteger(value) || value < 1 || value > 100) {
    message = 'Type the exchange number (a whole number) at which you predict the overflow, then press Add exchange or Run to the end.';
    redraw();
    return false;
  }
  predictions[scenarioIndex] = value;
  message = '';
  refresh(false);
  return true;
}

function addExchange() {
  const s = SCENARIOS[scenarioIndex];
  if (running || !lockPrediction()) return;
  if (exchanges < lastExchange(s)) exchanges++;
  if (exchanges >= overflowExchange(s)) reached[scenarioIndex] = true;
  refresh(false);
  loop();
}

function runToEnd() {
  const s = SCENARIOS[scenarioIndex];
  if (running || !lockPrediction()) return;
  if (exchanges >= lastExchange(s)) return;
  running = true;
  frameCounter = FRAMES_PER_EXCHANGE - 1;   // first step right away
  refresh(false);
  loop();
}

function loadScenario() {
  running = false;
  exchanges = 1;
  shownDrop = 0;
  message = '';
  const p = predictions[scenarioIndex];
  predictionInput.value(p === null ? '' : String(p));
  refresh(true);
}

function resetScenario() {
  predictions[scenarioIndex] = null;
  reached[scenarioIndex] = false;
  loadScenario();
}

function refresh(redrawNow) {
  const s = SCENARIOS[scenarioIndex];
  const locked = predictions[scenarioIndex] !== null;
  if (locked) predictionInput.attribute('disabled', ''); else predictionInput.removeAttribute('disabled');
  const atEnd = exchanges >= lastExchange(s);
  if (running || atEnd) {
    addButton.attribute('disabled', '');
    runButton.attribute('disabled', '');
  } else {
    addButton.removeAttribute('disabled');
    runButton.removeAttribute('disabled');
  }
  layoutControls();
  if (redrawNow) redraw();
}

function layoutControls() {
  scenarioSelect.position(10, drawHeight + 10);
  resetButton.position(10 + scenarioSelect.elt.offsetWidth + 8, drawHeight + 8);
  textSize(15);
  predictLabel = canvasWidth < 520 ? 'Overflow at:' : 'Overflow exchange:';
  const inputX = 10 + textWidth(predictLabel) + 8;
  predictionInput.position(inputX, drawHeight + 48);
  let x = inputX + predictionInput.elt.offsetWidth + 8;
  addButton.position(x, drawHeight + 46);
  x += addButton.elt.offsetWidth + 6;
  if (x + runButton.elt.offsetWidth > canvasWidth - 6) {
    runButton.position(10, drawHeight + 84);
  } else {
    runButton.position(x, drawHeight + 46);
  }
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
