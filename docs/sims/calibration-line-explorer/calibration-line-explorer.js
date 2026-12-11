// Calibration Line Explorer - p5.js MicroSim
// CANVAS_HEIGHT: 614
// Learning objective: calculate corrected values for 3 raw kitchen-scale readings from a calibration
// line, after naming the kind of error in the calibration data, and decide whether a fourth reading
// lies inside the calibrated range.

let canvasWidth = 400;
let drawHeight = 460;
let controlHeight = 154;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let sliderLeftMargin = 140;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 4;

// Calibration data: the chapter's illustrative kitchen-scale points (g)
const REF = [100, 200, 300, 400, 500];
const READ = [101, 202, 302, 403, 503];
const RANGE = [100, 500];          // calibrated range, inclusive
const DEFAULT_OFFSET = 0.0;
const DEFAULT_GAIN = 1.000;

// Least-squares line, reading = gain × reference + offset, from the usual sums.
// For these data: gain = 100500 / 100000 = 1.005 and offset = 302.2 − 1.005 × 300 = 0.7 g.
const FIT = leastSquares(REF, READ);

const QUESTIONS = [
  { type: 'choice', text: 'The errors are +1, +2, +2, +3, +3 g. Is the error mainly an offset, mainly a gain ' +
      'error, or both?', choices: ['Mainly offset', 'Mainly gain', 'Both'], answer: 'Both',
    why: 'The error is nonzero at 100 g, so there is an offset, and it grows with the load, so there is a gain error.' },
  { type: 'number', reading: 250 },
  { type: 'number', reading: 350 },
  { type: 'number', reading: 450 },
  { type: 'choice', text: 'The scale reads 1200 g. Is the calibration valid here?', choices: ['Valid', 'Not valid'],
    answer: 'Not valid',
    why: 'The calibration points run from 100 g to 500 g, so a correction at 1200 g is an extrapolation that the ' +
      'data does not support. Calibrate with larger masses first.' }
];

let qi = 0;
let answers = [];       // committed answer per question (one attempt each)
let rightAns = [];      // whether it was right
let choice = null;      // choice selected but not yet checked
let lsShown = false;    // the learner has pressed Show Least-Squares Line
let message = '';
let messageKind = '';
let finished = false;
let resetScroll = false;

let offsetSlider, gainSlider, lsButton, checkButton, nextButton, retryButton, answerInput, summaryPanel;
let choiceButtons = {};

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  offsetSlider = makeSlider(-2.0, 2.0, DEFAULT_OFFSET, 0.1, 'Offset in grams');
  gainSlider = makeSlider(0.980, 1.020, DEFAULT_GAIN, 0.001, 'Gain');
  lsButton = makeButton('Show Least-Squares Line', showLeastSquares);
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next question', nextQuestion);
  retryButton = makeButton('Try again', restart);
  for (const q of QUESTIONS) {
    if (q.type !== 'choice') continue;
    for (const c of q.choices) choiceButtons[c] = makeButton(c, () => choose(c));
  }
  answerInput = createInput('');
  answerInput.parent(document.querySelector('main'));
  answerInput.attribute('aria-label', 'Corrected value in grams');
  answerInput.attribute('inputmode', 'decimal');
  answerInput.attribute('autocomplete', 'off');
  answerInput.size(80);
  answerInput.style('font-size', '15px');
  answerInput.style('height', '22px');
  answerInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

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
  describe('A kitchen-scale calibration. Five points compare scale readings with reference masses from 100 to ' +
    '500 g. Offset and gain sliders move a line, predicted reading = gain times reference plus offset, and the ' +
    'sum of squared gaps between the readings and the line is shown. A button sets the least-squares line, ' +
    'gain 1.005 and offset 0.7 g. Five questions ask for the kind of error, three corrected values, and ' +
    'whether a 1200 g reading is inside the calibrated range.', LABEL);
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

