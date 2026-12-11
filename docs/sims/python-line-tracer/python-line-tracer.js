// Python Line Tracer - p5.js MicroSim
// CANVAS_HEIGHT: 620
// Learning objective: execute two short Python programs by hand, line by line,
// typing the value each assignment stores and the numbers each print shows.

let canvasWidth = 400;
let drawHeight = 570;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 13;

// Every stored value and printed line below was produced by running the
// program in Python 3.11. 'store' is the value as Python shows it (its repr).
const PROGRAMS = [
  {
    name: 'A',
    note: "The chapter's worked example: a 0.020 kg mass at 0.150 m, with g = 9.81 m/s².",
    lines: [
      { code: 'mass_kg = 0.020', target: 'mass_kg', store: '0.02', values: [0.02],
        prompt: 'Value stored in mass_kg?', why: 'The right side is the number 0.020.' },
      { code: 'distance_m = 0.150', target: 'distance_m', store: '0.15', values: [0.15],
        prompt: 'Value stored in distance_m?', why: 'The right side is the number 0.150.' },
      { code: 'weight_n = mass_kg * 9.81', target: 'weight_n', store: '0.1962', values: [0.1962],
        prompt: 'Value stored in weight_n?', why: '0.020 times 9.81 is 0.1962 N.' },
      { code: 'torque_nm = weight_n * distance_m', target: 'torque_nm', store: '0.02943', values: [0.02943],
        prompt: 'Value stored in torque_nm?', why: '0.1962 times 0.150 is 0.02943 N·m.' },
      { code: 'distance_m = distance_m * 2', target: 'distance_m', store: '0.3', values: [0.3],
        prompt: 'New value of distance_m?',
        why: 'The right side is worked out first with the old 0.15, then stored back under the same name.' },
      { code: 'double_torque_nm = weight_n * distance_m', target: 'double_torque_nm', store: '0.05886',
        values: [0.05886], prompt: 'Value stored in double_torque_nm?',
        why: '0.1962 times the new 0.3 is 0.05886 N·m.' },
      { code: 'print(torque_nm, double_torque_nm)', output: '0.02943 0.05886', values: [0.02943, 0.05886],
        shown: '0.02943 and 0.05886', prompt: 'Two numbers shown, typed in order (one per box).',
        why: 'torque_nm was calculated before distance_m changed, so it keeps its old value.' }
    ]
  },
  {
    name: 'B',
    note: 'Illustrative ruler readings in millimeters, added up and averaged.',
    lines: [
      { code: 'total_mm = 0', target: 'total_mm', store: '0', values: [0],
        prompt: 'Value stored in total_mm?', why: 'The right side is the number 0.' },
      { code: 'reading_mm = 150', target: 'reading_mm', store: '150', values: [150],
        prompt: 'Value stored in reading_mm?', why: 'The right side is the number 150.' },
      { code: 'total_mm = total_mm + reading_mm', target: 'total_mm', store: '150', values: [150],
        prompt: 'New value of total_mm?', why: '0 plus 150, stored back under total_mm.' },
      { code: 'reading_mm = 152', target: 'reading_mm', store: '152', values: [152],
        prompt: 'New value of reading_mm?', why: 'The name now points to 152.' },
      { code: 'total_mm = total_mm + reading_mm', target: 'total_mm', store: '302', values: [302],
        prompt: 'New value of total_mm?', why: '150 plus 152, stored back under total_mm.' },
      { code: 'count = 2', target: 'count', store: '2', values: [2],
        prompt: 'Value stored in count?', why: 'The right side is the number 2.' },
      { code: 'average_mm = total_mm / count', target: 'average_mm', store: '151.0', values: [151],
        prompt: 'Value stored in average_mm?', why: '302 divided by 2 is 151.0.' },
      { code: 'print(average_mm)', output: '151.0', values: [151], shown: '151.0',
        prompt: 'Number shown?', why: 'Print shows the stored value 151.0 and changes nothing.' }
    ]
  }
];

// Flatten into 15 prompts in fixed order
const STEPS = [];
PROGRAMS.forEach((p, pi) => p.lines.forEach((ln, li) => STEPS.push({ p: pi, l: li })));

