// Node Voltage Predictor - p5.js MicroSim
// CANVAS_HEIGHT: 595
// Learning objective: calculate the voltage at a marked point, across a resistor, or the
// current in a series resistor circuit from a 3.3 V supply, to within the stated tolerances.

let canvasWidth = 400;
let drawHeight = 510;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let contentBottom = 0;   // lowest y drawn in the text column (for layout checks)

const MASTERY = 6;
const SUPPLY = 3.3;      // volts, ideal supply
const FORMULA = 'I = V_supply / R_total, then V = I × R for each resistor.';
const HINT = 'Not quite. Try again. Hint: find the current first, then multiply by the resistance you care about.';

// The circuits used in the challenges and in exploration (resistors in series, top to bottom)
const CIRCUITS = [
  { name: '330 Ω', rs: [330] },
  { name: '1 kΩ + 2 kΩ', rs: [1000, 2000] },
  { name: '1 kΩ + 1 kΩ', rs: [1000, 1000] },
  { name: '1 kΩ + 1 kΩ + 2 kΩ', rs: [1000, 1000, 2000] },
  { name: '2.2 kΩ + 3.3 kΩ', rs: [2200, 3300] }
];

// The eight challenges in fixed order. ground is the index of the grounded node (0 = top).
// kind: 'node' (voltage at a node), 'across' (voltage across one resistor), 'current' (mA).
const CHALLENGES = [
  { circuit: 0, ground: 1, kind: 'across', part: 0, unit: 'V', tol: 0.05,
    question: 'How much voltage does the resistor take? Give the voltage across the 330 Ω resistor, in volts.',
    why: 'One resistor takes the whole supply voltage.' },
  { circuit: 0, ground: 1, kind: 'current', unit: 'mA', tol: 0.2,
    question: 'What is the current through the 330 Ω resistor, in mA?',
    why: '3.3 V / 330 Ω = 0.0100 A.' },
  { circuit: 1, ground: 2, kind: 'node', node: 1, unit: 'V', tol: 0.05,
    question: 'What is the voltage at point B, the point between the resistors?',
    why: 'The current is 3.3 V / 3 kΩ = 1.1 mA, and the lower resistor drops 1.1 mA × 2 kΩ = 2.2 V.' },
  { circuit: 1, ground: 2, kind: 'across', part: 0, unit: 'V', tol: 0.05,
    question: 'What is the voltage across the 1 kΩ resistor?',
    why: '1.1 mA × 1 kΩ = 1.1 V, and 1.1 V + 2.2 V = 3.3 V.' },
  { circuit: 2, ground: 2, kind: 'node', node: 1, unit: 'V', tol: 0.05,
    question: 'What is the voltage at point B, the point between the resistors?',
    why: 'Equal resistors share the voltage equally: 3.3 V / 2.' },
  { circuit: 3, ground: 3, kind: 'node', node: 1, unit: 'V', tol: 0.05,
    question: 'What is the voltage at point B, between the first and second resistors?',
    why: 'The current is 3.3 V / 4 kΩ = 0.825 mA, so the first resistor drops 0.825 V and 3.3 − 0.825 = 2.475 V.' },
  { circuit: 4, ground: 2, kind: 'node', node: 1, unit: 'V', tol: 0.05,
    question: 'What is the voltage at point B, the point between the resistors?',
    why: 'The current is 3.3 V / 5.5 kΩ = 0.6 mA, and the lower resistor drops 0.6 mA × 3.3 kΩ = 1.98 V.' },
  { circuit: 1, ground: 1, kind: 'node', node: 0, unit: 'V', tol: 0.05, movedGround: true,
    question: 'Ground has moved to point B. The supply is unchanged. What is the voltage at point A, ' +
      'the top of the 1 kΩ resistor, compared with the new ground?',
    why: 'The drop across the 1 kΩ resistor is still 1.1 V, so the top is 1.1 V above the new ground. The bottom end is then at −2.2 V.' }
];

let cIndex = 0;
let attempts = [];   // numbers typed for each challenge (at most two)
let outcomes = [];   // 'right' or 'missed' once a challenge is resolved
let message = '';
let finished = false;
let exploring = false;
let resetScroll = false;
let exploreCircuit = 1;
let exploreGround = 2;
let nodePos = [];        // screen positions of the nodes in the current drawing
let draggingGround = false;
let dragPoint = null;

