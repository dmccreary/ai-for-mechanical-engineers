// AI Snippet Inspector - p5.js MicroSim
// CANVAS_HEIGHT: 600
// Learning objective: judge whether each of 9 short assistant-written Python
// programs is correct, gives a wrong answer, or stops with an error, and find
// the faulty line in each faulty program.

let canvasWidth = 400;
let drawHeight = 515;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 7;
const QUESTION = 'Is this code correct, wrong, or an error?';
const VERDICTS = ['Correct', 'Wrong answer', 'Error'];
const NO_LINE = 'Faulty line';

// Each output was produced by running the program in Python 3.11.
// For the two errors, 'output' is the last line of the traceback, exactly as
// Python 3.11 prints it (3.10 and later add the "Did you mean" hint).
const PROGRAMS = [
  { title: 'Torque with the reach in mm',
    request: 'Torque in N·m of a 20 g mass 150 mm from a joint.', estimate: 'Hand estimate: about 0.03 N·m.',
    code: ['mass_kg = 0.020', 'reach_mm = 150', 'torque_nm = mass_kg * 9.81 * reach_mm', 'print(torque_nm)'],
    output: ['29.430000000000003'], verdict: 'Wrong answer', line: 3,
    why: 'The reach in millimeters is used where the formula needs meters, so the answer is 1000 times too large.' },
  { title: 'Torque with the reach converted',
    request: 'The same torque.', estimate: 'Hand estimate: about 0.03 N·m.',
    code: ['mass_kg = 0.020', 'reach_mm = 150', 'torque_nm = mass_kg * 9.81 * reach_mm / 1000',
      'print(round(torque_nm, 4))'],
    output: ['0.0294'], verdict: 'Correct', line: 0,
    why: 'Dividing by 1000 converts millimeters to meters, and the result matches the estimate.' },
  { title: 'Hand position with math.cos',
    request: 'Horizontal position in m of the end of a 0.10 m link at a shoulder angle of 30° above horizontal.',
    estimate: 'Hand estimate: 0.10 × cos 30° is about 0.087 m.',
    code: ['import math', 'shoulder_deg = 30', 'link_m = 0.10', 'hand_x_m = link_m * math.cos(shoulder_deg)',
      'print(round(hand_x_m, 4))'],
    output: ['0.0154'], verdict: 'Wrong answer', line: 4,
    why: 'math.cos expects radians, so 30 was treated as 30 radians. It needs math.radians(shoulder_deg).' },
  { title: 'Sine with math.sind',
    request: 'The sine of 30°, using the math module.', estimate: 'Hand value: 0.5.',
    code: ['import math', 'angle_deg = 30', 'print(math.sind(angle_deg))'],
    output: ["AttributeError: module 'math' has no attribute 'sind'. Did you mean: 'sin'?"], error: true,
    verdict: 'Error', line: 3,
    why: 'The math module has no function named sind, so the assistant invented it. The real form is ' +
      'math.sin(math.radians(angle_deg)).' },
  { title: 'Average of two readings',
    request: 'The average of two ruler readings, 150 mm and 152 mm.', estimate: 'Hand value: 151 mm.',
    code: ['a_mm = 150', 'b_mm = 152', 'average_mm = a_mm + b_mm / 2', 'print(average_mm)'],
    output: ['226.0'], verdict: 'Wrong answer', line: 3,
    why: 'Division runs before addition. It needs parentheses: (a_mm + b_mm) / 2.' },
  { title: 'Torque at four reaches',
    request: 'The torque for a 20 g mass at reaches of 50, 100, 150, and 200 mm.',
    estimate: 'Expect four lines of output.',
    code: ['mass_kg = 0.020', 'for reach_mm in range(50, 200, 50):',
      '    torque_nm = mass_kg * 9.81 * reach_mm / 1000', '    print(reach_mm, round(torque_nm, 4))'],
    output: ['50 0.0098', '100 0.0196', '150 0.0294'], verdict: 'Wrong answer', line: 2,
    why: 'The range stops before its stop value, so 200 is never reached. It needs range(50, 201, 50).' },
  { title: 'Area of a square',
    request: 'The area in mm² of a square with a 10 mm side.', estimate: 'Hand value: 100 mm².',
    code: ['side_mm = 10', 'area_mm2 = side_mm ^ 2', 'print(area_mm2)'],
    output: ['8'], verdict: 'Wrong answer', line: 2,
    why: 'The caret is not a power operator in Python. It needs side_mm ** 2.' },
  { title: 'Stress function in GPa',
    request: 'A function for stress in Pa from force in N and area in m², then the stress for 5000 N on ' +
      '3.14e-6 m² printed in GPa.', estimate: 'Hand estimate: about 1.6 GPa.',
    code: ['def stress_pa(force_n, area_m2):', '    """Return stress in Pa from force in N and area in m^2."""',
      '    return force_n / area_m2', '', 'stress_gpa = stress_pa(5000, 3.14e-6) / 1e9',
      'print(round(stress_gpa, 2))'],
    output: ['1.59'], verdict: 'Correct', line: 0,
    why: 'The arguments are in the right order and units, and 1.59 GPa matches the estimate.' },
  { title: 'Torque with distance_m',
    request: 'The torque of a 20 g mass at 150 mm from a joint.', estimate: 'Hand estimate: about 0.03 N·m.',
    code: ['mass_kg = 0.020', 'distance_mm = 150', 'torque_nm = mass_kg * 9.81 * distance_m', 'print(torque_nm)'],
    output: ["NameError: name 'distance_m' is not defined. Did you mean: 'distance_mm'?"], error: true,
    verdict: 'Error', line: 3,
    why: 'The program defines distance_mm but uses distance_m, a name that was never created.' }
];

