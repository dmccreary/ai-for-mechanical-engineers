// Duty Cycle and ADC Calculator - p5.js MicroSim
// CANVAS_HEIGHT: 570
// Learning objective: calculate the duty_u16 value for a stated duty cycle and the
// voltage for a stated ADC reading, to within the stated tolerances.

let canvasWidth = 400;
let drawHeight = 455;
let controlHeight = 115;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let sliderLeftMargin = 165;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 6;
const FULL_SCALE = 65535;   // duty_u16 and read_u16 both run from 0 to 65535
const VREF = 3.3;           // nominal full-scale voltage

const DUTY_FORMULA = 'duty_u16 = round(d × 65535), where d is the duty cycle as a fraction from 0 to 1.';
const ADC_FORMULA = 'V = (raw / 65535) × 3.3 V, where raw is the number from read_u16().';

// The seven challenges in fixed order. Duty fractions are kept as num/den so the
// rounding (half up) is exact: 0.10 × 65535 = 6553.5 rounds to 6554.
const CHALLENGES = [
  { kind: 'duty', num: 25, den: 100, freq: 1000,
    question: 'What duty_u16 gives a duty cycle of 25 percent?',
    why: '0.25 × 65535 = 16383.75, which rounds to 16384.' },
  { kind: 'duty', num: 80, den: 100, freq: 1000,
    question: 'What duty_u16 gives a duty cycle of 80 percent?',
    why: '0.80 × 65535 = 52428.' },
  { kind: 'duty', num: 10, den: 100, freq: 1000,
    question: 'What duty_u16 gives a duty cycle of 10 percent?',
    why: '0.10 × 65535 = 6553.5, which rounds to 6554 (6553 is also accepted).' },
  { kind: 'adc', raw: 16384, model: 0.825, shown: '0.825 V',
    question: 'A reading of read_u16() is 16384. What is the pin voltage in volts?',
    why: '16384 / 65535 × 3.3 V = 0.825 V.' },
  { kind: 'adc', raw: 40000, model: 2.01, shown: '2.01 V',
    question: 'A reading of read_u16() is 40000. What is the pin voltage in volts?',
    why: '40000 / 65535 × 3.3 V = 2.014 V.' },
  { kind: 'adc', raw: 8000, model: 0.40, shown: '0.40 V',
    question: 'A reading of read_u16() is 8000. What is the pin voltage in volts?',
    why: '8000 / 65535 × 3.3 V = 0.403 V.' },
  { kind: 'duty', num: 15, den: 200, freq: 50,
    question: 'A servo signal at 50 Hz has a 1.5 ms pulse (typical, check the servo\'s data sheet). ' +
      'What duty_u16 should the PWM object use?',
    why: 'The period is 20 ms, so the duty fraction is 1.5 / 20 = 0.075, and 0.075 × 65535 = 4915.1.' }
];

let cIndex = 0;
let attempts = [];    // the numbers typed for each challenge (at most two)
let outcomes = [];      // 'right' or 'missed' once a challenge is resolved
let message = '';     // input problems, such as an empty box
let finished = false;
let exploring = false;
let resetScroll = false;

let answerInput, checkButton, nextButton, exploreButton, retryButton;
let dutySlider, rawSlider, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  answerInput = createInput('');
  answerInput.parent(document.querySelector('main'));
  answerInput.attribute('aria-label', 'Your answer');
  answerInput.attribute('inputmode', 'decimal');
  answerInput.attribute('autocomplete', 'off');
  answerInput.size(100);
  answerInput.style('font-size', '15px');
  answerInput.style('height', '24px');
  answerInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next challenge', nextChallenge);
  exploreButton = makeButton('Explore', toggleExplore);
  retryButton = makeButton('Try again', restart);

  dutySlider = createSlider(0, 100, 50, 5);
  dutySlider.parent(document.querySelector('main'));
  dutySlider.attribute('aria-label', 'Duty cycle in percent');
  dutySlider.input(startExploring);
  rawSlider = createSlider(0, FULL_SCALE, 32768, 1);
  rawSlider.parent(document.querySelector('main'));
  rawSlider.attribute('aria-label', 'ADC raw reading in counts');
  rawSlider.input(startExploring);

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
  describe('Seven calculation challenges about a Pico. Three ask for the duty_u16 value for a duty ' +
    'cycle, three ask for the pin voltage from an ADC reading, and one asks for the duty_u16 of a ' +
    '50 Hz servo pulse. Type a number and press Check; after a duty challenge the PWM waveform and its ' +
    'average voltage are drawn. After challenge 7 a duty cycle slider and an ADC reading slider unlock.',
    LABEL);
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
  text('Duty Cycle and ADC Calculator', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished && exploring) drawExplore();
  else if (finished) drawScrollHint();
  else drawChallenge();
  drawControlLabels();
}

