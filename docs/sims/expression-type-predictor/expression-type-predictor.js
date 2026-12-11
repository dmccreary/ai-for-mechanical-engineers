// Expression Type Predictor - p5.js MicroSim
// CANVAS_HEIGHT: 490
// Learning objective: infer the value and the data type that Python produces
// for each of 12 expressions, choosing one of four listed results.

let canvasWidth = 400;
let drawHeight = 370;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 10;
const QUESTION = 'What value and type does Python give?';

// Each result is [value as the Python shell shows it, type name].
// Every correct value and every type(...) line was produced by Python 3.11.
// A wrong option is what one misconception predicts; strings carry quotes,
// as the shell shows them, and a float always shows a decimal point.
const ITEMS = [
  { expr: '7 / 2', right: ['3.5', 'float'],
    wrong: [['3', 'int'], ["'3.5'", 'str'], ['4.0', 'float']],
    why: 'The / operator always gives a float.' },
  { expr: '7 // 2', right: ['3', 'int'],
    wrong: [['3.5', 'float'], ['4', 'int'], ['3.0', 'float']],
    why: 'The // operator drops the fraction and keeps a whole number.' },
  { expr: '7 % 2', right: ['1', 'int'],
    wrong: [['0', 'int'], ['3', 'int'], ['1.0', 'float']],
    why: 'The % operator gives the remainder, and 7 = 3 × 2 + 1.' },
  { expr: '2 ** 3', right: ['8', 'int'],
    wrong: [['6', 'int'], ['9', 'int'], ['8.0', 'float']],
    why: 'The ** operator raises to a power.' },
  { expr: '2 ^ 3', right: ['1', 'int'],
    wrong: [['8', 'int'], ['9', 'int'], ['1.5', 'float']],
    why: 'The ^ operator is not a power. It is a bit-level operation.' },
  { expr: '150 + 152 / 2', right: ['226.0', 'float'],
    wrong: [['151.0', 'float'], ['226', 'int'], ['76.0', 'float']],
    why: 'Division runs before addition: 152 / 2 = 76.0, and 150 + 76.0 = 226.0.' },
  { expr: '(150 + 152) / 2', right: ['151.0', 'float'],
    wrong: [['226.0', 'float'], ['151', 'int'], ['76.0', 'float']],
    why: 'Parentheses run first: 302 / 2 = 151.0.' },
  { expr: '"150" * 2', right: ["'150150'", 'str'],
    wrong: [['300', 'int'], ["'300'", 'str'], ["'1502'", 'str']],
    why: 'Multiplying text by a whole number repeats it.' },
  { expr: 'float("150")', right: ['150.0', 'float'],
    wrong: [['150', 'int'], ["'150.0'", 'str'], ['300.0', 'float']],
    why: 'float(...) converts text to a floating-point number.' },
  { expr: '5 > 3', right: ['True', 'bool'],
    wrong: [['1', 'int'], ["'True'", 'str'], ['False', 'bool']],
    why: 'A comparison gives a boolean.' },
  { expr: '8 / 2', right: ['4.0', 'float'],
    wrong: [['4', 'int'], ["'4.0'", 'str'], ['2.0', 'float']],
    why: 'Even when the result is whole, / gives a float.' },
  { expr: '0.1 + 0.2 == 0.3', right: ['False', 'bool'],
    wrong: [['True', 'bool'], ['0.30000000000000004', 'float'], ['0.3', 'float']],
    why: 'Floats cannot store 0.1 and 0.2 exactly, so the sum is 0.30000000000000004, not 0.3.' }
];

let index = 0;
let order = [];          // shuffled option order per item, fixed for one run
let answers = [];        // chosen option (index into the item's options) per item, first try only
let finished = false;
let resetScroll = false;
let practiceRun = -1;    // which expression the practice shell last ran

