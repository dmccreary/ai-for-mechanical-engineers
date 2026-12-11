// Test Prediction Bench - p5.js MicroSim
// CANVAS_HEIGHT: 570
// Learning objective: judge whether each of 15 test cases, applied to 3 short
// functions, will pass or fail, by reading the code and comparing it with the
// hand-worked expected value.

let canvasWidth = 400;
let drawHeight = 520;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 12;
const QUESTION = 'Will this test pass or fail?';
const CHOICES = ['Pass', 'Fail'];
const RULE = 'A test passes when the output is within 1% of the expected value (within 1e-9 when the ' +
  'expected value is 0), or matches the expected True or False. An error fails.';

// The learner is not told which functions are buggy.
const FUNCS = [
  { purpose: 'should return the total torque in N·m of a list of (mass in g, reach in mm) parts',
    code: ['def total_torque_nm(payloads):', '    for mass_g, reach_mm in payloads:', '        total_nm = 0',
      '        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)', '    return total_nm'],
    tellers: 'tests 2, 3, and 5' },
  { purpose: 'should return True when the torque of the marker is at most half the stall torque',
    code: ['def holds_marker(mass_g, reach_mm, stall_torque_nm):',
      '    torque_nm = mass_g * 9.81 * reach_mm / 1000', '    return torque_nm <= 0.5 * stall_torque_nm'],
    tellers: 'test 6 only' },
  { purpose: 'should return the cross-section area in m² of a round pin from its diameter in mm',
    code: ['import math', '', 'def pin_area_m2(diameter_mm):', '    diameter_m = diameter_mm / 1000',
      '    return math.pi * diameter_m ** 2 / 4'],
    tellers: 'none, because the function is correct' }
];

// Each actual output is what Python 3.11 printed for print(<call>), or the
// last line of its traceback for the call that raises an error.
const TESTS = [
  { f: 0, call: 'total_torque_nm([(20, 150)])', expected: '0.02943 N·m', actual: '0.02943', result: 'Pass',
    why: 'With one item the reset of the total on each pass does no harm.' },
  { f: 0, call: 'total_torque_nm([(20, 150), (20, 150)])', expected: '0.05886 N·m', actual: '0.02943',
    result: 'Fail', why: 'The total is reset on the second pass, so only the last item is counted.' },
  { f: 0, call: 'total_torque_nm([(20, 150), (35, 90), (50, 40)])', expected: '0.0800 N·m (about 0.07995)',
    actual: '0.019620000000000002', result: 'Fail',
    why: 'Only the last item is counted: 50 g at 40 mm gives 0.01962.' },
  { f: 0, call: 'total_torque_nm([(20, 0)])', expected: '0 N·m', actual: '0.0', result: 'Pass',
    why: 'One item with zero reach has a torque of zero, and the reset does no harm.' },
  { f: 0, call: 'total_torque_nm([])', expected: '0 N·m',
    actual: "UnboundLocalError: cannot access local variable 'total_nm' where it is not associated with a value",
    error: true, result: 'Fail',
    why: 'With no items the loop never runs, so the total is never created. An error counts as a fail.' },
  { f: 1, call: 'holds_marker(20, 150, 0.18)',
    expected: 'True (0.02943 N·m is below half of 0.18 N·m, which is 0.09 N·m)', actual: 'False', result: 'Fail',
    why: 'The mass in grams is used as if it were kilograms, so the torque comes out as about 29.43 and ' +
      'the test says it does not hold.' },
  { f: 1, call: 'holds_marker(500, 150, 0.18)', expected: 'False (0.736 N·m is above 0.09 N·m)',
    actual: 'False', result: 'Pass',
    why: 'The torque is 1000 times too big, and it is above the limit either way, so the bug does not show.' },
  { f: 1, call: 'holds_marker(0, 150, 0.18)', expected: 'True (torque 0)', actual: 'True', result: 'Pass',
    why: 'Zero mass gives zero torque in either unit.' },
  { f: 1, call: 'holds_marker(20, 150, 0)', expected: 'False (0.02943 N·m is above a limit of 0)',
    actual: 'False', result: 'Pass',
    why: 'The torque is above a limit of 0 whether or not it is 1000 times too big.' },
  { f: 1, call: 'holds_marker(100, 150, 0.18)', expected: 'False (0.147 N·m is above 0.09 N·m)',
    actual: 'False', result: 'Pass', why: 'The torque is above the limit either way, so the bug does not show.' },
  { f: 2, call: 'pin_area_m2(0)', expected: '0 m²', actual: '0.0', result: 'Pass',
    why: 'A pin of zero diameter has no area.' },
  { f: 2, call: 'pin_area_m2(1)', expected: '7.854e-07 m² (0.7854 mm²)', actual: '7.853981633974482e-07',
    result: 'Pass', why: 'The function includes the division by 4, so it matches the hand value within 1%.' },
  { f: 2, call: 'pin_area_m2(2)', expected: '3.1416e-06 m² (3.1416 mm²)', actual: '3.141592653589793e-06',
    result: 'Pass', why: "The function matches Chapter 1's area for a 2 mm pin." },
  { f: 2, call: 'pin_area_m2(4)', expected: '1.2566e-05 m² (12.566 mm²)', actual: '1.2566370614359172e-05',
    result: 'Pass', why: 'Four times the area of a 2 mm pin, as the square of the diameter predicts.' },
  { f: 2, call: 'pin_area_m2(10)', expected: '7.854e-05 m² (78.54 mm²)', actual: '7.853981633974483e-05',
    result: 'Pass', why: 'The function matches the hand value for a 10 mm pin.' }
];

