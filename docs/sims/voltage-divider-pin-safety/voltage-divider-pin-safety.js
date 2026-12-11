// Voltage Divider Pin Safety - p5.js MicroSim
// CANVAS_HEIGHT: 610
// Learning objective: calculate the output of a loaded or unloaded voltage divider and choose
// a resistor pair whose worst-case output stays inside the 2.5 V to 3.3 V window for a Pico pin.

let canvasWidth = 400;
let drawHeight = 490;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let sliderLeftMargin = 165;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 6;
const TOL = 0.05;        // resistor tolerance, 5%
const WIN_LO = 2.5;      // the chapter's conservative floor for a reliable HIGH
const WIN_HI = 3.3;      // never above 3.3 V on a Pico pin
const FORMULA = 'Vout = Vin × R2 / (R1 + R2). With a load RL across R2, use R2 and RL in parallel, R2 × RL / (R2 + RL), in place of R2.';
const RULE = 'Window rule: with each resistor 5% off, the lowest output (R1 high, R2 low) must be at least 2.5 V and ' +
  'the highest (R1 low, R2 high) at most 3.3 V.';
const HINT = 'Not quite. Try again. Hint: current first, then multiply by the lower resistor, or use the divider formula.';
const PICK_HINT = 'Not quite. Try again. Hint: work out each pair\'s worst-case low and high output; both must sit inside 2.5 V to 3.3 V.';

// The seven challenges in fixed order
const CHALLENGES = [
  { kind: 'calc', vin: 5, r1: 1000, r2: 2000, load: 0, digits: 2,
    question: 'Input 5 V, R1 = 1 kΩ, R2 = 2 kΩ. What voltage appears at the midpoint?',
    why: '5 V × 2000/3000 = 3.33 V.' },
  { kind: 'calc', vin: 5, r1: 2200, r2: 3300, load: 0, digits: 2,
    question: 'Input 5 V, R1 = 2.2 kΩ, R2 = 3.3 kΩ. What is the output voltage?',
    why: '5 V × 3300/5500 = 3.00 V.' },
  { kind: 'calc', vin: 5, r1: 10000, r2: 10000, load: 0, digits: 2,
    question: 'Input 5 V, R1 = 10 kΩ, R2 = 10 kΩ. What is the output voltage?',
    why: 'Equal resistors split the input in half.' },
  { kind: 'calc', vin: 12, r1: 10000, r2: 3300, load: 0, digits: 2,
    question: 'Input 12 V, R1 = 10 kΩ, R2 = 3.3 kΩ. What is the output voltage?',
    why: '12 V × 3300/13300 = 2.977 V.' },
  { kind: 'calc', vin: 5, r1: 1000, r2: 2000, load: 10000, digits: 3,
    question: 'Input 5 V, R1 = 1 kΩ, R2 = 2 kΩ, with a 10 kΩ load in parallel with R2. What is the output voltage?',
    why: 'R2 in parallel with 10 kΩ is 1667 Ω, so 5 V × 1667/2667 = 3.125 V.' },
  { kind: 'pick', vin: 5, answer: 1,
    pairs: [[1000, 2000], [2200, 3300], [10000, 10000], [1000, 3300]],
    question: 'An HC-SR04 echo line at 5 V must go to a Pico pin. Which pair (R1 over R2) is safe by the window rule?',
    why: 'Its worst-case range is 2.88 V to 3.12 V, inside the 2.5 V to 3.3 V window.' },
  { kind: 'pick', vin: 12, answer: 0,
    pairs: [[10000, 3300], [10000, 10000], [2200, 3300], [3300, 10000]],
    question: 'A 12 V supply must be read by an ADC pin. Which pair (R1 over R2) is safe by the window rule?',
    why: 'Its worst-case range is 2.76 V to 3.21 V, inside the 2.5 V to 3.3 V window.' }
];

const R1_VALUES = [1000, 2200, 3300, 4700, 10000];
const R2_VALUES = [1000, 2000, 2200, 3300, 4700, 10000];
const LOAD_VALUES = [0, 10000, 100000];   // 0 means no load