let optionButtons = [];
let nextButton, retryButton, practiceSelect, runButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (let k = 0; k < 4; k++) optionButtons.push(makeButton('option', () => choose(k)));
  nextButton = makeButton('Next expression', nextItem);
  retryButton = makeButton('Try again', restart);
  practiceSelect = createSelect();
  practiceSelect.parent(document.querySelector('main'));
  ITEMS.forEach((it, i) => practiceSelect.option((i + 1) + ':  ' + it.expr, String(i)));
  practiceSelect.attribute('aria-label', 'Expression to run in the practice shell');
  practiceSelect.style('font-size', '15px');
  practiceSelect.style('height', '30px');
  practiceSelect.changed(() => { practiceRun = -1; redraw(); });
  runButton = makeButton('Run', runPractice);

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
  describe('A Python expression such as 7 / 2 is shown as it would be typed in the Python shell. ' +
    'Choose which of four results, each a value and a data type, Python gives. The shell then shows ' +
    'the value and the output of type(...). Twelve expressions in all.');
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
  text('Expression Type Predictor', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawPractice();
    drawScrollHint();
    return;
  }
  drawItem();
}

// ---------- one expression ----------

function drawItem() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const item = ITEMS[index];
  const choice = answers[index];
  const answered = choice !== undefined;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Expression ' + (index + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 26;
  y = wrapText(QUESTION, margin, y, w, 20) + 6;
  textStyle(NORMAL);

  // the shell: the expression, and after the choice, what Python prints
  const lines = [['>>> ', item.expr]];
  if (answered) {
    lines.push(['', item.right[0]]);
    lines.push(['>>> ', 'type(' + item.expr + ')']);
    lines.push(['', "<class '" + item.right[1] + "'>"]);
  } else {
    lines.push(['', '?']);
  }
  y = drawShell(lines, margin, y, w, narrow ? 17 : 20, answered ? 'Python shell (it ran)' : 'Python shell') + 10;

  textSize(small);
  if (answered) {
    const ok = isCorrect(index);
    const result = item.right[0] + ', ' + item.right[1];
    const msg = ok ? 'Correct: ' + result + '. ' + item.why
      : 'Not quite: Python gives ' + result + '. ' + item.why;
    y = drawBox(msg, margin, y, w, ok ? 'honeydew' : 'seashell', ok ? 'seagreen' : 'chocolate', lead) + 8;
  } else {
    fill('black');
    y = wrapText('Choose one of the four results below. Each shows a value and its type. ' +
      'You get one try per expression.', margin, y, w, lead) + 6;
  }
  fill('dimgray');
  textSize(14);
  y = wrapText('Types: int is a whole number, float has a decimal point, str is text in quotes, ' +
    'bool is True or False.', margin, y, w, 18);
  contentBottom = y;
}

// Draw shell lines (prompt in gray, code in black) in a monospace face; return the y below the box
function drawShell(lines, x, y, w, size, caption) {
  const rowH = size + 8;
  const h = 26 + lines.length * rowH + 6;
  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();
  fill('dimgray');
  textSize(13);
  text(caption, x + 10, y + 7);
  let ry = y + 26;
  push();
  textFont('monospace');
  textSize(size);
  const px = x + 12 + textWidth('x'.repeat(40)) / 10;
  for (const [prompt, code] of lines) {
    if (prompt) {
      fill('gray');
      text(prompt, x + 12, ry);
      fill('black');
      text(code, px, ry);
    } else {
      fill(code === '?' ? 'gray' : 'darkblue');
      text(code, x + 12, ry);
    }
    ry += rowH;
  }
  pop();
  return y + h;
}

// ---------- summary and practice shell ----------

function practiceTop() {
  return drawHeight - 132;
}

function drawPractice() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const top = practiceTop();
  let lines;
  if (practiceRun < 0) {
    lines = [['>>> ', '']];
  } else {
    const it = ITEMS[practiceRun];
    lines = [['>>> ', it.expr], ['', it.right[0]], ['>>> ', 'type(' + it.expr + ')'],
      ['', "<class '" + it.right[1] + "'>"]];
  }
  const size = narrow ? 14 : 15;
  const rowH = size + 6;
  const h = drawHeight - 8 - top;
  fill('white');
  stroke('lightsteelblue');
  rect(margin, top, w, h, 6);
  noStroke();
  fill('dimgray');
  textSize(13);
  text(practiceRun < 0 ? 'Practice shell (read-only): choose below, then Run'
    : 'Practice shell (read-only)', margin + 10, top + 6);
  let ry = top + 24;
  push();
  textFont('monospace');
  textSize(size);
  const px = margin + 12 + textWidth('x'.repeat(40)) / 10;
  for (const [prompt, code] of lines) {
    if (prompt) {
      fill('gray');
      text(prompt, margin + 12, ry);
      fill('black');
      text(code, px, ry);
    } else {
      fill('darkblue');
      text(code, margin + 12, ry);
    }
    ry += rowH;
  }
  pop();
  contentBottom = top + h;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  text('Scroll the summary to see more.', 10, drawHeight + 56);
}

