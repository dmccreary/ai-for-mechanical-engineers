// Error Kind Sorter - p5.js MicroSim
// CANVAS_HEIGHT: 500
// Learning objective: classify each of 9 short Python programs as a syntax
// error, a runtime error, or a logic error, given the program, what Python
// printed, and what the programmer expected.

let canvasWidth = 400;
let drawHeight = 450;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 7;
const QUESTION = 'Which kind of error is this?';
const KINDS = ['Syntax', 'Runtime', 'Logic'];

// Every output below is exactly what Python 3.11 printed for the program,
// with the folder removed from the file path. Other versions word some
// messages differently.
const ITEMS = [
  { file: 'reach_check.py',
    code: ['reach_mm = 180', 'if reach_mm > 200', '    print("Too far")'],
    output: ['  File "reach_check.py", line 2', '    if reach_mm > 200', '                     ^',
      "SyntaxError: expected ':'"],
    expected: '"Too far" only if the reach is above 200 mm.',
    kind: 'Syntax', why: 'Python found the missing colon before running any line.' },
  { file: 'torque_print.py',
    code: ['torque_nm = 0.02943', 'print(torque_Nm)'],
    output: ['Traceback (most recent call last):', '  File "torque_print.py", line 2, in <module>',
      '    print(torque_Nm)', '          ^^^^^^^^^',
      "NameError: name 'torque_Nm' is not defined. Did you mean: 'torque_nm'?"],
    expected: 'The torque printed.',
    kind: 'Runtime',
    why: 'The grammar was fine, and Python stopped on the line that used a name that does not exist.' },
  { file: 'angles.py',
    code: ['for angle_deg in range(0, 90, 30):', '    print(angle_deg)'],
    output: ['0', '30', '60'],
    expected: 'Four lines: 0, 30, 60, and 90.',
    kind: 'Logic',
    why: 'No message appeared, and the loop stopped before 90 because range excludes its stop value.' },
  { file: 'done.py',
    code: ['print "Done"'],
    output: ['  File "done.py", line 1', '    print "Done"', '    ^^^^^^^^^^^^',
      "SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?"],
    expected: 'The word Done printed.',
    kind: 'Syntax', why: 'Python 3 requires parentheses, and Python refused before running.' },
  { file: 'reach_convert.py',
    code: ['reach_m = float("150 mm") / 1000', 'print(reach_m)'],
    output: ['Traceback (most recent call last):', '  File "reach_convert.py", line 1, in <module>',
      '    reach_m = float("150 mm") / 1000', '              ^^^^^^^^^^^^^^^',
      "ValueError: could not convert string to float: '150 mm'"],
    expected: '0.15',
    kind: 'Runtime',
    why: 'The syntax was fine, and the text "150 mm" cannot be turned into a number while the program runs.' },
  { file: 'speed.py',
    code: ['distance_mm = 400', 'time_s = 0.2', 'speed_mps = distance_mm / time_s', 'print(speed_mps)'],
    output: ['2000.0'],
    expected: 'About 2 m/s (0.4 m in 0.2 s). The values 400 mm and 0.2 s are illustrative.',
    kind: 'Logic',
    why: 'No message appeared, and the answer is 1000 times too big because millimeters were divided by ' +
      'seconds but the name says m/s.' },
  { file: 'links.py',
    code: ['link_lengths_m = [0.10, 0.10', 'print(link_lengths_m)'],
    output: ['  File "links.py", line 1', '    link_lengths_m = [0.10, 0.10', '                     ^',
      "SyntaxError: '[' was never closed"],
    expected: 'The two lengths printed.',
    kind: 'Syntax', why: 'Python found the unclosed bracket before running any line.' },
  { file: 'link_index.py',
    code: ['link_lengths_m = [0.10, 0.10]', 'print(link_lengths_m[2])'],
    output: ['Traceback (most recent call last):', '  File "link_index.py", line 2, in <module>',
      '    print(link_lengths_m[2])', '          ~~~~~~~~~~~~~~^^^', 'IndexError: list index out of range'],
    expected: 'The second link length.',
    kind: 'Runtime',
    why: 'The list has items 0 and 1 only, and the failure happens when the line runs.' },
  { file: 'pin_area.py',
    code: ['import math', '', 'def pin_area_m2(diameter_mm):', '    diameter_m = diameter_mm / 1000',
      '    return math.pi * diameter_m ** 2', '', 'print(pin_area_m2(2.0))'],
    output: ['1.2566370614359172e-05'],
    expected: 'About 3.14e-06 m², the area of a 2 mm pin from Chapter 1.',
    kind: 'Logic',
    why: 'No message appeared, and the area is four times too big because the diameter was squared ' +
      'instead of the radius.' }
];

let index = 0;
let answers = [];        // first commit only, one per item
let pending = null;      // the kind chosen but not yet committed
let finished = false;
let message = '';
let resetScroll = false; // scroll a newly filled summary to the top once it is visible