function makeSlider(min, max, value, step, aria) {
  const slider = createSlider(min, max, value, step);
  slider.parent(document.querySelector('main'));
  slider.attribute('aria-label', aria);
  slider.input(() => redraw());
  return slider;
}

// ---------- the model ----------

function leastSquares(x, y) {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (x[i] - mx) * (y[i] - my);
    den += (x[i] - mx) * (x[i] - mx);
  }
  const gain = num / den;
  return { gain: roundTo(gain, 3), offset: roundTo(my - gain * mx, 1) };
}

function roundTo(x, d) {
  return Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
}

function offsetValue() { return roundTo(Number(offsetSlider.value()), 1); }
function gainValue() { return roundTo(Number(gainSlider.value()), 3); }

function sumSquaredGaps(gain, offset) {
  let ss = 0;
  for (let i = 0; i < REF.length; i++) {
    const gap = READ[i] - (gain * REF[i] + offset);
    ss += gap * gap;
  }
  return ss;
}

function corrected(reading) {
  return (reading - FIT.offset) / FIT.gain;
}

function questionText(q) {
  if (q.type === 'choice') return q.text;
  return 'The scale reads ' + q.reading + ' g. What is the corrected value? Use the least-squares line: ' +
    'corrected = (reading − offset) / gain.';
}

function whyText(q) {
  if (q.type === 'choice') return q.why;
  return '(' + q.reading + ' − ' + FIT.offset.toFixed(1) + ') / ' + FIT.gain.toFixed(3) + ' = ' +
    corrected(q.reading).toFixed(2) + ' g.';
}

function answerText(q) {
  if (q.type === 'choice') return q.answer === 'Not valid' ? 'Not valid, outside the range' : q.answer;
  return corrected(q.reading).toFixed(1) + ' g';
}

// ---------- drawing ----------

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
  text('Calibration Line Explorer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  drawControlLabels();
  if (finished) {
    drawScrollHint();
    return;
  }

  const wide = canvasWidth >= 600;
  const small = wide ? 15 : 14;
  const lead = small + 4;
  const w = canvasWidth - 2 * margin;
  let y = 40;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Question ' + (qi + 1) + ' of ' + QUESTIONS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + QUESTIONS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  const plotH = 196;
  if (wide) {
    const leftW = Math.floor(w * 0.38);
    drawReadingPlot(margin, y, leftW, plotH);
    drawGapPlot(margin + leftW + 16, y, w - leftW - 16, plotH);
  } else {
    drawGapPlot(margin, y, w, plotH);
  }
  y += plotH + 6;

  // the line and its sum of squared gaps
  const g = gainValue();
  const o = offsetValue();
  textSize(small);
  fill('black');
  textStyle(BOLD);
  y = wrapText('Line: reading = ' + g.toFixed(3) + ' × reference ' + (o < 0 ? '− ' : '+ ') + Math.abs(o).toFixed(1) +
    ' g.   Sum of squared gaps: ' + sumSquaredGaps(g, o).toFixed(2) + ' g²', margin, y, w, lead);
  textStyle(NORMAL);
  fill('dimgray');
  y = wrapText('Data are illustrative. Calibrated range: 100 to 500 g.' + (lsShown ? ' Least-squares line: gain ' +
    FIT.gain.toFixed(3) + ', offset ' + FIT.offset.toFixed(1) + ' g (dashed).' : ''), margin, y, w, lead) + 6;

  const q = QUESTIONS[qi];
  if (message) {
    const colors = { right: ['honeydew', 'seagreen'], wrong: ['seashell', 'chocolate'],
      note: ['lightyellow', 'goldenrod'] }[messageKind];
    textSize(small);
    if (messageKind === 'note') {
      textStyle(BOLD);
      fill('black');
      y = wrapText(questionText(q), margin, y, w, lead) + 4;
      textStyle(NORMAL);
    }
    y = drawBox(message, margin, y, w, colors[0], colors[1], lead) + 4;
  } else {
    textSize(16);
    textStyle(BOLD);
    fill('black');
    y = wrapText(questionText(q), margin, y, w, 21);
    textStyle(NORMAL);
  }
  contentBottom = y;
}