let step = 0;
let answers = [];        // { entries: [numbers], ok: bool } per step, first try only
let finished = false;
let message = '';
let resetScroll = false;

let input1, input2, checkButton, nextButton, retryButton, summaryPanel;
let controlLabel = { text: 'Your value:', x: 10 };

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  input1 = makeInput('Your value');
  input2 = makeInput('Second number shown');
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next line', nextStep);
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
  describe('A Python program is shown with numbered lines and the next line to run marked. Beside it ' +
    'is a table of variable names and their current values, which starts empty. For each line, type ' +
    'the value it will store or the numbers it will print, then press Check to run the line. Two ' +
    'programs, 15 lines in all.');
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 8px');
  button.style('white-space', 'nowrap');
  button.mouseClicked(action);
  return button;
}

function makeInput(ariaLabel) {
  const input = createInput('');
  input.parent(document.querySelector('main'));
  input.attribute('aria-label', ariaLabel);
  input.attribute('inputmode', 'decimal');
  input.attribute('autocomplete', 'off');
  input.size(80);
  input.style('font-size', '15px');
  input.style('height', '24px');
  input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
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
  text('Python Line Tracer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawTracer();
  drawControlLabel();
}

// ---------- the program, the variables, and the question ----------

function drawTracer() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 600;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const st = STEPS[step];
  const prog = PROGRAMS[st.p];
  const answered = answers[step] !== undefined;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Program ' + prog.name + ':  line ' + (st.l + 1) + ' of ' + prog.lines.length +
    (answered ? ' (ran)' : ''), margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + STEPS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 22;
  textSize(14);
  fill('dimgray');
  y = wrapText(prog.note, margin, y, w, 18) + 6;

  // lines that have run: all before this one, plus this one once it is checked
  const ranCount = st.l + (answered ? 1 : 0);
  const vars = variableTable(prog, ranCount);
  const output = prog.lines.slice(0, ranCount).filter(ln => ln.output).map(ln => ln.output);

  const codeSize = fitCodeSize(prog, narrow ? w : w * 0.64);
  const codeW = narrow ? w : codeBlockWidth(prog, codeSize);
  const codeBottom = drawCode(prog, st.l, answered, output, margin, y, codeW, codeSize);
  let below;
  if (narrow) {
    below = drawVariables(vars, margin, codeBottom + 8, w, codeSize) + 10;
  } else {
    const tx = margin + codeW + 12;
    const tableBottom = drawVariables(vars, tx, y, canvasWidth - margin - tx, codeSize);
    below = Math.max(codeBottom, tableBottom) + 12;
  }

  const line = prog.lines[st.l];
  textSize(small);
  if (answered) {
    const ok = answers[step].ok;
    const value = line.shown || line.store;
    let msg = ok ? 'Correct: ' + value + '. ' + line.why : 'Not quite: the value is ' + value + '. ' + line.why;
    const a = answers[step].entries;
    if (!ok && line.output && a.length === 2 && near(a[0], 0.05886)) {
      msg += ' A stored variable does not update itself when a variable it came from changes.';
    }
    below = drawBox(msg, margin, below, w, ok ? 'honeydew' : 'seashell', ok ? 'seagreen' : 'chocolate', lead);
  } else {
    textStyle(BOLD);
    fill('black');
    const verb = line.output ? 'show' : 'store';
    below = wrapText('What will line ' + (st.l + 1) + ' ' + verb + '?', margin, below, w, lead + 2);
    textStyle(NORMAL);
    const hint = message ? '' : ' Type it below and press Check. One try per line.';
    below = wrapText(line.prompt + hint, margin, below, w, lead) + 4;
    if (message) below = drawBox(message, margin, below, w, 'lightyellow', 'goldenrod', lead);
  }
  contentBottom = below;
}

// Values of each variable after the first 'count' lines have run, with the line that changed last
function variableTable(prog, count) {
  const rows = [];
  let changed = null;
  for (let i = 0; i < count; i++) {
    const ln = prog.lines[i];
    if (!ln.target) { changed = null; continue; }
    let row = rows.find(r => r.name === ln.target);
    if (row) {
      row.was = row.value;
      row.value = ln.store;
    } else {
      row = { name: ln.target, value: ln.store, was: null };
      rows.push(row);
    }
    changed = row;
  }
  // only the row changed by the most recent line keeps its "was" note
  rows.forEach(r => { r.changed = r === changed; if (!r.changed) r.was = null; });
  return rows;
}