let order = [];          // which program is shown at each position
let pos = 0;
let answers = [];        // { verdict, line } per position, first commit only
let pending = { verdict: null, line: 0 };
let finished = false;
let firstRun = true;     // the first run uses the fixed order; Try again shuffles
let message = '';
let resetScroll = false;

let verdictButtons = [];
let lineSelect, commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const v of VERDICTS) verdictButtons.push(makeButton(v, () => chooseVerdict(v)));
  lineSelect = createSelect();
  lineSelect.parent(document.querySelector('main'));
  lineSelect.attribute('aria-label', 'Faulty line number');
  lineSelect.style('font-size', '15px');
  lineSelect.style('height', '30px');
  lineSelect.changed(() => {
    pending.line = lineSelect.value() === NO_LINE ? 0 : Number(lineSelect.value().replace('Line ', ''));
    message = '';
    redraw();
  });
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next program', nextProgram);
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
  describe('A request to an AI assistant, a hand estimate, and a short Python program the assistant ' +
    'wrote, with numbered lines. Judge whether the program is correct, gives a wrong answer, or stops ' +
    'with an error, pick the faulty line, and press Commit to see the output. Nine programs in all.');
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
  text('AI Snippet Inspector', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawProgram();
}

// ---------- one program ----------

function drawProgram() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const p = PROGRAMS[order[pos]];
  const answer = answers[pos];

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Program ' + (pos + 1) + ' of ' + PROGRAMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Fully correct: ' + countCorrect() + ' of ' + PROGRAMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  // the request and hand estimate
  textSize(small);
  y = drawBox(['Request: ' + p.request, p.estimate], margin, y, w, 'white',
    'steelblue', lead) + 8;

  // the numbered code
  const size = narrow ? 13 : 15;
  y = drawCode(p.code, margin, y, w, size, answer ? p.line : 0, 'Code the assistant wrote') + 8;

  if (answer) {
    y = drawOutput(p, margin, y, w, size) + 8;
    const ok = isCorrect(pos);
    const chose = 'You chose: ' + answer.verdict + (answer.verdict !== 'Correct' ? ', line ' + answer.line : '') + '.';
    const msg = ok ? 'Correct: ' + (p.line ? p.verdict + ', at line ' + p.line : 'the program is correct') + '. ' + p.why
      : 'Not quite: this program is ' + p.verdict + (p.line ? ', at line ' + p.line : '') + '. ' + p.why;
    textSize(small);
    y = drawBox([chose, msg], margin, y, w, ok ? 'honeydew' : 'seashell', ok ? 'seagreen' : 'chocolate', lead);
  } else {
    textSize(small);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead + 1);
    textStyle(NORMAL);
    if (message) {
      y = drawBox([message], margin, y + 2, w, 'lightyellow', 'goldenrod', lead);
    } else {
      y = wrapText('Choose a verdict below. For Wrong answer or Error, also choose the faulty line. ' +
        'Then press Commit. One try per program.', margin, y, w, lead);
    }
  }
  contentBottom = y;
}