// Reading against reference, 0 to 600 g on both axes: the gaps are too small to see here
function drawReadingPlot(x, y, w, h) {
  const left = x + 44;
  const right = x + w - 6;
  const top = y + 20;
  const bottom = y + h - 34;
  const px = v => map(v, 0, 600, left, right);
  const py = v => map(v, 0, 600, bottom, top);
  plotFrame(x, y, w, h, 'Reading against reference');
  stroke('gainsboro');
  strokeWeight(1);
  for (let v = 0; v <= 600; v += 200) {
    line(px(v), top, px(v), bottom);
    line(left, py(v), right, py(v));
  }
  noStroke();
  fill('black');
  textSize(12);
  textAlign(CENTER, TOP);
  for (let v = 0; v <= 600; v += 200) text(v, px(v), bottom + 3);
  text('Reference mass (g)', (left + right) / 2, bottom + 16);
  textAlign(RIGHT, CENTER);
  for (let v = 0; v <= 600; v += 200) text(v, left - 4, py(v));
  push();
  translate(x + 9, (top + bottom) / 2);
  rotate(-HALF_PI);
  textAlign(CENTER, CENTER);
  text('Reading (g)', 0, 0);
  pop();
  stroke('crimson');
  strokeWeight(2);
  const g = gainValue();
  const o = offsetValue();
  line(px(0), py(o), px(600), py(g * 600 + o));
  noStroke();
  fill('navy');
  for (let i = 0; i < REF.length; i++) circle(px(REF[i]), py(READ[i]), 7);
  textAlign(LEFT, TOP);
}

// Gap view: reading − reference, where the 1 to 3 g errors and the line's misfit are visible
function drawGapPlot(x, y, w, h) {
  const left = x + 44;
  const right = x + w - 8;
  const top = y + 20;
  const bottom = y + h - 34;
  const px = v => map(v, 0, 600, left, right);
  const py = v => map(v, -4, 4, bottom, top);
  plotFrame(x, y, w, h, 'Zoomed: reading − reference');
  // calibrated range
  noStroke();
  fill('honeydew');
  rect(px(RANGE[0]), top, px(RANGE[1]) - px(RANGE[0]), bottom - top);
  stroke('gainsboro');
  strokeWeight(1);
  for (let v = 0; v <= 600; v += 100) line(px(v), top, px(v), bottom);
  for (let v = -4; v <= 4; v += 2) line(left, py(v), right, py(v));
  stroke('gray');
  line(left, py(0), right, py(0));
  noStroke();
  fill('black');
  textSize(12);
  textAlign(CENTER, TOP);
  for (let v = 0; v <= 600; v += 100) text(v, px(v), bottom + 3);
  text('Reference mass (g)', (left + right) / 2, bottom + 16);
  textAlign(RIGHT, CENTER);
  for (let v = -4; v <= 4; v += 2) text((v > 0 ? '+' : '') + v, left - 4, py(v));
  push();
  translate(x + 9, (top + bottom) / 2);
  rotate(-HALF_PI);
  textAlign(CENTER, CENTER);
  text('Gap from true (g)', 0, 0);
  pop();
  fill('seagreen');
  textAlign(CENTER, TOP);
  text('calibrated range', (px(RANGE[0]) + px(RANGE[1])) / 2, top + 3);

  const lineErr = (g, o, v) => (g - 1) * v + o;   // predicted reading − reference
  if (lsShown) {
    stroke('dimgray');
    strokeWeight(1.5);
    drawingContext.setLineDash([6, 5]);
    line(px(0), py(lineErr(FIT.gain, FIT.offset, 0)), px(600), py(lineErr(FIT.gain, FIT.offset, 600)));
    drawingContext.setLineDash([]);
  }
  const g = gainValue();
  const o = offsetValue();
  // the line, drawn only where it is on the scale of the plot
  stroke('crimson');
  strokeWeight(2);
  for (let v = 0; v < 600; v += 2) {
    const e1 = lineErr(g, o, v);
    const e2 = lineErr(g, o, v + 2);
    if (Math.abs(e1) <= 4 && Math.abs(e2) <= 4) line(px(v), py(e1), px(v + 2), py(e2));
  }
  // the gaps between each point and the line; an arrow marks a line that is off the scale
  for (let i = 0; i < REF.length; i++) {
    const e = READ[i] - REF[i];
    const le = lineErr(g, o, REF[i]);
    const end = constrain(le, -4, 4);
    stroke('darkorange');
    strokeWeight(2);
    line(px(REF[i]), py(e), px(REF[i]), py(end));
    noStroke();
    if (end !== le) {
      fill('darkorange');
      const d = le > 0 ? -1 : 1;   // screen direction of the arrow
      const ay = py(end);
      triangle(px(REF[i]) - 5, ay - 7 * d, px(REF[i]) + 5, ay - 7 * d, px(REF[i]), ay);
    }
    fill('navy');
    circle(px(REF[i]), py(e), 8);
  }
  noStroke();
  textAlign(LEFT, TOP);
}