let cIndex = 0;
let attempts = [];   // numbers typed, or pair indices picked, for each challenge (at most two)
let outcomes = [];   // 'right' or 'missed' once a challenge is resolved
let pick = null;     // pair selected in a pick challenge, not yet checked
let message = '';
let finished = false;
let exploring = false;
let resetScroll = false;

let answerInput, checkButton, nextButton, exploreButton, retryButton;
let pairButtons = [];
let vinSlider, r1Select, r2Select, loadSelect, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  answerInput = createInput('');
  answerInput.parent(document.querySelector('main'));
  answerInput.attribute('aria-label', 'Your answer');
  answerInput.attribute('inputmode', 'decimal');
  answerInput.attribute('autocomplete', 'off');
  answerInput.size(80);
  answerInput.style('font-size', '15px');
  answerInput.style('height', '24px');
  answerInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next challenge', nextChallenge);
  exploreButton = makeButton('Explore', toggleExplore);
  retryButton = makeButton('Try again', restart);
  for (let i = 0; i < 4; i++) {
    pairButtons.push(makeButton('pair', () => { pick = i; message = ''; refresh(); }));
  }

  vinSlider = createSlider(0, 12, 5, 1);
  vinSlider.parent(document.querySelector('main'));
  vinSlider.attribute('aria-label', 'Input voltage in volts');
  vinSlider.input(startExploring);
  r1Select = makeSelect('R1 in ohms', R1_VALUES.map(r => [ohms(r), String(r)]));
  r2Select = makeSelect('R2 in ohms', R2_VALUES.map(r => [ohms(r), String(r)]));
  loadSelect = makeSelect('Load across R2 in ohms', LOAD_VALUES.map(r => [r ? ohms(r) : 'none', String(r)]));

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
  describe('Seven voltage divider challenges. A schematic shows the input voltage, R1 on top, the ' +
    'midpoint wire to a Pico pin, R2 to ground, and sometimes a load across R2. In challenges 1 to 5 ' +
    'you type the output voltage; in challenges 6 and 7 you pick the resistor pair whose worst-case ' +
    'output, with 5% resistors, stays between 2.5 V and 3.3 V, and a chart then shows every pair\'s ' +
    'range against that window. After challenge 7 you can set the input, both resistors, and the load.', LABEL);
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

function makeSelect(aria, options) {
  const sel = createSelect();
  sel.parent(document.querySelector('main'));
  sel.attribute('aria-label', aria);
  sel.style('font-size', '15px');
  options.forEach(([label, value]) => sel.option(label, value));
  sel.changed(startExploring);
  return sel;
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
  text('Voltage Divider Pin Safety', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished && exploring) drawExplore();
  else if (finished) drawScrollHint();
  else if (CHALLENGES[cIndex].kind === 'pick') drawPick();
  else drawCalc();
  drawControlLabels();
}

// ---------- divider model ----------

function parallel(a, b) {
  return a * b / (a + b);
}

function vout(vin, r1, r2, load) {
  const lower = load ? parallel(r2, load) : r2;
  return vin * lower / (r1 + lower);
}

// Worst cases with each resistor 5% off; the load is taken as exact
function worstCase(vin, r1, r2, load) {
  return {
    lo: vout(vin, r1 * (1 + TOL), r2 * (1 - TOL), load),
    hi: vout(vin, r1 * (1 - TOL), r2 * (1 + TOL), load)
  };
}

function verdict(vin, r1, r2, load) {
  const w = worstCase(vin, r1, r2, load);
  if (w.lo >= WIN_LO - 1e-9 && w.hi <= WIN_HI + 1e-9) return { safe: true, why: 'The whole range is inside the window.' };
  if (w.lo > WIN_HI) return { safe: false, why: 'The whole range is above 3.3 V.' };
  if (w.hi > WIN_HI) return { safe: false, why: 'The high end is above 3.3 V.' };
  return { safe: false, why: 'The low end is below 2.5 V.' };
}

function modelValue(ch) {
  return vout(ch.vin, ch.r1, ch.r2, ch.load);
}