// ---------- the challenge ----------

function drawChallenge() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;
  const ch = CHALLENGES[cIndex];
  const done = outcomes[cIndex] !== undefined;
  const tries = attempts[cIndex].length;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Challenge ' + (cIndex + 1) + ' of ' + CHALLENGES.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + CHALLENGES.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 24;

  textSize(narrow ? 16 : 17);
  y = wrapText(ch.question, margin, y, w, narrow ? 21 : 23) + 4;
  textStyle(NORMAL);

  textSize(small);
  y = drawBox('Formula: ' + (ch.kind === 'duty' ? DUTY_FORMULA : ADC_FORMULA), margin, y, w,
    'white', 'lightsteelblue', lead) + 8;

  if (done) {
    const right = outcomes[cIndex] === 'right';
    const msg = (right ? '✓ Correct: ' : '✗ Not quite: ') + modelText(ch) + '. ' + ch.why +
      ' You typed ' + attempts[cIndex].map(fmtEntry).join(', then ') + '.';
    y = drawBox(msg, margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 10;
    if (ch.kind === 'duty') {
      const d = ch.num / ch.den;
      y = drawWave(d, ch.freq, margin, y, w, narrow ? 110 : 120, small);
    } else {
      y = drawAdcRuler(ch.raw, margin, y, w, small);
    }
  } else {
    fill('black');
    textStyle(BOLD);
    y = wrapText(ch.kind === 'duty' ? 'What number do you give duty_u16?' : 'What is the pin voltage, in volts?',
      margin, y, w, lead);
    textStyle(NORMAL);
    y = wrapText('Type it below and press Check. Attempt ' + (tries + 1) + ' of 2. ' +
      (ch.kind === 'duty' ? 'Within ±1 counts as correct.' : 'Within ±0.01 V counts as correct.'),
      margin, y, w, lead) + 6;
    if (tries === 1) {
      y = drawBox('✗ Not quite. Try again. Hint: ' + (ch.kind === 'duty' ? DUTY_FORMULA : ADC_FORMULA) +
        hintExtra(ch, attempts[cIndex][0]), margin, y, w, 'lightyellow', 'goldenrod', lead) + 6;
    }
    if (message) y = drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  }
  contentBottom = y;
}

// A short pointer for two common slips, added after the spec's hint
function hintExtra(ch, entry) {
  if (ch.kind === 'duty' && entry > 0 && entry <= 100) {
    return ' The scale for duty_u16 runs to 65535, not to 100.';
  }
  if (ch.kind === 'adc' && entry > VREF) {
    return ' The reading is a count, not a voltage, so the answer is between 0 V and 3.3 V.';
  }
  return '';
}

// ---------- exploration after challenge 7 ----------

function drawExplore() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;
  const pct = dutySlider.value();
  const d = pct / 100;
  const duty = dutyU16(pct, 100);
  const raw = rawSlider.value();

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Explore: move the two sliders', margin, y);
  textStyle(NORMAL);
  y += 24;
  textSize(small);
  y = wrapText('d = ' + d.toFixed(2) + ', so duty_u16 = round(' + d.toFixed(2) + ' × 65535) = ' + duty +
    ', and the average voltage is ' + d.toFixed(2) + ' × 3.3 V = ' + fmtV(d * VREF) + '\u00a0V.', margin, y, w, lead) + 6;
  y = drawWave(d, 1000, margin, y, w, narrow ? 100 : 110, small) + 8;

  fill('black');
  noStroke();
  textSize(small);
  y = wrapText('raw = ' + raw + ' counts, so V = ' + raw + ' / 65535 × 3.3 V = ' +
    (raw / FULL_SCALE * VREF).toFixed(3) + '\u00a0V.', margin, y, w, lead) + 2;
  y = drawAdcRuler(raw, margin, y, w, small);
  contentBottom = y;
}

// ---------- drawings ----------