let kindButtons = [];
let commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const k of KINDS) kindButtons.push(makeButton(k, () => chooseKind(k)));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next item', nextItem);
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
  describe('A short Python program, what Python 3.11 printed when it ran, and what the programmer ' +
    'expected. Classify the problem as a syntax error, a runtime error, or a logic error, then press ' +
    'Commit to see the reason. Nine programs in all.', LABEL);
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
  text('Error Kind Sorter', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawItem();
}

// ---------- one item ----------

function drawItem() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const codeSize = narrow ? 13 : 14;
  const it = ITEMS[index];
  const answer = answers[index];

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Item ' + (index + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  y = drawMono(it.code, margin, y, w, codeSize, 'Program (' + it.file + ')', 'white', 'lightsteelblue',
    'black', true) + 6;
  y = drawMono(it.output, margin, y, w, codeSize, 'What Python 3.11 printed', 'whitesmoke', 'darkgray',
    'darkblue', false) + 6;
  textSize(small);
  y = drawBox(['The programmer expected: ' + it.expected], margin, y, w, 'white', 'steelblue', lead) + 8;

  if (answer) {
    const ok = answer === it.kind;
    const msg = ok ? 'Correct: ' + it.kind + '. ' + it.why
      : 'Not quite: this is a ' + it.kind.toLowerCase() + ' error. ' + it.why;
    textSize(small);
    y = drawBox(['You chose: ' + answer + '.', msg], margin, y, w, ok ? 'honeydew' : 'seashell',
      ok ? 'seagreen' : 'chocolate', lead);
  } else {
    textSize(small);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead + 1);
    textStyle(NORMAL);
    if (message) {
      y = drawBox([message], margin, y + 2, w, 'lightyellow', 'goldenrod', lead);
    } else {
      y = wrapText('Choose Syntax, Runtime, or Logic below, then press Commit. One try per item.',
        margin, y, w, lead);
    }
  }
  contentBottom = y;
}

// Split a code line into rows of at most 'max' characters, breaking at a space when possible.
// Leading spaces are kept, so caret lines stay under the code they point at.
function wrapCode(str, max) {
  const rows = [];
  let rest = str;
  let indent = '';
  while (rest.length > max - indent.length) {
    const room = max - indent.length;
    let cut = rest.lastIndexOf(' ', room);
    if (cut <= rest.search(/\S/)) cut = room;
    rows.push(indent + rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^ /, '');
    indent = '    ';   // continuation rows are indented
  }
  rows.push(indent + rest);
  return rows;
}

// A box of monospace lines with a caption; line numbers when 'numbered'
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
  const h = 22 + rows.length * rowH + 4;
  fill(background);
  stroke(border);
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('dimgray');
  textSize(13);
  text(caption, x + 10, y + 5);
  let ry = y + 22;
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
  text('Scroll the summary to see more.', x, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function countCorrect() {
  return ITEMS.filter((it, i) => answers[i] === it.kind).length;
}

function chooseKind(k) {
  if (finished || answers[index]) return;
  pending = k;
  message = '';
  refresh();
}

function commit() {
  if (finished || answers[index]) return;
  if (!pending) {
    message = 'Choose a kind first: Syntax, Runtime, or Logic.';
  } else {
    answers[index] = pending;
    message = '';
  }
  refresh();
}

function nextItem() {
  if (index < ITEMS.length - 1) {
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
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + ITEMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You sorted each program by when, and how loudly, its ' +
      'problem showed up.</p>';
  } else {
    content += '<p><b>Re-read the items you missed and try again.</b> Mastery is ' + MASTERY + ' of ' +
      ITEMS.length + '. Ask two questions: did Python print a message, and did the program print the ' +
      'number the programmer expected?</p>';
  }
  content += '<ul><li><b>Syntax:</b> found before any line runs. Python prints the line and points at it ' +
    'with ^, with no "Traceback" line.</li><li><b>Runtime:</b> found while the program runs. Python prints a ' +
    'traceback that ends with the exception name.</li><li><b>Logic:</b> found only if you check the ' +
    'answer. The program runs to the end and prints a wrong result.</li></ul>';
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => answers[i] !== it.kind)
    .map(([it, i]) => '<li><b>Item ' + (i + 1) + ' (' + it.file + '):</b> you chose ' + answers[i] +
      '.<br>It is a <b>' + it.kind.toLowerCase() + ' error</b>. ' + escapeHtml(it.why) + '</li>').join('');
  if (missed) content += '<p><b>Items you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">The key has three of each kind. Every output is what Python 3.11 ' +
    'printed; other versions word some messages differently.</p>';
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
  kindButtons.forEach((button, k) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered ? answers[index] === KINDS[k] : pending === KINDS[k];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    button.style('color', chosen ? 'black' : '');
  });
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < ITEMS.length - 1 ? 'Next item' : 'Show summary');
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
    flowElements(kindButtons.concat([answers[index] ? nextButton : commitButton]), 10, y);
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