function modelText(ch) {
  if (ch.kind === 'pick') return pairName(ch.pairs[ch.answer]);
  return fmt(modelValue(ch), ch.digits) + ' V';
}

// ---------- layout ----------

function columns() {
  const colW = constrain(Math.round(canvasWidth * 0.42), 178, 300);
  return { cx: margin, colW: colW, tx: margin + colW + 12, tw: canvasWidth - (margin + colW + 12) - margin };
}

function header(title) {
  textSize(16);
  textStyle(BOLD);
  fill('black');
  noStroke();
  text(title, margin, 42);
  if (!finished) {
    textAlign(RIGHT, TOP);
    text('Correct: ' + countCorrect() + ' of ' + CHALLENGES.length, canvasWidth - margin, 42);
    textAlign(LEFT, TOP);
  }
  textStyle(NORMAL);
  return 68;
}

// ---------- typed challenges 1 to 5 ----------

function drawCalc() {
  const ch = CHALLENGES[cIndex];
  const done = outcomes[cIndex] !== undefined;
  const tries = attempts[cIndex].length;
  const L = columns();
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;

  const y = header('Challenge ' + (cIndex + 1) + ' of ' + CHALLENGES.length);
  drawDivider(ch.vin, ch.r1, ch.r2, ch.load, L.cx, y, L.colW, drawHeight - y - 12, done);

  let ty = y;
  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  fill('black');
  ty = wrapText(ch.question, L.tx, ty, L.tw, narrow ? 20 : 22) + 6;
  textStyle(NORMAL);
  textSize(small);
  if (!(done && narrow)) ty = drawBox(FORMULA, L.tx, ty, L.tw, 'white', 'lightsteelblue', lead) + 8;

  if (done) {
    const right = outcomes[cIndex] === 'right';
    const msg = (right ? '✓ Correct: ' : '✗ Not quite. Model answer: ') + modelText(ch) + '. ' + ch.why +
      ' You typed ' + attempts[cIndex].map(fmtEntry).join(', then ') + '.';
    ty = drawBox(keepUnits(msg), L.tx, ty, L.tw, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 8;
    fill('black');
    ty = wrapText(keepUnits(currentSentence(ch.vin, ch.r1, ch.r2, ch.load)), L.tx, ty, L.tw, lead);
  } else {
    fill('black');
    ty = wrapText('Attempt ' + (tries + 1) + ' of 2. Within ±0.05 V counts as correct.', L.tx, ty, L.tw, lead) + 6;
    if (tries === 1) {
      ty = drawBox('✗ ' + HINT + hintExtra(ch, attempts[cIndex][0]), L.tx, ty, L.tw, 'lightyellow', 'goldenrod', lead) + 6;
    }
    if (message) ty = drawBox(message, L.tx, ty, L.tw, 'lightyellow', 'goldenrod', lead);
  }
  contentBottom = ty;
}

function currentSentence(vin, r1, r2, load) {
  const lower = load ? parallel(r2, load) : r2;
  const i = vin / (r1 + lower) * 1000;
  return (load ? 'The current through R1 is ' : 'The divider current is ') + fmt(vin, 0) + ' V / ' +
    fmt((r1 + lower) / 1000, 3).replace(/\.?0+$/, '') + ' kΩ = ' + fmt(i, 2) + ' mA.';
}

// Pointers for two common slips, added after the spec's hint
function hintExtra(ch, entry) {
  const swapped = ch.vin * ch.r1 / (ch.r1 + ch.r2);
  if (Math.abs(entry - swapped) < 0.03 && Math.abs(swapped - modelValue(ch)) > 0.1) {
    return ' The output is taken across R2, the lower resistor, so R2 goes on top of the fraction.';
  }
  if (ch.load && Math.abs(entry - vout(ch.vin, ch.r1, ch.r2, 0)) < 0.03) {
    return ' The load sits in parallel with R2, so combine them first.';
  }
  return '';
}

// ---------- pick challenges 6 and 7 ----------

function drawPick() {
  const ch = CHALLENGES[cIndex];
  const done = outcomes[cIndex] !== undefined;
  const tries = attempts[cIndex].length;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;
  const w = canvasWidth - 2 * margin;

  let y = header('Challenge ' + (cIndex + 1) + ' of ' + CHALLENGES.length);
  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  fill('black');
  y = wrapText(ch.question, margin, y, w, narrow ? 20 : 22) + 6;
  textStyle(NORMAL);
  textSize(small);
  y = drawBox(RULE, margin, y, w, 'white', 'lightsteelblue', lead) + 8;

  if (done) {
    const right = outcomes[cIndex] === 'right';
    let msg = (right ? '✓ Correct: ' : '✗ Not quite. Model pair: ') + modelText(ch) + '. ' + ch.why;
    if (!right) {
      msg += ' You picked ' + attempts[cIndex].map(k => pairName(ch.pairs[k])).join(', then ') + '.';
    }
    y = drawBox(keepUnits(msg), margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 8;
    y = drawRangeChart(ch.pairs.map(p => rangeRow(ch.vin, p[0], p[1], 0, pairName(p))), margin, y, w, 2, 4, small);
  } else {
    fill('black');
    y = wrapText('Pick one pair with the buttons below, then press Check. Attempt ' + (tries + 1) + ' of 2.',
      margin, y, w, lead) + 6;
    if (tries === 1) {
      const k = attempts[cIndex][0];
      const p = ch.pairs[k];
      const v = verdict(ch.vin, p[0], p[1], 0);
      y = drawBox(keepUnits('✗ ' + PICK_HINT + ' (Your pick, ' + pairName(p) + ', fails: ' + v.why.toLowerCase().replace(/\.$/, '') + '.)'),
        margin, y, w, 'lightyellow', 'goldenrod', lead) + 6;
    }
    if (message) y = drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  }
  contentBottom = y;
}

function rangeRow(vin, r1, r2, load, label) {
  const wc = worstCase(vin, r1, r2, load);
  return { label: label, lo: wc.lo, hi: wc.hi, nom: vout(vin, r1, r2, load), safe: verdict(vin, r1, r2, load).safe };
}

// Horizontal bars of each pair's worst-case range against the shaded 2.5 V to 3.3 V window.
// Bars beyond the axis are clipped with an arrow and their numbers written out.
function drawRangeChart(rows, x, y, w, vmin, vmax, small) {
  const narrow = canvasWidth < 560;
  textSize(13);
  const labelW = Math.max(...rows.map(r => textWidth(r.label))) + 10;
  const left = x + labelW;
  const right = x + w - 6;
  const px = v => left + (right - left) * (v - vmin) / (vmax - vmin);
  const rowH = narrow ? 34 : 30;
  const top = y + 20;
  const bottom = top + rows.length * rowH;

  // safe window
  noStroke();
  fill('honeydew');
  rect(px(WIN_LO), top - 2, px(WIN_HI) - px(WIN_LO), bottom - top + 4);
  stroke('seagreen');
  strokeWeight(1);
  drawingContext.setLineDash([4, 3]);
  line(px(WIN_LO), top - 2, px(WIN_LO), bottom + 2);
  line(px(WIN_HI), top - 2, px(WIN_HI), bottom + 2);
  drawingContext.setLineDash([]);
  noStroke();
  fill('seagreen');
  textSize(12);
  textAlign(CENTER, BOTTOM);
  text('2.5', px(WIN_LO), top - 3);
  text('3.3', px(WIN_HI), top - 3);

  rows.forEach((r, i) => {
    const cy = top + i * rowH + 10;
    noStroke();
    fill('black');
    textSize(13);
    textAlign(LEFT, CENTER);
    text(r.label, x, cy);
    const col = r.safe ? 'seagreen' : 'firebrick';
    const a = constrain(r.lo, vmin, vmax);
    const b = constrain(r.hi, vmin, vmax);
    if (r.hi < vmin || r.lo > vmax) {
      // entirely off the axis: an arrow at the edge
      const ex = r.lo > vmax ? right : left;
      const dir = r.lo > vmax ? 1 : -1;
      fill(col);
      triangle(ex + dir * 2, cy, ex - dir * 10, cy - 6, ex - dir * 10, cy + 6);
    } else {
      fill(col);
      rect(px(a), cy - 5, Math.max(px(b) - px(a), 2), 10, 3);
      if (r.nom >= vmin && r.nom <= vmax) {
        stroke('black');
        strokeWeight(2);
        line(px(r.nom), cy - 8, px(r.nom), cy + 8);
        strokeWeight(1);
        noStroke();
      }
      if (r.hi > vmax) { fill(col); triangle(right + 2, cy, right - 8, cy - 6, right - 8, cy + 6); }
    }
    // numbers under the bar
    fill(col);
    textSize(12);
    textAlign(r.lo > vmax ? RIGHT : LEFT, TOP);
    let nums = fmt(r.lo, 2) + ' to ' + fmt(r.hi, 2) + ' V (nominal ' + fmt(r.nom, 2) + ' V)' +
      (r.safe ? ', safe' : ', not safe');
    if (textWidth(nums) > w - 4) nums = fmt(r.lo, 2) + ' to ' + fmt(r.hi, 2) + ' V' + (r.safe ? ', safe' : ', not safe');
    const nx = r.lo > vmax ? right : constrain(px(a), left, right - textWidth(nums));
    const bx = r.lo > vmax ? nx - textWidth(nums) : nx;
    fill(255, 255, 255, 210);
    rect(bx - 2, cy + 7, textWidth(nums) + 4, 15, 3);
    fill(col);
    text(nums, nx, cy + 8);
  });

  // axis
  stroke('gray');
  strokeWeight(1);
  line(left, bottom + 6, right, bottom + 6);
  noStroke();
  fill('black');
  textSize(12);
  textAlign(CENTER, TOP);
  const step = vmax - vmin > 3 ? 1 : 0.5;
  for (let v = vmin; v <= vmax + 1e-9; v += step) {
    stroke('gray');
    line(px(v), bottom + 3, px(v), bottom + 9);
    noStroke();
    if (!narrow || Math.abs(v - Math.round(v)) < 1e-9) text(fmt(v, step < 1 ? 1 : 0) + ' V', px(v), bottom + 11);
  }
  fill('seagreen');
  textAlign(CENTER, TOP);
  text('window', (px(WIN_LO) + px(WIN_HI)) / 2, bottom + 25);
  textAlign(LEFT, TOP);
  fill('black');
  return bottom + 42;
}

// ---------- exploration after challenge 7 ----------

function drawExplore() {
  const vin = vinSlider.value();
  const r1 = Number(r1Select.value());
  const r2 = Number(r2Select.value());
  const load = Number(loadSelect.value());
  const L = columns();
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;

  const y = header('Explore: set the input, resistors, and load');
  drawDivider(vin, r1, r2, load, L.cx, y, L.colW, drawHeight - y - 12, true);

  const v = verdict(vin, r1, r2, load);
  const wc = worstCase(vin, r1, r2, load);
  let ty = y;
  textSize(small);
  fill('black');
  textStyle(BOLD);
  ty = wrapText(keepUnits('Output: ' + fmtV(vout(vin, r1, r2, load)) + ' V nominal'), L.tx, ty, L.tw, lead);
  textStyle(NORMAL);
  ty = wrapText(keepUnits('Worst case with 5% resistors: ' + fmt(wc.lo, 2) + ' V to ' + fmt(wc.hi, 2) + ' V'),
    L.tx, ty, L.tw, lead) + 4;
  ty = wrapText(keepUnits(currentSentence(vin, r1, r2, load)), L.tx, ty, L.tw, lead) + 6;
  ty = drawBox(v.safe ? '✓ Inside the 2.5 V to 3.3 V window: safe by the rule.' :
    '✗ Outside the window. ' + v.why, L.tx, ty, L.tw, v.safe ? 'honeydew' : 'seashell',
    v.safe ? 'seagreen' : 'firebrick', lead) + 8;
  ty = drawRangeChart([rangeRow(vin, r1, r2, load, '')], L.tx, ty, L.tw, 0, 5, small);
  contentBottom = ty;
}

// ---------- the divider schematic ----------

// Input at the top, R1, the midpoint wire to the pin, R2, and ground. A load hangs from the pin wire.
function drawDivider(vin, r1, r2, load, x, y, w, h, solved) {
  const mainX = x + Math.round(w * 0.48);
  const top = y + 26;
  const bot = y + h - 34;
  const mid = (top + bot) / 2;
  const bodyH = Math.min(70, (bot - top) * 0.3);
  const c1 = (top + mid) / 2;
  const c2 = (mid + bot) / 2;
  const loadX = x + w - 22;
  const wireCol = solved ? 'darkorange' : 'dimgray';

  // wires
  stroke(wireCol);
  strokeWeight(solved ? 3 : 2);
  line(mainX, top, mainX, c1 - bodyH / 2);
  line(mainX, c1 + bodyH / 2, mainX, c2 - bodyH / 2);
  line(mainX, c2 + bodyH / 2, mainX, bot);
  stroke('dimgray');
  strokeWeight(2);
  line(mainX, mid, x + w - 4, mid);           // to the pin
  if (load) {
    line(loadX, mid, loadX, c2 - bodyH / 2);
    line(loadX, c2 + bodyH / 2, loadX, bot);
    line(mainX, bot, loadX, bot);
  }
  zigzag(mainX, c1, bodyH);
  zigzag(mainX, c2, bodyH);
  if (load) zigzag(loadX, c2, bodyH);

  // input terminal
  stroke('black');
  strokeWeight(2);
  fill('white');
  circle(mainX, top, 10);
  // midpoint node and pin arrow
  noStroke();
  fill('black');
  circle(mainX, mid, 8);
  if (load) circle(loadX, mid, 7);
  triangle(x + w - 2, mid, x + w - 10, mid - 5, x + w - 10, mid + 5);
  drawGround(mainX, bot);

  // labels
  noStroke();
  fill('black');
  textSize(14);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text('Vin = ' + vin + ' V', mainX + 10, top - 4);
  textAlign(RIGHT, CENTER);
  text('R1', mainX - 14, c1 - 9);
  text('R2', mainX - 14, c2 - 9);
  textStyle(NORMAL);
  text(ohms(r1), mainX - 14, c1 + 9);
  text(ohms(r2), mainX - 14, c2 + 9);
  if (load) {
    textSize(13);
    text('load', loadX - 13, c2 - 8);
    text(ohms(load), loadX - 13, c2 + 8);
  }
  textSize(13);
  textAlign(LEFT, BOTTOM);
  textStyle(BOLD);
  const pinLabel = solved ? 'Vout ' + fmtV(vout(vin, r1, r2, load)) + ' V' : 'Vout to pin';
  fill(solved ? 'navy' : 'black');
  text(pinLabel, mainX + 8, mid - 4);
  textStyle(NORMAL);
  if (solved) {
    const lower = load ? parallel(r2, load) : r2;
    fill('darkorange');
    textAlign(LEFT, CENTER);
    text('I = ' + fmt(vin / (r1 + lower) * 1000, 2) + ' mA', mainX + 14, c1);
  }
  textAlign(LEFT, TOP);
  fill('black');
}

function zigzag(cx, cy, bodyH) {
  stroke('black');
  strokeWeight(2);
  noFill();
  beginShape();
  vertex(cx, cy - bodyH / 2);
  for (let s = 1; s < 6; s++) vertex(cx + (s % 2 ? 9 : -9), cy - bodyH / 2 + s * bodyH / 6);
  vertex(cx, cy + bodyH / 2);
  endShape();
  strokeWeight(1);
}

function drawGround(gx, y) {
  stroke('darkgreen');
  strokeWeight(2);
  line(gx, y, gx, y + 8);
  line(gx - 11, y + 8, gx + 11, y + 8);
  line(gx - 7, y + 13, gx + 7, y + 13);
  line(gx - 3, y + 18, gx + 3, y + 18);
  strokeWeight(1);
  noStroke();
  fill('darkgreen');
  textSize(13);
  textAlign(LEFT, CENTER);
  text('GND 0 V', gx + 16, y + 12);
  fill('black');
  textAlign(LEFT, TOP);
}

function drawControlLabels() {
  noStroke();
  textSize(15);
  textAlign(LEFT, CENTER);
  const ch = CHALLENGES[cIndex];
  if (!finished && ch.kind === 'calc') {
    fill('black');
    text('Your answer:', 10, drawHeight + 23);
    text('V', 10 + textWidth('Your answer:') + 8 + answerInput.elt.offsetWidth + 6, drawHeight + 23);
  }
  if (finished || ch.kind === 'calc') {
    fill(finished ? 'black' : 'gray');
    text(finished ? 'Input voltage: ' + vinSlider.value() + ' V' : 'Input (locked)', 10, drawHeight + 60);
    text('R1:', 10, drawHeight + 96);
    text('R2:', r2Select.x - textWidth('R2:') - 6, drawHeight + 96);
    text('Load:', loadSelect.x - textWidth('Load:') - 6, drawHeight + 96);
  }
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

// ---------- checking ----------

function readNumber() {
  let raw = String(answerInput.value()).trim().replace(/\s*v(olts?)?$/i, '');
  raw = raw.replace(',', '.');
  if (raw === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(raw)) return null;
  return Number(raw);
}

function check() {
  if (finished || outcomes[cIndex] !== undefined) return;
  const ch = CHALLENGES[cIndex];
  let right;
  if (ch.kind === 'pick') {
    if (pick === null) {
      message = 'Pick one of the four pairs first.';
      redraw();
      return;
    }
    attempts[cIndex].push(pick);
    right = pick === ch.answer;
    pick = null;
  } else {
    const entry = readNumber();
    if (entry === null) {
      message = 'Type a number of volts, such as 1.25, then press Check.';
      redraw();
      return;
    }
    attempts[cIndex].push(entry);
    right = Math.abs(entry - modelValue(ch)) <= 0.05 + 1e-9;
  }
  message = '';
  if (right) outcomes[cIndex] = 'right';
  else if (attempts[cIndex].length >= 2) outcomes[cIndex] = 'missed';
  else answerInput.value('');
  refresh();
  if (outcomes[cIndex] === undefined && ch.kind === 'calc') answerInput.elt.focus({ preventScroll: true });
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
  pick = null;
  message = '';
  refresh();
  if (!finished && CHALLENGES[cIndex].kind === 'calc') answerInput.elt.focus({ preventScroll: true });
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
  pick = null;
  message = '';
  finished = false;
  exploring = false;
  answerInput.value('');
  vinSlider.value(5);
  r1Select.value('1000');
  r2Select.value('2000');
  loadSelect.value('0');
  refresh();
}

function countCorrect() {
  return outcomes.filter(s => s === 'right').length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + CHALLENGES.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> The output depends on both resistors, a load across R2 pulls it ' +
      'down, and a safe pair keeps its whole worst-case range inside the window, not just its nominal value.</p>';
  } else {
    content += '<p><b>Re-read the Voltage Divider section and try again.</b> Mastery is ' + MASTERY + ' of ' +
      CHALLENGES.length + '.</p><ul><li>' + FORMULA + '</li><li>' + RULE + '</li></ul>';
  }
  const missed = CHALLENGES.map((ch, i) => [ch, i]).filter(([ch, i]) => outcomes[i] !== 'right')
    .map(([ch, i]) => '<li><b>Challenge ' + (i + 1) + ':</b> ' + ch.question + '<br>Your ' +
      (ch.kind === 'pick' ? 'picks: ' + attempts[i].map(k => pairName(ch.pairs[k])).join(', then ')
        : 'answers: ' + attempts[i].map(fmtEntry).join(', then ')) +
      '. <b>Model answer: ' + modelText(ch) + '.</b> ' + ch.why + '</li>').join('');
  if (missed) content += '<p><b>Challenges you missed</b></p><ul>' + missed + '</ul>';
  content += '<p><b>The controls below are now unlocked.</b> Change the input, R1, R2, or the load, or ' +
    'press Explore, to see the output, its worst-case range, and the divider current.</p>';
  content += '<p style="color:dimgray">The 2.5 V floor is this chapter\'s conservative rule, not a data-sheet ' +
    'value. Check the data sheet for your board, and measure a real divider with a multimeter.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const ch = CHALLENGES[cIndex];
  const done = !finished && outcomes[cIndex] !== undefined;
  const picking = !finished && ch.kind === 'pick';
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(answerInput, !finished && !picking);
  if (done) answerInput.attribute('disabled', ''); else answerInput.removeAttribute('disabled');
  show(checkButton, !finished && !done);
  show(nextButton, done);
  nextButton.html(cIndex === CHALLENGES.length - 1 ? 'Show summary' : 'Next challenge');
  pairButtons.forEach((button, i) => {
    show(button, picking);
    if (picking) button.html(String.fromCharCode(65 + i) + ': ' + pairName(ch.pairs[i]));
    const chosen = pick === i || (done && attempts[cIndex].includes(i) && pick === null &&
      attempts[cIndex][attempts[cIndex].length - 1] === i);
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    if (done) button.attribute('disabled', ''); else button.removeAttribute('disabled');
  });
  show(exploreButton, finished);
  exploreButton.html(exploring ? 'Show summary' : 'Explore');
  show(retryButton, finished);
  for (const c of [vinSlider, r1Select, r2Select, loadSelect]) {
    show(c, !picking);
    if (finished) c.removeAttribute('disabled'); else c.attribute('disabled', '');
  }
  show(summaryPanel, finished && !exploring);
  if (resetScroll && finished && !exploring) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y = drawHeight + 8;
  textSize(15);
  const picking = !finished && CHALLENGES[cIndex].kind === 'pick';
  const ix = 10 + textWidth('Your answer:') + 8;
  answerInput.position(ix, y + 2);
  const bx = picking ? 10 : ix + answerInput.elt.offsetWidth + 10 + textWidth('V') + 6;
  checkButton.position(bx, y);
  nextButton.position(bx, y);
  exploreButton.position(10, y);
  retryButton.position(10 + exploreButton.elt.offsetWidth + 12, y);

  // pair buttons in a 2 by 2 grid on rows 2 and 3
  const colX = [10, 10 + Math.max(pairButtons[0].elt.offsetWidth, pairButtons[2].elt.offsetWidth) + 10];
  pairButtons.forEach((button, i) => button.position(colX[i % 2], drawHeight + 45 + Math.floor(i / 2) * 36));

  vinSlider.position(sliderLeftMargin, drawHeight + 50);
  vinSlider.size(canvasWidth - sliderLeftMargin - margin);
  const sy = drawHeight + 84;
  let sx = 10 + textWidth('R1:') + 6;
  r1Select.position(sx, sy);
  sx += r1Select.elt.offsetWidth + 12 + textWidth('R2:') + 6;
  r2Select.position(sx, sy);
  sx += r2Select.elt.offsetWidth + 12 + textWidth('Load:') + 6;
  loadSelect.position(sx, sy);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- formatting ----------

function ohms(r) {
  if (r >= 1000) return String(Number((r / 1000).toFixed(2))) + ' kΩ';
  return r + ' Ω';
}

function pairName(p) {
  return ohms(p[0]) + ' over ' + ohms(p[1]);
}

// Round half away from zero, guarding against binary error (2.375 shows as 2.38)
function fmt(x, digits) {
  const f = Math.pow(10, digits);
  return (Math.sign(x) * Math.round(Math.abs(x) * f + 1e-7) / f).toFixed(digits);
}

// Two decimals, or three when the exact value ends in a 5 in the third place (3.125 V)
function fmtV(v) {
  const t = v * 1000;
  return Math.abs(t - Math.round(t)) < 1e-6 && Math.round(t) % 10 !== 0 ? fmt(v, 3) : fmt(v, 2);
}

function fmtEntry(x) {
  return String(Number(x.toPrecision(8)));
}

// Keep a number and its unit on one line when text wraps
function keepUnits(str) {
  return str.replace(/(\d) (V|mA|A|kΩ|Ω)(?=[\s.,)]|$)/g, '$1 $2');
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