// Split a code line into rows of at most 'max' characters, breaking at a space when possible
function wrapCode(str, max) {
  const rows = [];
  let rest = str;
  let indent = '';
  while (rest.length > max - indent.length) {
    const room = max - indent.length;
    let cut = rest.lastIndexOf(' ', room);
    if (cut <= 0) cut = room;
    rows.push(indent + rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^ /, '');
    indent = '      ';   // continuation rows are indented
  }
  rows.push(indent + rest);
  return rows;
}

// The numbered code; the faulty line is marked once the program has been judged
function drawCode(code, x, y, w, size, faulty, caption) {
  const rowH = size + 6;
  push();
  textFont('monospace');
  textSize(size);
  const charW = textWidth('x'.repeat(40)) / 40;   // advance width of one character
  pop();
  const gutter = charW * 3 + 10;
  const max = Math.max(20, Math.floor((w - 18 - gutter) / charW));
  const rows = [];
  code.forEach((ln, i) => wrapCode(ln, max).forEach((r, k) => rows.push({ n: k === 0 ? i + 1 : 0, owner: i + 1, text: r })));
  const h = 24 + rows.length * rowH + 6;
  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();
  fill('dimgray');
  textSize(13);
  text(caption, x + 10, y + 6);
  let ry = y + 24;
  for (const r of rows) {
    const lineNo = r.n || null;
    const isFaulty = faulty > 0 && r.owner === faulty;
    if (isFaulty) {
      fill('mistyrose');
      stroke('indianred');
      rect(x + 3, ry - 2, w - 6, rowH, 3);
      noStroke();
    }
    push();
    textFont('monospace');
    textSize(size);
    fill('dimgray');
    if (lineNo) text(String(lineNo).padStart(2, ' '), x + 8, ry + 1);
    fill('black');
    text(r.text, x + 8 + gutter, ry + 1);
    pop();
    ry += rowH;
  }
  return y + h;
}

