// Function Call Tracer - p5.js MicroSim
// CANVAS_HEIGHT: 625
// Learning objective: calculate the value returned by each of 8 function calls
// and judge whether each result makes sense against a hand expectation.

let canvasWidth = 400;
let drawHeight = 540;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 7;
const SENSE = 'Makes sense';
const NONSENSE = 'Does not make sense';
const CHOOSE = 'Choose a judgment';

// The three definitions stay on screen for all eight calls
const DEFINITIONS = [
  'def joint_torque_nm(mass_kg, distance_m):',
  '    return mass_kg * 9.81 * distance_m',
  '',
  'def stress_pa(force_n, area_m2):',
  '    return force_n / area_m2',
  '',
  'def mm_to_m(length_mm):',
  '    return length_mm / 1000'
];

const HAND = 'Hand expectations: a 0.020 kg mass at 0.150 m gives a torque of about 0.03 N·m. ' +
  'A force of 1000 N on an area of 0.0002 m² gives a stress of about 5 MPa (5,000,000 Pa); ' +
  'these stress values are illustrative.';

// 'shows' is the return value exactly as Python 3.11 prints it; 'value' is used for the 1% check.
const CALLS = [
  { call: 'joint_torque_nm(0.020, 0.150)', value: 0.02943, shows: '0.02943', sense: true,
    why: 'It matches the 0.029 N·m hand estimate from Chapter 1.' },
  { call: 'joint_torque_nm(0.040, 0.300)', value: 0.11772, shows: '0.11772', sense: true,
    why: 'Both inputs are doubled, so the torque is four times 0.02943.' },
  { call: 'joint_torque_nm(0.020, 150)', value: 29.43, shows: '29.430000000000003', sense: false,
    why: 'The distance was passed in millimeters, where meters are expected, so the result is 1000 ' +
      'times too large. Python raised no error, because it does not check units.' },
  { call: 'joint_torque_nm(distance_m=0.150, mass_kg=0.020)', value: 0.02943, shows: '0.02943', sense: true,
    why: 'Named arguments can be given in any order.' },
  { call: 'stress_pa(1000, 2e-4)', value: 5000000, shows: '5000000.0', sense: true,
    why: '1000 N divided by 0.0002 m² is 5,000,000 Pa, which is 5 MPa. The / operator gives a float.' },
  { call: 'stress_pa(2e-4, 1000)', value: 2e-7, shows: '2.0000000000000002e-07', sense: false,
    why: 'The arguments are swapped, so the area was divided by the force, giving about 2e-7.' },
  { call: 'mm_to_m(150)', value: 0.15, shows: '0.15', sense: true,
    why: '150 mm divided by 1000 is 0.15 m.' },
  { call: 'joint_torque_nm(0.020, mm_to_m(150))', value: 0.02943, shows: '0.02943', sense: true,
    why: 'The inner call runs first and returns 0.15 m, so the result equals call 1.' }
];

let index = 0;
let answers = [];        // { value, sense } per call, first try only
let finished = false;
let message = '';
let resetScroll = false;

let valueInput, judgeSelect, checkButton, nextButton, retryButton, summaryPanel;
const LABEL_TEXT = 'Returns:';

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  valueInput = createInput('');
  valueInput.parent(document.querySelector('main'));
  valueInput.attribute('aria-label', 'Number the call returns');
  valueInput.attribute('inputmode', 'decimal');
  valueInput.attribute('autocomplete', 'off');
  valueInput.size(110);
  valueInput.style('font-size', '15px');
  valueInput.style('height', '24px');
  valueInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

  judgeSelect = createSelect();
  judgeSelect.parent(document.querySelector('main'));
  for (const option of [CHOOSE, SENSE, NONSENSE]) judgeSelect.option(option);
  judgeSelect.attribute('aria-label', 'Does the result make sense?');
  judgeSelect.style('font-size', '15px');
  judgeSelect.style('height', '30px');

  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next call', nextCall);
  retryButton = makeButton('Try again', restart);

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
  describe('Three Python function definitions are shown: joint_torque_nm, stress_pa, and mm_to_m. ' +
    'Below them is one function call. Type the number the call returns, choose whether the result ' +
    'makes sense against the hand expectation, and press Check. Eight calls in all.');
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
  text('Function Call Tracer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawCall();
  if (!finished) {
    noStroke();
    fill('black');
    textSize(15);
    textAlign(LEFT, CENTER);
    text(LABEL_TEXT, 10, drawHeight + 23);
    textAlign(LEFT, TOP);
  }
}