function plotFrame(x, y, w, h, title) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('black');
  textSize(13);
  textStyle(BOLD);
  textAlign(CENTER, TOP);
  text(title, x + w / 2, y + 4);
  textStyle(NORMAL);
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  const o = offsetValue();
  text('Offset: ' + (o < 0 ? '−' : '+') + Math.abs(o).toFixed(1) + ' g', 10, drawHeight + 20);
  text('Gain: ' + gainValue().toFixed(3), 10, drawHeight + 55);
  if (!finished && QUESTIONS[qi].type === 'number') {
    text('Corrected:', 10, drawHeight + 127);
    text('g', answerInput.x + answerInput.elt.offsetWidth + 5, drawHeight + 127);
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
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 127);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function showLeastSquares() {
  offsetSlider.value(FIT.offset);
  gainSlider.value(FIT.gain);
  lsShown = true;
  if (messageKind === 'note') message = '';
  redraw();
}

function choose(c) {
  if (answers[qi] !== undefined) return;
  choice = c;
  if (messageKind === 'note') message = '';
  refresh();
}

function check() {
  if (finished || answers[qi] !== undefined) return;
  const q = QUESTIONS[qi];
  let right;
  if (q.type === 'choice') {
    if (!choice) return note('Choose an answer, then press Check.');
    answers[qi] = choice;
    right = choice === q.answer;
  } else {
    if (!lsShown) return note('Press Show Least-Squares Line first. The corrections use its gain and offset.');
    const raw = String(answerInput.value()).trim().replace(',', '.').replace(/\s*g$/i, '');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(raw)) return note('Type the corrected value in grams, such as 123.4.');
    answers[qi] = raw + ' g';
    right = Math.abs(Number(raw) - corrected(q.reading)) <= 0.3;
  }
  rightAns[qi] = right;
  message = right ? '✓ Correct: ' + answerText(q) + '. ' + whyText(q)
    : '✗ Not quite: ' + (q.type === 'number' ? 'you typed ' + answers[qi] + '. ' : 'the answer is ' + answerText(q) + '. ') +
      whyText(q);
  messageKind = right ? 'right' : 'wrong';
  refresh();
}

function note(text) {
  message = text;
  messageKind = 'note';
  redraw();
}

function nextQuestion() {
  if (qi < QUESTIONS.length - 1) {
    qi++;
  } else {
    finished = true;
    showSummary();
  }
  choice = null;
  message = '';
  messageKind = '';
  answerInput.value('');
  refresh();
}

function restart() {
  qi = 0;
  answers = [];
  rightAns = [];
  choice = null;
  lsShown = false;
  message = '';
  messageKind = '';
  finished = false;
  offsetSlider.value(DEFAULT_OFFSET);
  gainSlider.value(DEFAULT_GAIN);
  answerInput.value('');
  refresh();
}