let index = 0;
let answers = [];        // first commit only, one per test
let pending = null;      // the judgment chosen but not yet committed
let finished = false;
let message = '';
let resetScroll = false; // scroll a newly filled summary to the top once it is visible

let choiceButtons = [];
let commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const c of CHOICES) choiceButtons.push(makeButton(c, () => choose(c)));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next test', nextTest);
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
  describe('A short Python function, one test call with its hand-worked expected value, and Pass and ' +
    'Fail buttons. Judge whether the test will pass, press Commit, and see what Python 3.11 actually ' +
    'returned. Fifteen tests on three functions.', LABEL);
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
  text('Test Prediction Bench', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawTest();
}

// ---------- one test ----------

function drawTest() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const codeSize = narrow ? 12 : 13;
  const t = TESTS[index];
  const fn = FUNCS[t.f];
  const answer = answers[index];
  const ofFunc = TESTS.filter(x => x.f === t.f);
  const k = ofFunc.indexOf(t) + 1;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Test ' + (index + 1) + ' of ' + TESTS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + TESTS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  y = drawMono(fn.code, margin, y, w, codeSize, 'Function ' + (t.f + 1) + ' of 3: ' + fn.purpose,
    'white', 'lightsteelblue', 'black', true) + 6;

  // the test call and its hand-worked expected value
  y = drawTestBox(t, k, ofFunc.length, margin, y, w, codeSize, small, lead) + 6;

  if (answer) {
    y = drawMono([t.actual], margin, y, w, codeSize,
      t.error ? 'Actual output (Python 3.11): the call raises an error' : 'Actual output (Python 3.11)',
      'whitesmoke', t.error ? 'indianred' : 'darkgray', t.error ? 'firebrick' : 'darkblue', false) + 6;
    const ok = answer === t.result;
    const msg = ok ? 'Correct: ' + t.result + '. ' + t.why
      : 'Not quite: this test ' + (t.result === 'Pass' ? 'passes' : 'fails') + '. ' + t.why;
    textSize(small);
    y = drawBox(['You chose: ' + answer + '.', msg], margin, y, w, ok ? 'honeydew' : 'seashell',
      ok ? 'seagreen' : 'chocolate', lead);
  } else {
    textSize(small);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y + 2, w, lead + 1);
    textStyle(NORMAL);
    if (message) {
      y = drawBox([message], margin, y + 2, w, 'lightyellow', 'goldenrod', lead);
    } else {
      y = wrapText('Work the call through the code by hand, choose Pass or Fail, then press Commit. ' +
        'One try per test.', margin, y, w, lead);
    }
  }
  contentBottom = y;
}

// The call in monospace, then the expected value and the pass rule
function drawTestBox(t, k, n, x, y, w, size, small, lead) {
  const rowH = size + 5;
  push();
  textFont('monospace');
  textSize(size);
  const charW = textWidth('x'.repeat(40)) / 40;
  pop();
  const callRows = wrapCode(t.call, Math.max(20, Math.floor((w - 24) / charW)));
  textSize(small);
  const expRows = splitLines('Expected, worked by hand: ' + t.expected, w - 24);
  textSize(12);
  const ruleRows = splitLines(RULE, w - 24);
  const h = 8 + 18 + callRows.length * rowH + 4 + expRows.length * lead + 2 + ruleRows.length * 15 + 8;
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  let ty = y + 8;
  fill('dimgray');
  textSize(13);
  text('Test ' + k + ' of ' + n + ' for this function. The call:', x + 12, ty);
  ty += 18;
  push();
  textFont('monospace');
  textSize(size);
  fill('black');
  for (const r of callRows) {
    text(r, x + 12, ty);
    ty += rowH;
  }
  pop();
  ty += 4;
  textSize(small);
  fill('black');
  ty = wrapText('Expected, worked by hand: ' + t.expected, x + 12, ty, w - 24, lead) + 2;
  textSize(12);
  fill('dimgray');
  wrapText(RULE, x + 12, ty, w - 24, 15);
  return y + h;
}