// What the program printed, revealed after the commit
function drawOutput(p, x, y, w, size) {
  const rowH = size + 6;
  push();
  textFont('monospace');
  textSize(size);
  const charW = textWidth('x'.repeat(40)) / 40;   // advance width of one character
  pop();
  const max = Math.max(20, Math.floor((w - 24) / charW));
  const rows = [];
  p.output.forEach(o => wrapCode(o, max).forEach(r => rows.push(r.trim())));
  textSize(13);
  const caption = p.error
    ? 'Output: Python 3.11 stops. The last line of its traceback, which names line ' + p.line + ':'
    : 'Output when it runs:';
  const capRows = splitLines(caption, w - 20);
  const h = 8 + capRows.length * 17 + rows.length * rowH + 6;
  fill('white');
  stroke(p.error ? 'indianred' : 'lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();
  fill('dimgray');
  let ry = wrapText(caption, x + 10, y + 6, w - 20, 17) + 2;
  push();
  textFont('monospace');
  textSize(size);
  fill(p.error ? 'firebrick' : 'darkblue');
  for (const r of rows) {
    text(r, x + 12, ry);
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
  text('Scroll the summary to see more.', 10, drawHeight + 58);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function isCorrect(i) {
  const a = answers[i];
  const p = PROGRAMS[order[i]];
  if (!a || a.verdict !== p.verdict) return false;
  return p.verdict === 'Correct' || a.line === p.line;
}

function countCorrect() {
  return PROGRAMS.filter((p, i) => isCorrect(i)).length;
}

function chooseVerdict(v) {
  if (finished || answers[pos]) return;
  pending.verdict = v;
  message = '';
  refresh();
}

function commit() {
  if (finished || answers[pos]) return;
  if (!pending.verdict) {
    message = 'Choose a verdict first: Correct, Wrong answer, or Error.';
  } else if (pending.verdict !== 'Correct' && !pending.line) {
    message = 'Choose the faulty line number, then press Commit.';
  } else {
    answers[pos] = { verdict: pending.verdict, line: pending.verdict === 'Correct' ? 0 : pending.line };
    message = '';
  }
  refresh();
}

function nextProgram() {
  if (pos < PROGRAMS.length - 1) {
    pos++;
    pending = { verdict: null, line: 0 };
    fillLineSelect();
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  refresh();
}

function restart() {
  order = PROGRAMS.map((p, i) => i);
  if (!firstRun) order = shuffle(order);   // a new order for each try after the first
  firstRun = false;
  pos = 0;
  answers = [];
  pending = { verdict: null, line: 0 };
  finished = false;
  message = '';
  fillLineSelect();
  refresh();
}

function fillLineSelect() {
  lineSelect.html('');
  lineSelect.option(NO_LINE);
  PROGRAMS[order[pos]].code.forEach((ln, i) => lineSelect.option('Line ' + (i + 1)));
  lineSelect.selected(NO_LINE);
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Fully correct: ' + score + ' of ' + PROGRAMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You judged each program against its request and estimate.</p>';
  } else {
    content += '<p><b>Re-read the programs you missed and try again.</b> Mastery is ' + MASTERY + ' of ' +
      PROGRAMS.length + '. For each line, ask what unit each variable holds, whether each function exists ' +
      'and takes the unit given, and whether the result matches the hand estimate.</p>';
  }
  const missed = order.map((pi, i) => [PROGRAMS[pi], i]).filter(([p, i]) => !isCorrect(i)).map(([p, i]) => {
    const a = answers[i];
    return '<li><b>Program ' + (i + 1) + ' (' + p.title + '):</b> you chose ' + a.verdict +
      (a.verdict !== 'Correct' ? ', line ' + a.line : '') + '.<br>It is <b>' + p.verdict +
      (p.line ? ', at line ' + p.line : '') + '</b>. ' + escapeHtml(p.why) + '</li>';
  }).join('');
  if (missed) content += '<p><b>Programs you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">The key: 2 Correct, 5 Wrong answer, and 2 Error. Every output ' +
    'was produced by running the program in Python 3.11.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[pos] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  verdictButtons.forEach((button, k) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const v = VERDICTS[k];
    const chosen = answered ? answers[pos].verdict === v : pending.verdict === v;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    button.style('color', chosen ? 'black' : '');
  });
  show(lineSelect, !finished);
  const lineOff = answered || pending.verdict === 'Correct';
  if (lineOff) lineSelect.attribute('disabled', ''); else lineSelect.removeAttribute('disabled');
  if (pending.verdict === 'Correct' && !answered) {
    lineSelect.selected(NO_LINE);
    pending.line = 0;
  }
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(pos < PROGRAMS.length - 1 ? 'Next program' : 'Show summary');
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
  if (finished) {
    retryButton.position(10, y);
  } else {
    flowElements(verdictButtons.concat([lineSelect, answers[pos] ? nextButton : commitButton]), 10, y);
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
    cx += w + 8;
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