function countCorrect() {
  return rightAns.filter(r => r).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + QUESTIONS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You used the calibration line in the inverse direction and kept it ' +
      'inside its range.</p>';
  } else {
    content += '<p><b>Redo the correction steps and try again.</b> Mastery is ' + MASTERY + ' of ' +
      QUESTIONS.length + '. The correction is (reading − offset) / gain, using gain ' + FIT.gain.toFixed(3) +
      ' and offset ' + FIT.offset.toFixed(1) + ' g.</p>';
  }
  const missed = QUESTIONS.map((q, i) => [q, i]).filter(([q, i]) => !rightAns[i])
    .map(([q, i]) => '<li><b>Question ' + (i + 1) + ':</b> ' + questionText(q) + '<br>You said: ' + answers[i] +
      '. <b>Answer: ' + answerText(q) + '.</b> ' + whyText(q) + '</li>').join('');
  if (missed) content += '<p><b>Questions you missed</b></p><ul>' + missed + '</ul>';
  content += '<p>With the gain held at 1.000, no offset on the slider brings the sum of squared gaps below ' +
    '3.0 g² (2.8 g² even at the best offset, 2.2 g). The offset and gain together reach ' +
    sumSquaredGaps(FIT.gain, FIT.offset).toFixed(2) + ' g². Calibration removes the systematic error; it does ' +
    'not reduce the scatter.</p>';
  content += '<p style="color:dimgray">The data are illustrative values from the chapter\'s kitchen-scale example.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const q = finished ? null : QUESTIONS[qi];
  const done = !finished && answers[qi] !== undefined;
  for (const c in choiceButtons) {
    const visible = q !== null && q.type === 'choice' && q.choices.includes(c);
    show(choiceButtons[c], visible);
    const chosen = done ? answers[qi] === c : choice === c;
    choiceButtons[c].style('background', chosen ? 'lightsteelblue' : '');
    choiceButtons[c].style('font-weight', chosen ? 'bold' : 'normal');
    if (done) choiceButtons[c].attribute('disabled', ''); else choiceButtons[c].removeAttribute('disabled');
  }
  show(answerInput, q !== null && q.type === 'number');
  if (done) answerInput.attribute('disabled', ''); else answerInput.removeAttribute('disabled');
  show(checkButton, !finished && !done);
  show(nextButton, done);
  nextButton.html(qi === QUESTIONS.length - 1 ? 'Show summary' : 'Next question');
  show(retryButton, finished);
  show(summaryPanel, finished);
  if (resetScroll && finished) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  offsetSlider.position(sliderLeftMargin, drawHeight + 10);
  offsetSlider.size(canvasWidth - sliderLeftMargin - 20);
  gainSlider.position(sliderLeftMargin, drawHeight + 45);
  gainSlider.size(canvasWidth - sliderLeftMargin - 20);
  lsButton.position(10, drawHeight + 77);
  const y = drawHeight + 112;
  let x = 10;
  if (!finished) {
    const q = QUESTIONS[qi];
    if (q.type === 'choice') {
      for (const c of q.choices) {
        choiceButtons[c].position(x, y);
        x += choiceButtons[c].elt.offsetWidth + 6;
      }
      x += 8;
    } else {
      textSize(15);
      answerInput.position(10 + textWidth('Corrected:') + 6, y + 2);
      x = answerInput.x + answerInput.elt.offsetWidth + 5 + textWidth('g') + 14;
    }
  }
  checkButton.position(x, y);
  nextButton.position(x, y);
  retryButton.position(10, y);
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

// Draw wrapped text in a rounded box and return the y position below it.
// The caller sets textSize and textStyle; the text is measured and drawn in that style.
function drawBox(str, x, y, w, background, border, lineHeight) {
  const h = splitLines(str, w - 20).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  wrapText(str, x + 10, y + 7, w - 20, lineHeight);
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