function runPractice() {
  practiceRun = Number(practiceSelect.value());
  redraw();
}

// ---------- interaction ----------

function options(i) {
  return [ITEMS[i].right].concat(ITEMS[i].wrong);   // option 0 is the correct one
}

function isCorrect(i) {
  return answers[i] === 0;
}

function countCorrect() {
  return ITEMS.filter((it, i) => isCorrect(i)).length;
}

function choose(k) {
  if (finished || answers[index] !== undefined) return;   // one attempt each
  answers[index] = order[index][k];
  refresh();
}

function nextItem() {
  if (index < ITEMS.length - 1) {
    index++;
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  finished = false;
  practiceRun = -1;
  // a new shuffle of the option order for each run
  order = ITEMS.map(() => shuffle([0, 1, 2, 3]));
  refresh();
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + ITEMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b></p>';
  } else {
    content += '<p><b>Review the items you missed and try again.</b> Mastery is ' + MASTERY + ' of ' +
      ITEMS.length + '.</p>';
  }
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => !isCorrect(i)).map(([it, i]) => {
    const pick = options(i)[answers[i]];
    return '<li><b>Item ' + (i + 1) + ':</b> <code>' + escapeHtml(it.expr) + '</code> gives <b>' +
      escapeHtml(it.right[0]) + ', ' + it.right[1] + '</b> (you chose ' + escapeHtml(pick[0]) + ', ' + pick[1] +
      '). ' + escapeHtml(it.why) + '</li>';
  }).join('');
  if (missed) {
    content += '<p><b>Items missed:</b> ' + ITEMS.map((it, i) => i).filter(i => !isCorrect(i))
      .map(i => i + 1).join(', ') + '</p><ul>' + missed + '</ul>';
  }
  content += '<p>Run any expression in the practice shell below to see the value and its type again.</p>';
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
  optionButtons.forEach((button, k) => {
    show(button, !finished);
    if (finished) return;
    const opt = options(index)[order[index][k]];
    button.html(opt[0] + ',  ' + opt[1]);
    button.attribute('aria-label', 'Value ' + opt[0] + ', type ' + opt[1]);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered && answers[index] === order[index][k];
    const key = answered && order[index][k] === 0;
    button.style('background', chosen ? (key ? 'palegreen' : 'mistyrose') : (key ? 'honeydew' : ''));
    button.style('font-weight', chosen || key ? 'bold' : 'normal');
    button.style('color', chosen || key ? 'black' : '');
  });
  show(nextButton, !finished && answered);
  nextButton.html(index < ITEMS.length - 1 ? 'Next expression' : 'Show summary');
  show(retryButton, finished);
  show(practiceSelect, finished);
  show(runButton, finished);
  show(summaryPanel, finished);
  if (resetScroll && finished) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  let y = drawHeight + 8;
  if (finished) {
    retryButton.position(10, y);
    const sx = 10 + retryButton.elt.offsetWidth + 16;
    practiceSelect.position(sx, y);
    runButton.position(sx + practiceSelect.elt.offsetWidth + 6, y);
  } else {
    y = flowButtons(optionButtons, 10, y);
    // Next shares the last row when it fits
    const last = optionButtons[optionButtons.length - 1];
    const nx = last.elt.offsetLeft + last.elt.offsetWidth + 16;
    if (nx + nextButton.elt.offsetWidth <= canvasWidth - 6) {
      nextButton.position(nx, y - 36);
    } else {
      nextButton.position(10, y);
    }
  }
  // keep the title visible above the summary panel, and the practice shell below it
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, practiceTop() - 46);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place buttons left to right, wrapping to a new row when needed; return the y of the next row
function flowButtons(buttons, x, y) {
  let cx = x;
  for (const button of buttons) {
    const w = button.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 36;
    }
    button.position(cx, y);
    cx += w + 8;
  }
  return y + 36;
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