function longestCode(prog) {
  return prog.lines.reduce((m, ln) => Math.max(m, ln.code.length), 0);
}

// Largest monospace size from 15 down to 11 that fits the longest line in the width
function fitCodeSize(prog, width) {
  push();
  textFont('monospace');
  let size = 15;
  for (; size > 11; size--) {
    textSize(size);
    if (textWidth('x'.repeat(longestCode(prog))) + gutterWidth(size) + 16 <= width) break;
  }
  pop();
  return size;
}

function gutterWidth(size) {
  return size * 2.6;
}

function codeBlockWidth(prog, size) {
  push();
  textFont('monospace');
  textSize(size);
  const wCode = textWidth('x'.repeat(longestCode(prog))) + gutterWidth(size) + 18;
  pop();
  return Math.max(wCode, 260);
}

// The numbered code with the next line marked, and the shell output under it
function drawCode(prog, current, answered, output, x, y, w, size) {
  const rowH = size + 6;
  const n = prog.lines.length;
  const outRows = Math.max(output.length, 1);
  const h = 8 + n * rowH + 6 + 20 + outRows * rowH + 6;
  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();

  let ry = y + 8;
  const gx = x + 6;
  const cx = x + 6 + gutterWidth(size);
  for (let i = 0; i < n; i++) {
    if (i === current) {
      fill(answered ? 'lightcyan' : 'lightyellow');
      stroke(answered ? 'cadetblue' : 'goldenrod');
      rect(x + 3, ry - 2, w - 6, rowH, 3);
      noStroke();
    }
    push();
    textFont('monospace');
    textSize(size);
    fill(i === current ? 'black' : 'dimgray');
    text((i === current && !answered ? '▶' : ' ') + String(i + 1).padStart(2, ' '), gx, ry + 1);
    fill('black');
    text(prog.lines[i].code, cx, ry + 1);
    pop();
    ry += rowH;
  }

  // shell output
  ry += 4;
  stroke('gainsboro');
  line(x + 8, ry, x + w - 8, ry);
  noStroke();
  fill('black');
  textSize(14);
  textStyle(BOLD);
  text('Shell output', x + 10, ry + 3);
  textStyle(NORMAL);
  ry += 20;
  push();
  textFont('monospace');
  textSize(size);
  if (output.length === 0) {
    fill('dimgray');
    text('(nothing printed yet)', cx, ry + 1);
  } else {
    fill('black');
    output.forEach((o, k) => text(o, cx, ry + 1 + k * rowH));
  }
  pop();
  return y + h;
}

// The variable table: names and current values; the row the last line changed is highlighted
function drawVariables(vars, x, y, w, size) {
  const rowH = size + 6;
  const rows = Math.max(vars.length, 1);
  const h = 26 + rows * rowH + 6;
  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();
  fill('black');
  textSize(14);
  textStyle(BOLD);
  const title = 'Variables (name and current value)';
  text(textWidth(title) <= w - 20 ? title : 'Variables', x + 10, y + 6);
  textStyle(NORMAL);

  push();
  textFont('monospace');
  textSize(size);
  const nameW = vars.reduce((m, r) => Math.max(m, textWidth(r.name)), textWidth('Name'));
  pop();
  const vx = x + 12 + nameW + 14;
  let ry = y + 26;
  if (vars.length === 0) {
    textSize(14);
    fill('dimgray');
    text('(empty: no line has run)', x + 12, ry + 1);
  }
  for (const r of vars) {
    if (r.changed) {
      fill('lightyellow');
      stroke('goldenrod');
      rect(x + 4, ry - 2, w - 8, rowH, 3);
      noStroke();
    }
    push();
    textFont('monospace');
    textSize(size);
    fill('black');
    text(r.name, x + 12, ry + 1);
    text(r.value, vx, ry + 1);
    const valueW = textWidth(r.value);
    pop();
    if (r.was !== null) {
      textSize(13);
      fill('dimgray');
      const note = 'was ' + r.was;
      if (vx + valueW + 10 + textWidth(note) <= x + w - 8) text(note, vx + valueW + 10, ry + 2);
    }
    ry += rowH;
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
  text('Scroll the summary to see more.', 120, drawHeight + 25);
  textAlign(LEFT, TOP);
}

function drawControlLabel() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text(controlLabel.text, controlLabel.x, drawHeight + 25);
  textAlign(LEFT, TOP);
}