// Two or three cycles of the PWM output, the pin's only two levels, and the dashed average
function drawWave(d, freq, x, y, w, h, small) {
  const periods = freq === 50 ? 2 : 3;
  const periodMs = 1000 / freq;
  const totalMs = periods * periodMs;
  noStroke();
  fill('black');
  textSize(small);
  textStyle(BOLD);
  y = wrapText('Pin output at ' + freq + ' Hz (period ' + fmtV(periodMs) + ' ms), d = ' + fmtV(d),
    x, y, w, small + 5);
  textStyle(NORMAL);

  const left = x + 46;
  const right = x + w - 10;
  const top = y + 8;
  const bottom = top + h - 30;
  const px = t => left + (right - left) * t / totalMs;
  const vy = v => bottom - (bottom - top) * v / VREF;

  // axes
  stroke('gray');
  strokeWeight(1);
  line(left, top, left, bottom);
  line(left, bottom, right, bottom);
  noStroke();
  fill('black');
  textSize(13);
  textAlign(RIGHT, CENTER);
  text('3.3 V', left - 5, vy(VREF));
  text('0 V', left - 5, vy(0));
  textAlign(CENTER, TOP);
  for (let k = 0; k <= periods; k++) {
    const t = k * periodMs;
    stroke('gray');
    line(px(t), bottom, px(t), bottom + 4);
    noStroke();
    text(fmtV(t) + (k === periods ? ' ms' : ''), px(t), bottom + 6);
  }
  textAlign(LEFT, TOP);

  // HIGH for d of each period, starting at the start of the period
  const highMs = d * periodMs;
  noStroke();
  fill('lightsteelblue');
  for (let k = 0; k < periods; k++) {
    if (highMs > 0) rect(px(k * periodMs), vy(VREF), px(highMs) - px(0), vy(0) - vy(VREF));
  }
  stroke('navy');
  strokeWeight(2.5);
  noFill();
  beginShape();
  for (let k = 0; k < periods; k++) {
    const t0 = k * periodMs;
    vertex(px(t0), vy(highMs > 0 ? VREF : 0));
    vertex(px(t0 + highMs), vy(highMs > 0 ? VREF : 0));
    vertex(px(t0 + highMs), vy(highMs < periodMs ? 0 : VREF));
    vertex(px(t0 + periodMs), vy(highMs < periodMs ? 0 : VREF));
  }
  endShape();

  // average voltage
  stroke('crimson');
  strokeWeight(2);
  drawingContext.setLineDash([7, 5]);
  line(left, vy(d * VREF), right, vy(d * VREF));
  drawingContext.setLineDash([]);
  strokeWeight(1);

  let ly = bottom + 24;
  noStroke();
  fill('crimson');
  textSize(small);
  ly = wrapText('Dashed line: average = ' + fmtV(d) + ' × 3.3 V = ' + fmtV(d * VREF) +
    ' V. The pin itself is only ever 0 V or 3.3 V.', x, ly, w, small + 5);
  fill('black');
  return ly;
}

// A 0 to 65535 count scale with the matching 0 to 3.3 V scale under it
function drawAdcRuler(raw, x, y, w, small) {
  noStroke();
  fill('black');
  textSize(small);
  textStyle(BOLD);
  y = wrapText('Reading on the ADC scale: counts above, volts below', x, y, w, small + 5);
  textStyle(NORMAL);
  const left = x + 22;
  const right = x + w - 22;
  const px = c => left + (right - left) * c / FULL_SCALE;
  const barY = y + 20;
  const barH = 18;
  fill('white');
  stroke('gray');
  rect(left, barY, right - left, barH);
  noStroke();
  fill('lightsteelblue');
  rect(left, barY, px(raw) - left, barH);
  textSize(13);
  textAlign(CENTER, BOTTOM);
  const ticks = [0, 16384, 32768, 49152, 65535];
  for (const c of ticks) {
    stroke('gray');
    line(px(c), barY - 3, px(c), barY + barH + 3);
    noStroke();
    fill('black');
    textAlign(CENTER, BOTTOM);
    text(String(c), px(c), barY - 4);
    textAlign(CENTER, TOP);
    text(fmtV(c / FULL_SCALE * VREF) + ' V', px(c), barY + barH + 5);
  }
  // marker
  fill('crimson');
  noStroke();
  const mx = px(raw);
  triangle(mx - 7, barY + barH + 22 + 14, mx + 7, barY + barH + 22 + 14, mx, barY + barH + 22);
  textAlign(LEFT, TOP);
  const label = raw + ' counts = ' + (raw / FULL_SCALE * VREF).toFixed(3) + ' V';
  const lw = textWidth(label);
  const lx = constrain(mx - lw / 2, x, x + w - lw);
  text(label, lx, barY + barH + 40);
  fill('black');
  return barY + barH + 58;
}