// Split a code line into rows of at most 'max' characters, breaking at a space when possible.
// Continuation rows keep the line's own indent plus four spaces.
function wrapCode(str, max) {
  const rows = [];
  const lead = str.match(/^ */)[0];
  let rest = str;
  let indent = '';
  while (rest.length > max - indent.length) {
    const room = max - indent.length;
    let cut = rest.lastIndexOf(' ', room);
    if (cut <= rest.search(/\S/)) cut = room;
    rows.push(indent + rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^ /, '');
    indent = lead + '    ';
  }
  rows.push(indent + rest);
  return rows;
}

// A box of monospace lines with a wrapped caption; line numbers when 'numbered'
function drawMono(lines, x, y, w, size, caption, background, border, ink, numbered) {
  const rowH = size + 5;
  push();
  textFont('monospace');
  textSize(size);
  const charW = textWidth('x'.repeat(40)) / 40;   // advance width of one character
  pop();
  const gutter = numbered ? charW * 2 + 10 : 0;
  const max = Math.max(20, Math.floor((w - 20 - gutter) / charW));
  const rows = [];
  lines.forEach((ln, i) => wrapCode(ln, max).forEach((r, k) => rows.push({ n: numbered && k === 0 ? i + 1 : 0, text: r })));
  textSize(13);
  const capRows = splitLines(caption, w - 20);
  const h = 6 + capRows.length * 16 + 2 + rows.length * rowH + 4;
  fill(background);
  stroke(border);
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('dimgray');
  let ry = wrapText(caption, x + 10, y + 6, w - 20, 16) + 2;
  push();
  textFont('monospace');
  textSize(size);
  for (const r of rows) {
    if (r.n) {
      fill('gray');
      text(String(r.n), x + 10, ry);
    }
    fill(ink);
    text(r.text, x + 10 + gutter, ry);
    ry += rowH;
  }
  pop();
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
  const x = retryButton.elt.offsetLeft + retryButton.elt.offsetWidth + 14;
  text('Scroll the summary to see more.', x, drawHeight + 25);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function countCorrect() {
  return TESTS.filter((t, i) => answers[i] === t.result).length;
}

function choose(c) {
  if (finished || answers[index]) return;
  pending = c;
  message = '';
  refresh();
}

function commit() {
  if (finished || answers[index]) return;
  if (!pending) {
    message = 'Choose Pass or Fail first.';
  } else {
    answers[index] = pending;
    message = '';
  }
  refresh();
}

function nextTest() {
  if (index < TESTS.length - 1) {
    index++;
    pending = null;
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  pending = null;
  finished = false;
  message = '';
  refresh();
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + TESTS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You worked each test through the code before seeing the ' +
      'output.</p>';
  } else {
    content += '<p><b>Re-read the functions and try again.</b> Mastery is ' + MASTERY + ' of ' +
      TESTS.length + '. For each test, put the input through each line by hand, in the units the code ' +
      'actually uses, and compare the result with the expected value.</p>';
  }
  content += '<p><b>Tests that could tell the bug from correct code</b></p><ul>' +
    FUNCS.map((fn, i) => '<li>Function ' + (i + 1) + ': ' + fn.tellers + '.</li>').join('') + '</ul>' +
    '<p>Functions 1 and 2 each have one bug, and most of their tests pass anyway. A test can only ' +
    'catch a bug when the wrong code gives a different answer from the right code.</p>';
  const missed = TESTS.map((t, i) => [t, i]).filter(([t, i]) => answers[i] !== t.result)
    .map(([t, i]) => '<li><b>Test ' + (i + 1) + '</b>, <code>' + escapeHtml(t.call) + '</code>: you chose ' +
      answers[i] + '. It <b>' + (t.result === 'Pass' ? 'passes' : 'fails') + '</b>.<br>Actual output: <code>' +
      escapeHtml(t.actual) + '</code><br>' + escapeHtml(t.why) + '</li>').join('');
  if (missed) content += '<p><b>Tests you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">Every actual output is what Python 3.11 printed for the call. The ' +
    'values 20 g, 150 mm, 0.18 N·m, and 2 mm are illustrative values from Chapter 1.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  choiceButtons.forEach((button, k) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered ? answers[index] === CHOICES[k] : pending === CHOICES[k];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    button.style('color', chosen ? 'black' : '');
  });
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < TESTS.length - 1 ? 'Next test' : 'Show summary');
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
  const y = drawHeight + 10;
  if (finished) {
    retryButton.position(10, y);
  } else {
    flowElements(choiceButtons.concat([answers[index] ? nextButton : commitButton]), 10, y);
  }
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place controls left to right, wrapping to a new row when needed; return the y of the next row
function flowElements(elements, x, y) {
  let cx = x;
  for (const el of elements) {
    const w = el.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 38;
    }
    el.position(cx, y);
    cx += w + (el === elements[elements.length - 2] ? 18 : 8);
  }
  return y + 38;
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