let answerInput, checkButton, nextButton, exploreButton, retryButton;
let circuitSelect, groundSelect, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  answerInput = createInput('');
  answerInput.parent(document.querySelector('main'));
  answerInput.attribute('aria-label', 'Your answer');
  answerInput.attribute('inputmode', 'decimal');
  answerInput.attribute('autocomplete', 'off');
  answerInput.size(90);
  answerInput.style('font-size', '15px');
  answerInput.style('height', '24px');
  answerInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next challenge', nextChallenge);
  exploreButton = makeButton('Explore', toggleExplore);
  retryButton = makeButton('Try again', restart);

  circuitSelect = createSelect();
  circuitSelect.parent(document.querySelector('main'));
  circuitSelect.attribute('aria-label', 'Circuit to explore');
  CIRCUITS.forEach((c, i) => circuitSelect.option(c.name, String(i)));
  circuitSelect.style('font-size', '15px');
  circuitSelect.changed(() => {
    exploreCircuit = Number(circuitSelect.value());
    exploreGround = CIRCUITS[exploreCircuit].rs.length;
    fillGroundSelect();
    startExploring();
  });

  groundSelect = createSelect();
  groundSelect.parent(document.querySelector('main'));
  groundSelect.attribute('aria-label', 'Node to use as ground');
  groundSelect.style('font-size', '15px');
  groundSelect.changed(() => {
    exploreGround = Number(groundSelect.value());
    startExploring();
  });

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
  describe('Eight calculation challenges on series resistor circuits powered by a 3.3 V supply. ' +
    'A circuit diagram shows the supply, the resistors, the lettered points between them, and the ' +
    'ground marker. Type a voltage or current and press Check; the model answer, the current path, ' +
    'and every point voltage and resistor drop then appear. In challenge 8 the ground marker moves. ' +
    'After challenge 8 you can choose a circuit and move the ground marker to any point.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 10px');
  button.style('white-space', 'nowrap');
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
  text('Node Voltage Predictor', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished && exploring) drawExplore();
  else if (finished) drawScrollHint();
  else drawChallenge();
  drawControlLabels();
}

// ---------- circuit model ----------

function current(rs) {
  return SUPPLY / rs.reduce((a, b) => a + b, 0);   // amperes, same in every series resistor
}

// Voltage of node k (0 = top) above the bottom node
function nodeAboveBottom(rs, k) {
  const i = current(rs);
  let v = 0;
  for (let j = k; j < rs.length; j++) v += i * rs[j];
  return v;
}

// Voltage of node k measured from the grounded node g
function nodeVoltage(rs, k, g) {
  return nodeAboveBottom(rs, k) - nodeAboveBottom(rs, g);
}

function modelValue(ch) {
  const rs = CIRCUITS[ch.circuit].rs;
  if (ch.kind === 'current') return current(rs) * 1000;
  if (ch.kind === 'across') return current(rs) * rs[ch.part];
  return nodeVoltage(rs, ch.node, ch.ground);
}

function modelText(ch) {
  const v = modelValue(ch);
  return ch.unit === 'mA' ? fmt(v, 1) + ' mA' : fmt(v, 2) + ' V';
}

// ---------- layout ----------

function columns() {
  const colW = constrain(Math.round(canvasWidth * 0.42), 178, 300);
  return { cx: margin, colW: colW, tx: margin + colW + 12, tw: canvasWidth - (margin + colW + 12) - margin };
}

// ---------- the challenge ----------