// ---------- checking ----------

function near(entry, correct) {
  if (correct === 0) return entry === 0;
  return Math.abs(entry - correct) <= 0.01 * Math.abs(correct) + 1e-12;
}

function countCorrect() {
  return answers.filter(a => a && a.ok).length;
}

function readNumber(input) {
  const raw = String(input.value()).trim().replace(',', '.');
  if (raw === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(raw)) return null;
  return Number(raw);
}

function check() {
  if (finished || answers[step] !== undefined) return;
  const line = currentLine();
  const two = line.values.length === 2;
  const a = readNumber(input1);
  const b = two ? readNumber(input2) : 0;
  if (a === null || b === null) {
    message = two ? 'Type a number in each box, such as 0.02, then press Check.'
      : 'Type a number, such as 0.02 or 150, then press Check.';
    redraw();
    return;
  }
  const entries = two ? [a, b] : [a];
  const ok = entries.every((e, k) => near(e, line.values[k]));
  answers[step] = { entries: entries, ok: ok };
  message = '';
  refresh();
}

function currentLine() {
  const st = STEPS[step];
  return PROGRAMS[st.p].lines[st.l];
}

function nextStep() {
  if (step < STEPS.length - 1) {
    step++;
    input1.value('');
    input2.value('');
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  refresh();
  if (!finished) input1.elt.focus({ preventScroll: true });
}

function restart() {
  step = 0;
  answers = [];
  finished = false;
  message = '';
  input1.value('');
  input2.value('');
  refresh();
}

function fmt(x) {
  return String(Number(x.toPrecision(6)));
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + STEPS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You ran both programs the way Python does: the right side ' +
      'first, then the store.</p>';
  } else {
    content += '<p><b>Trace the lines you missed and try again.</b> Mastery is ' + MASTERY + ' of ' +
      STEPS.length + '. Read each <code>=</code> as an arrow pointing left: work out the right side ' +
      'with the current values, then store it under the name on the left.</p>';
  }
  const missed = STEPS.map((st, i) => [st, i]).filter(([st, i]) => !answers[i].ok).map(([st, i]) => {
    const prog = PROGRAMS[st.p];
    const ln = prog.lines[st.l];
    return '<li><b>Program ' + prog.name + ', line ' + (st.l + 1) + ':</b> <code>' + ln.code + '</code><br>' +
      'You typed ' + answers[i].entries.map(fmt).join(' and ') + '. Correct: <b>' + (ln.shown || ln.store) +
      '</b>. ' + ln.why + '</li>';
  }).join('');
  if (missed) content += '<p><b>Lines you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">Every value was produced by running the programs in Python 3. ' +
    'Program B uses illustrative ruler readings.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[step] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  const two = !finished && currentLine().values.length === 2;
  show(input1, !finished);
  show(input2, two);
  for (const input of [input1, input2]) {
    if (answered) input.attribute('disabled', ''); else input.removeAttribute('disabled');
  }
  input1.attribute('aria-label', two ? 'First number shown' : 'Your value');
  controlLabel.text = two ? (canvasWidth < 520 ? 'Shown:' : 'Numbers shown:') : 'Your value:';
  show(checkButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(step === STEPS.length - 1 ? 'Show summary'
    : (STEPS[step + 1].p !== STEPS[step].p ? 'Start Program B' : 'Next line'));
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
  textSize(15);
  controlLabel.x = 10;
  const inputW = canvasWidth < 520 ? 66 : 80;
  input1.size(inputW);
  input2.size(inputW);
  let x = controlLabel.x + textWidth(controlLabel.text) + 8;
  input1.position(x, y + 2);
  x += input1.elt.offsetWidth + 8;
  input2.position(x, y + 2);
  if (input2.elt.style.display !== 'none') x += input2.elt.offsetWidth + 8;
  checkButton.position(x + 2, y);
  nextButton.position(x + 2, y);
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