// ---------- one call ----------

function drawCall() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const c = CALLS[index];
  const answer = answers[index];

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Call ' + (index + 1) + ' of ' + CALLS.length, margin, y);
  textStyle(NORMAL);
  textSize(14);
  textAlign(RIGHT, TOP);
  text('Numbers: ' + countNumbers() + ' of 8   Judgments: ' + countJudgments() + ' of 8',
    canvasWidth - margin, y + 1);
  textAlign(LEFT, TOP);
  y += 24;

  // the definitions
  const size = fitMono(DEFINITIONS.concat([c.call]), w - 24, narrow ? 14 : 15);
  y = drawCode(DEFINITIONS, margin, y, w, size, 'Definitions', null) + 6;

  textSize(14);
  fill('dimgray');
  y = wrapText(HAND, margin, y, w, 18) + 6;

  // the call, and what it returns once checked
  const callLines = [c.call];
  y = drawCode(callLines, margin, y, w, size, 'Call ' + (index + 1),
    answer !== undefined ? c.shows : null) + 8;

  textSize(small);
  if (answer !== undefined) {
    const numOk = numberOk(index);
    const senseOk = senseRight(index);
    const both = numOk && senseOk;
    const marks = 'Your number ' + fmt(answer.value) + ': ' + (numOk ? '✓' : '✗') + '.   Your judgment: ' +
      (senseOk ? '✓' : '✗') + '.';
    const msg = both ? 'Correct: ' + c.shows + '. ' + c.why
      : 'Not quite: the call returns ' + c.shows + ', and it ' + (c.sense ? 'makes sense' : 'does not make sense') +
        '. ' + c.why;
    y = drawBox([marks, msg], margin, y, w, both ? 'honeydew' : 'seashell', both ? 'seagreen' : 'chocolate', lead);
  } else {
    textStyle(BOLD);
    fill('black');
    y = wrapText('What number does this call return?', margin, y, w, lead + 1);
    textStyle(NORMAL);
    if (message) {
      y = drawBox([message], margin, y + 2, w, 'lightyellow', 'goldenrod', lead);
    } else {
      y = wrapText('Type it below, then choose whether it makes sense against the hand expectation, ' +
        'and press Check. One try per call.', margin, y, w, lead);
    }
  }
  contentBottom = y;
}

// Largest monospace size, from 'start' down to 10, at which every line fits the width
function fitMono(lines, width, start) {
  push();
  textFont('monospace');
  let size = start;
  const longest = lines.reduce((m, s) => Math.max(m, s.length), 0);
  for (; size > 10; size--) {
    textSize(size);
    if (textWidth('x'.repeat(longest)) <= width) break;
  }
  pop();
  return size;
}

// A code panel: a caption, then lines in monospace (blank lines are half height).
// When 'result' is given, a "returns" line follows in dark blue.
function drawCode(lines, x, y, w, size, caption, result) {
  const rowH = size + 5;
  let h = 24 + 6;
  for (const ln of lines) h += ln ? rowH : rowH / 2;
  if (result !== null) h += rowH + 2;
  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();
  fill('dimgray');
  textSize(13);
  text(caption, x + 10, y + 6);
  let ry = y + 24;
  push();
  textFont('monospace');
  textSize(size);
  fill('black');
  for (const ln of lines) {
    if (ln) {
      text(ln, x + 12, ry);
      ry += rowH;
    } else {
      ry += rowH / 2;
    }
  }
  pop();
  if (result !== null) {
    ry += 2;
    fill('dimgray');
    textSize(14);
    text('returns', x + 12, ry + 1);
    const rx = x + 12 + textWidth('returns') + 8;
    push();
    textFont('monospace');
    textSize(size);
    fill('darkblue');
    textStyle(BOLD);
    text(result, rx, ry);
    pop();
  }
  return y + h;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text('Scroll the summary to see more.', 10, drawHeight + 58);
  textAlign(LEFT, TOP);
}

// ---------- checking ----------

function numberOk(i) {
  const a = answers[i];
  const c = CALLS[i];
  return a !== undefined && Math.abs(a.value - c.value) <= 0.01 * Math.abs(c.value) + 1e-15;
}

function senseRight(i) {
  const a = answers[i];
  return a !== undefined && a.sense === CALLS[i].sense;
}

function countNumbers() {
  return CALLS.filter((c, i) => numberOk(i)).length;
}