function drawChallenge() {
  const ch = CHALLENGES[cIndex];
  const done = outcomes[cIndex] !== undefined;
  const tries = attempts[cIndex].length;
  const L = columns();
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Challenge ' + (cIndex + 1) + ' of ' + CHALLENGES.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + CHALLENGES.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 26;

  drawCircuit(CIRCUITS[ch.circuit].rs, ch.ground, L.cx, y, L.colW, drawHeight - y - 10, done, ch.movedGround);

  // text column
  let ty = y;
  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  fill('black');
  ty = wrapText(ch.question, L.tx, ty, L.tw, narrow ? 20 : 22) + 6;
  textStyle(NORMAL);
  textSize(small);
  // after the answer the feedback carries the calculation, so a narrow screen drops the formula box
  if (!(done && narrow)) ty = drawBox('Formulas: ' + FORMULA, L.tx, ty, L.tw, 'white', 'lightsteelblue', lead) + 8;

  if (done) {
    const right = outcomes[cIndex] === 'right';
    const msg = (right ? '✓ Correct: ' : '✗ Not quite. Model answer: ') + modelText(ch) + '. ' + ch.why +
      ' You typed ' + attempts[cIndex].map(fmtEntry).join(', then ') + '.';
    ty = drawBox(keepUnits(msg), L.tx, ty, L.tw, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 8;
    fill('black');
    noStroke();
    ty = wrapText('Orange: the current path. Point voltages are measured from the ground marker' +
      (ch.movedGround ? ', now at B.' : '.'), L.tx, ty, L.tw, lead);
  } else {
    fill('black');
    ty = wrapText('Attempt ' + (tries + 1) + ' of 2. Within ±' + ch.tol + ' ' + ch.unit + ' counts as correct.',
      L.tx, ty, L.tw, lead) + 6;
    if (tries === 1) {
      ty = drawBox('✗ ' + HINT + hintExtra(ch, attempts[cIndex][0]), L.tx, ty, L.tw, 'lightyellow', 'goldenrod', lead) + 6;
    }
    if (message) ty = drawBox(message, L.tx, ty, L.tw, 'lightyellow', 'goldenrod', lead);
  }
  contentBottom = ty;
}

// A short pointer for common slips, added after the spec's hint
function hintExtra(ch, entry) {
  const model = modelValue(ch);
  if (ch.unit === 'mA' && Math.abs(entry * 1000 - model) < 0.5) return ' The answer is in mA: 1 A = 1000 mA.';
  if (ch.unit === 'V' && Math.abs(entry - SUPPLY) < 0.01 && Math.abs(model - SUPPLY) > 0.1) {
    return ' In series the resistors share the 3.3 V, so no single resistor takes all of it here.';
  }
  if (ch.movedGround && entry < 0) return ' Point A is above point B, so its voltage is positive.';
  return '';
}

// ---------- exploration after challenge 8 ----------

function drawExplore() {
  const rs = CIRCUITS[exploreCircuit].rs;
  const L = columns();
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Explore: move the ground marker', margin, y);
  textStyle(NORMAL);
  y += 26;

  drawCircuit(rs, exploreGround, L.cx, y, L.colW, drawHeight - y - 10, true, false);

  let ty = y;
  textSize(small);
  ty = wrapText('Drag the ground marker to any point, or pick a point in the list below.', L.tx, ty, L.tw, lead) + 6;
  const i = current(rs);
  textStyle(BOLD);
  ty = wrapText('Current: ' + fmt(i * 1000, 3) + ' mA in every resistor', L.tx, ty, L.tw, lead) + 4;
  ty = wrapText('Point voltages (ground at ' + letter(exploreGround) + '):', L.tx, ty, L.tw, lead);
  textStyle(NORMAL);
  for (let k = 0; k <= rs.length; k++) {
    ty = wrapText(letter(k) + ': ' + signed(nodeVoltage(rs, k, exploreGround)) + ' V', L.tx + 12, ty, L.tw - 12, lead);
  }
  ty += 4;
  textStyle(BOLD);
  ty = wrapText('Drops across the resistors:', L.tx, ty, L.tw, lead);
  textStyle(NORMAL);
  rs.forEach((r, j) => {
    ty = wrapText(ohms(r) + ': ' + fmt(i * r, 3) + ' V', L.tx + 12, ty, L.tw - 12, lead);
  });
  ty += 6;
  ty = drawBox('Moving ground changes every point voltage, but the current and the drops never change.',
    L.tx, ty, L.tw, 'white', 'lightsteelblue', lead);
  contentBottom = ty;
}

// ---------- the circuit drawing ----------

// Draw the supply on the left rail and the resistors on the right rail, top to bottom.
// Node k sits above resistor k; node n is the bottom node, wired to the supply's negative end.
function drawCircuit(rs, ground, x, y, w, h, solved, movedGround) {
  const n = rs.length;
  const railL = x + 40;                       // supply rail
  const railR = x + Math.round(w * 0.46);     // resistor rail
  const top = y + 14;
  const bottom = y + h - 34;
  const pitch = (bottom - top) / n;
  const bodyH = Math.min(56, pitch * 0.55);
  const i = current(rs);
  nodePos = [];
  for (let k = 0; k <= n; k++) nodePos.push({ x: railR, y: top + k * pitch });

  // wires
  const wireCol = solved ? 'darkorange' : 'dimgray';
  stroke(wireCol);
  strokeWeight(solved ? 3 : 2);
  noFill();
  const midY = top + pitch * 0.5;   // the supply sits level with the first resistor, away from any node
  const battH = 26;
  line(railL, top, railR, top);
  line(railL, bottom, railR, bottom);
  line(railL, top, railL, midY - battH / 2);
  line(railL, midY + battH / 2, railL, bottom);
  for (let k = 0; k < n; k++) {
    const cy = top + (k + 0.5) * pitch;
    line(railR, top + k * pitch, railR, cy - bodyH / 2);
    line(railR, cy + bodyH / 2, railR, top + (k + 1) * pitch);
  }

  // supply symbol: long plate is +, short plate is −
  stroke('black');
  strokeWeight(3);
  line(railL - 16, midY - battH / 2, railL + 16, midY - battH / 2);
  strokeWeight(5);
  line(railL - 8, midY + battH / 2, railL + 8, midY + battH / 2);
  strokeWeight(1);
  noStroke();
  fill('black');
  textSize(14);
  textAlign(LEFT, CENTER);
  text('+', railL + 19, midY - battH / 2 - 6);
  text('−', railL + 12, midY + battH / 2 + 6);
  textAlign(RIGHT, CENTER);
  text('3.3 V', railL - 6, midY);

  // resistors (zigzag) with value and, once solved, the drop
  for (let k = 0; k < n; k++) {
    const cy = top + (k + 0.5) * pitch;
    stroke('black');
    strokeWeight(2);
    noFill();
    beginShape();
    vertex(railR, cy - bodyH / 2);
    const zig = 6;
    for (let s = 1; s < zig; s++) {
      vertex(railR + (s % 2 ? 9 : -9), cy - bodyH / 2 + s * bodyH / zig);
    }
    vertex(railR, cy + bodyH / 2);
    endShape();
    strokeWeight(1);
    noStroke();
    fill('black');
    textSize(14);
    textAlign(LEFT, CENTER);
    const lx = railR + 16;
    if (solved) {
      textStyle(BOLD);
      text(ohms(rs[k]), lx, cy - 9);
      textStyle(NORMAL);
      fill('saddlebrown');
      text('drop ' + fmt(i * rs[k], 2) + ' V', lx, cy + 9);
    } else {
      textStyle(BOLD);
      text(ohms(rs[k]), lx, cy);
      textStyle(NORMAL);
    }
  }

  // current arrow on the top wire (conventional current leaves the + end)
  if (solved) {
    const ax = (railL + railR) / 2;
    fill('darkorange');
    noStroke();
    triangle(ax + 7, top, ax - 5, top - 6, ax - 5, top + 6);
    textSize(13);
    textAlign(CENTER, BOTTOM);
    fill('black');
    text('I = ' + fmt(i * 1000, 3) + ' mA', (railL + railR) / 2 + 4, top - 8);
  }

  // ghost of the old ground in challenge 8
  if (movedGround) drawGround(nodePos[n].x - 30, nodePos[n].y, nodePos[n].x, true);

  // nodes with letters and, once solved, their voltages from ground
  for (let k = 0; k <= n; k++) {
    const p = nodePos[k];
    fill('black');
    noStroke();
    circle(p.x, p.y, 8);
    textSize(14);
    textStyle(BOLD);
    textAlign(LEFT, CENTER);
    const label = letter(k) + (solved ? ': ' + signed(nodeVoltage(rs, k, ground)) + ' V' : '');
    const ly = k === 0 ? p.y + 12 : (k === n ? p.y - 12 : p.y);
    const lx = p.x + 16;
    const tw = textWidth(label);
    fill(solved ? 'white' : 'aliceblue');
    if (solved) {
      stroke('steelblue');
      rect(lx - 4, ly - 10, tw + 8, 20, 4);
      noStroke();
    }
    fill(solved ? 'navy' : 'black');
    text(label, lx, ly);
    textStyle(NORMAL);
  }

  // ground marker
  if (dragPoint) drawGround(dragPoint.x, dragPoint.y, dragPoint.x, false);
  else drawGround(nodePos[ground].x - 30, nodePos[ground].y, nodePos[ground].x, false);

  textAlign(LEFT, TOP);
}

// Ground symbol hanging from a short stub that runs left from the node at (nodeX, y)
function drawGround(gx, y, nodeX, ghost) {
  stroke(ghost ? 'silver' : 'darkgreen');
  strokeWeight(2);
  if (ghost) drawingContext.setLineDash([4, 3]);
  line(nodeX, y, gx, y);
  line(gx, y, gx, y + 10);
  line(gx - 11, y + 10, gx + 11, y + 10);
  line(gx - 7, y + 15, gx + 7, y + 15);
  line(gx - 3, y + 20, gx + 3, y + 20);
  drawingContext.setLineDash([]);
  strokeWeight(1);
  noStroke();
  fill(ghost ? 'gray' : 'darkgreen');
  textSize(13);
  textAlign(CENTER, TOP);
  text(ghost ? 'old' : '0 V', gx, y + 23);
  fill('black');
  textAlign(LEFT, TOP);
}

function drawControlLabels() {
  noStroke();
  textSize(15);
  textAlign(LEFT, CENTER);
  if (!finished) {
    fill('black');
    text('Your answer:', 10, drawHeight + 23);
    const ch = CHALLENGES[cIndex];
    const ix = 10 + textWidth('Your answer:') + 8 + answerInput.elt.offsetWidth + 6;
    text(ch.unit, ix, drawHeight + 23);
  }
  const locked = !finished;
  fill(locked ? 'gray' : 'black');
  text('Circuit:', 10, drawHeight + 62);
  text('Ground:', groundLabelX(), drawHeight + 62);
  textAlign(LEFT, TOP);
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- dragging the ground marker (exploration only) ----------

function mousePressed() {
  if (!(finished && exploring) || nodePos.length === 0) return;
  if (mouseY < 0 || mouseY > drawHeight) return;
  const near = nearestNode(mouseX, mouseY, 45);
  if (near >= 0) {
    draggingGround = true;
    exploreGround = near;
    groundSelect.value(String(near));
    redraw();
  }
}

function mouseDragged() {
  if (!draggingGround) return;
  dragPoint = { x: constrain(mouseX, 40, canvasWidth - 10), y: constrain(mouseY, 70, drawHeight - 30) };
  const near = nearestNode(mouseX, mouseY, 1e9);
  if (near >= 0 && near !== exploreGround) {
    exploreGround = near;
    groundSelect.value(String(near));
  }
  redraw();
}

function mouseReleased() {
  if (!draggingGround) return;
  draggingGround = false;
  dragPoint = null;
  redraw();
}

function nearestNode(mx, my, maxDist) {
  let best = -1;
  let bestD = maxDist;
  nodePos.forEach((p, k) => {
    const d = dist(mx, my, p.x - 15, p.y);
    if (d < bestD) { bestD = d; best = k; }
  });
  return best;
}

// ---------- checking ----------

function readNumber() {
  let raw = String(answerInput.value()).trim().replace(/\s*(m?a|v|volts?|milliamps?)$/i, '');
  raw = raw.replace(',', '.').replace('−', '-');
  if (raw === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(raw)) return null;
  return Number(raw);
}

function check() {
  if (finished || outcomes[cIndex] !== undefined) return;
  const ch = CHALLENGES[cIndex];
  const entry = readNumber();
  if (entry === null) {
    message = ch.unit === 'mA' ? 'Type a number of milliamps, such as 4.5, then press Check.'
      : 'Type a number of volts, such as 1.25, then press Check.';
    redraw();
    return;
  }
  message = '';
  attempts[cIndex].push(entry);
  if (Math.abs(entry - modelValue(ch)) <= ch.tol + 1e-9) outcomes[cIndex] = 'right';
  else if (attempts[cIndex].length >= 2) outcomes[cIndex] = 'missed';
  else answerInput.value('');
  refresh();
  if (outcomes[cIndex] === undefined) answerInput.elt.focus({ preventScroll: true });
}

function nextChallenge() {
  if (cIndex < CHALLENGES.length - 1) {
    cIndex++;
    answerInput.value('');
  } else {
    finished = true;
    exploring = false;
    showSummary();
  }
  message = '';
  refresh();
  if (!finished) answerInput.elt.focus({ preventScroll: true });
}

function toggleExplore() {
  exploring = !exploring;
  if (!exploring) resetScroll = true;
  refresh();
}

function startExploring() {
  if (!finished) return;
  exploring = true;
  refresh();
}

function restart() {
  cIndex = 0;
  attempts = CHALLENGES.map(() => []);
  outcomes = [];
  message = '';
  finished = false;
  exploring = false;
  exploreCircuit = 1;
  exploreGround = 2;
  circuitSelect.value('1');
  fillGroundSelect();
  answerInput.value('');
  refresh();
}

function fillGroundSelect() {
  const n = CIRCUITS[exploreCircuit].rs.length;
  groundSelect.elt.innerHTML = '';
  for (let k = 0; k <= n; k++) {
    groundSelect.option(letter(k) + (k === n ? ' (bottom)' : (k === 0 ? ' (top)' : '')), String(k));
  }
  groundSelect.value(String(exploreGround));
}

function countCorrect() {
  return outcomes.filter(s => s === 'right').length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + CHALLENGES.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> Find the current from the total resistance, multiply by a ' +
      'resistance to get its drop, and add drops from ground to reach any point.</p>';
  } else {
    content += '<p><b>Re-read the Voltage and Ohm\'s Law sections and try again.</b> Mastery is ' + MASTERY +
      ' of ' + CHALLENGES.length + '.</p><p>' + FORMULA + '</p>';
  }
  const missed = CHALLENGES.map((ch, i) => [ch, i]).filter(([ch, i]) => outcomes[i] !== 'right')
    .map(([ch, i]) => '<li><b>Challenge ' + (i + 1) + ' (' + CIRCUITS[ch.circuit].name + '):</b> ' + ch.question +
      '<br>You typed ' + attempts[i].map(fmtEntry).join(', then ') + '. <b>Model answer: ' + modelText(ch) +
      '.</b> ' + ch.why + '</li>').join('');
  if (missed) content += '<p><b>Challenges you missed</b></p><ul>' + missed + '</ul>';
  content += '<p><b>The Circuit and Ground lists below are now unlocked.</b> Pick one, or press Explore, ' +
    'then drag the ground marker to any point. Watch which numbers change and which never do.</p>';
  content += '<p style="color:dimgray">The supply and resistors are ideal. A real 3.3 V pin and 5% resistors ' +
    'give readings a little different from these, which is why you measure with a multimeter.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const done = !finished && outcomes[cIndex] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(answerInput, !finished);
  if (done) answerInput.attribute('disabled', ''); else answerInput.removeAttribute('disabled');
  show(checkButton, !finished && !done);
  show(nextButton, done);
  nextButton.html(cIndex === CHALLENGES.length - 1 ? 'Show summary' : 'Next challenge');
  show(exploreButton, finished);
  exploreButton.html(exploring ? 'Show summary' : 'Explore');
  show(retryButton, finished);
  for (const s of [circuitSelect, groundSelect]) {
    if (finished) s.removeAttribute('disabled'); else s.attribute('disabled', '');
  }
  show(summaryPanel, finished && !exploring);
  if (resetScroll && finished && !exploring) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function groundLabelX() {
  textSize(15);
  const sx = 10 + textWidth('Circuit:') + 6;
  return sx + circuitSelect.elt.offsetWidth + 12;
}

function layoutControls() {
  const y = drawHeight + 8;
  textSize(15);
  const ix = 10 + textWidth('Your answer:') + 8;
  answerInput.position(ix, y + 2);
  const bx = ix + answerInput.elt.offsetWidth + 10 + textWidth('mA') + 4;
  checkButton.position(bx, y);
  nextButton.position(bx, y);
  exploreButton.position(10, y);
  retryButton.position(10 + exploreButton.elt.offsetWidth + 12, y);
  const sy = drawHeight + 50;
  circuitSelect.position(10 + textWidth('Circuit:') + 6, sy);
  groundSelect.position(groundLabelX() + textWidth('Ground:') + 6, sy);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- formatting ----------

function letter(k) {
  return 'ABCD'[k];
}

function ohms(r) {
  return r >= 1000 ? String(Number((r / 1000).toFixed(2))) + ' kΩ' : r + ' Ω';
}

// Round half away from zero, guarding against binary error (2.475 shows as 2.48, not 2.47)
function fmt(x, digits) {
  const f = Math.pow(10, digits);
  return (Math.sign(x) * Math.round(Math.abs(x) * f + 1e-7) / f).toFixed(digits);
}

function signed(v) {
  const s = fmt(Math.abs(v), 2);
  if (s === '0.00') return '0.00';
  return (v > 0 ? '+' : '−') + s;
}

// Keep a number and its unit on one line when text wraps
function keepUnits(str) {
  return str.replace(/(\d) (V|mA|A|kΩ|Ω)(?=[\s.,)]|$)/g, '$1\u00a0$2');
}

function fmtEntry(x) {
  return String(Number(x.toPrecision(8)));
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
  const h = splitLines(str, w - 20).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  wrapText(str, x + 10, y + 8, w - 20, lineHeight);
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