function drawControlLabels() {
  noStroke();
  textSize(15);
  textAlign(LEFT, CENTER);
  const locked = !finished;
  fill(locked ? 'gray' : 'black');
  text(locked ? 'Duty cycle (locked)' : 'Duty cycle: ' + dutySlider.value() + ' %', 10, drawHeight + 60);
  text(locked ? 'ADC raw (locked)' : 'ADC raw: ' + rawSlider.value(), 10, drawHeight + 95);
  if (!finished) {
    fill('black');
    text('Your answer:', 10, drawHeight + 23);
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

// Round half up, exactly, for duty = num/den × 65535
function dutyU16(num, den) {
  return Math.floor((num * FULL_SCALE * 2 + den) / (2 * den));
}

function modelValue(ch) {
  return ch.kind === 'duty' ? dutyU16(ch.num, ch.den) : ch.model;
}

function modelText(ch) {
  return ch.kind === 'duty' ? String(dutyU16(ch.num, ch.den)) : ch.shown;
}

function withinTolerance(ch, entry) {
  if (ch.kind === 'duty') return Math.abs(entry - dutyU16(ch.num, ch.den)) <= 1 + 1e-9;
  // within 0.01 V of the stated model answer or of the exact value
  const exact = ch.raw / FULL_SCALE * VREF;
  return Math.abs(entry - ch.model) <= 0.01 + 1e-9 || Math.abs(entry - exact) <= 0.01 + 1e-9;
}

function readNumber(ch) {
  let raw = String(answerInput.value()).trim().replace(/\s*v(olts?)?$/i, '');
  if (ch.kind === 'duty') raw = raw.replace(/[,\s]/g, '');   // allow 16,384 or 16 384
  else raw = raw.replace(',', '.');
  if (raw === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(raw)) return null;
  return Number(raw);
}

function check() {
  if (finished || outcomes[cIndex] !== undefined) return;
  const ch = CHALLENGES[cIndex];
  const entry = readNumber(ch);
  if (entry === null) {
    message = ch.kind === 'duty' ? 'Type a whole number, such as 1000, then press Check.'
      : 'Type a number of volts, such as 1.25, then press Check.';
    redraw();
    return;
  }
  message = '';
  attempts[cIndex].push(entry);
  if (withinTolerance(ch, entry)) outcomes[cIndex] = 'right';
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
  answerInput.value('');
  dutySlider.value(50);
  rawSlider.value(32768);
  refresh();
}

function countCorrect() {
  return outcomes.filter(s => s === 'right').length;
}

function fmtEntry(x) {
  return String(Number(x.toPrecision(8)));
}

function fmtV(x) {
  return String(Number(x.toFixed(4)));
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + CHALLENGES.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> Both conversions are the same ratio to 65535: a duty ' +
      'fraction times 65535 gives <code>duty_u16</code>, and a reading over 65535 times 3.3 V gives volts.</p>';
  } else {
    content += '<p><b>Re-read the ADC Reading Conversion and Pulse Width Modulation sections and try ' +
      'again.</b> Mastery is ' + MASTERY + ' of ' + CHALLENGES.length + '.</p><ul><li>' + DUTY_FORMULA +
      '</li><li>' + ADC_FORMULA + '</li></ul>';
  }
  const missed = CHALLENGES.map((ch, i) => [ch, i]).filter(([ch, i]) => outcomes[i] !== 'right')
    .map(([ch, i]) => '<li><b>Challenge ' + (i + 1) + ':</b> ' + ch.question + '<br>You typed ' +
      attempts[i].map(fmtEntry).join(', then ') + '. <b>Model answer: ' + modelText(ch) + '.</b> ' +
      ch.why + '</li>').join('');
  if (missed) content += '<p><b>Challenges you missed</b></p><ul>' + missed + '</ul>';
  content += '<p><b>The sliders below are now unlocked.</b> Move one, or press Explore, to see the ' +
    'waveform, <code>duty_u16</code>, and average voltage for any duty cycle, and the voltage for any reading.</p>';
  content += '<p style="color:dimgray">Values use the nominal 3.3 V full scale. A real board only ' +
    'approximates it, so measure the pin with a multimeter. The servo pulse values are typical; check ' +
    'the servo\'s data sheet.</p>';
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
  for (const s of [dutySlider, rawSlider]) {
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

function layoutControls() {
  const y = drawHeight + 8;
  textSize(15);
  const ix = 10 + textWidth('Your answer:') + 8;
  answerInput.position(ix, y + 2);
  checkButton.position(ix + answerInput.elt.offsetWidth + 10, y);
  nextButton.position(ix + answerInput.elt.offsetWidth + 10, y);
  exploreButton.position(10, y);
  retryButton.position(10 + exploreButton.elt.offsetWidth + 12, y);
  const sw = canvasWidth - sliderLeftMargin - margin;
  dutySlider.position(sliderLeftMargin, drawHeight + 50);
  dutySlider.size(sw);
  rawSlider.position(sliderLeftMargin, drawHeight + 85);
  rawSlider.size(sw);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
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
  noStroke();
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