function countJudgments() {
  return CALLS.filter((c, i) => senseRight(i)).length;
}

function fmt(x) {
  return String(Number(x.toPrecision(6)));
}

// Accepts 0.02943, 2e-7, 5000000, 5,000,000, and a decimal comma such as 0,15
function readNumber(raw) {
  let s = String(raw).trim().replace(/\s/g, '');
  if (/^[-+]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  else s = s.replace(',', '.');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  return Number(s);
}

function check() {
  if (finished || answers[index] !== undefined) return;
  const value = readNumber(valueInput.value());
  const judgment = judgeSelect.value();
  if (value === null || judgment === CHOOSE) {
    message = value === null
      ? 'Type the number the call returns, such as 0.03 or 2e-7, and choose a judgment, then press Check.'
      : 'Choose Makes sense or Does not make sense, then press Check.';
    redraw();
    return;
  }
  answers[index] = { value: value, sense: judgment === SENSE };
  message = '';
  refresh();
}

function nextCall() {
  if (index < CALLS.length - 1) {
    index++;
    valueInput.value('');
    judgeSelect.selected(CHOOSE);
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  refresh();
  if (!finished) valueInput.elt.focus({ preventScroll: true });
}

function restart() {
  index = 0;
  answers = [];
  finished = false;
  message = '';
  valueInput.value('');
  judgeSelect.selected(CHOOSE);
  refresh();
}

function showSummary() {
  const nums = countNumbers();
  const judg = countJudgments();
  let content = '<p style="font-size:19px"><b>Correct numbers: ' + nums + ' of 8<br>Correct judgments: ' +
    judg + ' of 8</b></p>';
  if (nums >= MASTERY && judg >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You traced each call and checked it against a hand ' +
      'expectation.</p>';
  } else {
    content += '<p><b>Trace the calls you missed and try again.</b> Mastery is 7 of 8 numbers and ' +
      '7 of 8 judgments. Put each argument into the parameter in the same position (or with the same ' +
      'name), then compare the result with the hand expectation.</p>';
  }
  const missed = CALLS.map((c, i) => [c, i]).filter(([c, i]) => !numberOk(i) || !senseRight(i))
    .map(([c, i]) => '<li><b>Call ' + (i + 1) + ':</b> <code>' + c.call + '</code><br>You typed ' +
      fmt(answers[i].value) + (numberOk(i) ? ' ✓' : ' ✗') + ' and chose ' +
      (answers[i].sense ? SENSE : NONSENSE) + (senseRight(i) ? ' ✓' : ' ✗') + '.<br>It returns <b>' + c.shows +
      '</b> and it <b>' + (c.sense ? 'makes sense' : 'does not make sense') + '</b>. ' + c.why + '</li>')
    .join('');
  if (missed) content += '<p><b>Calls you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">Every return value was produced by running the calls in Python 3. ' +
    'The stress values (1000 N, 0.0002 m²) are illustrative.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(valueInput, !finished);
  show(judgeSelect, !finished);
  for (const el of [valueInput, judgeSelect]) {
    if (answered) el.attribute('disabled', ''); else el.removeAttribute('disabled');
  }
  show(checkButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < CALLS.length - 1 ? 'Next call' : 'Show summary');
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
  const y = drawHeight + 8;
  textSize(15);
  const ix = 10 + textWidth(LABEL_TEXT) + 8;
  valueInput.position(ix, y + 2);
  let sx = ix + valueInput.elt.offsetWidth + 10;
  let sy = y;
  const rowEnd = sx + judgeSelect.elt.offsetWidth + 10 + Math.max(checkButton.elt.offsetWidth, 110);
  if (rowEnd > canvasWidth - 6) {
    // narrow: the judgment and the button go on a second row
    sx = 10;
    sy = y + 38;
  }
  judgeSelect.position(sx, sy);
  const bx = sx + judgeSelect.elt.offsetWidth + 10;
  checkButton.position(bx, sy);
  nextButton.position(bx, sy);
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

// Draw a list of paragraphs, wrapped, in a rounded box, and return the y position below it
function drawBox(paragraphs, x, y, w, background, border, lineHeight) {
  const count = paragraphs.reduce((n, p) => n + splitLines(p, w - 24).length, 0);
  const h = count * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  let ty = y + 9;
  for (const p of paragraphs) ty = wrapText(p, x + 12, ty, w - 24, lineHeight);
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
