// Board Difference Checker - p5.js MicroSim
// CANVAS_HEIGHT: 540
// Learning objective: judge which of four categories each of 12 statements about the
// Raspberry Pi Pico and Pico 2 W belongs to.

let canvasWidth = 400;
let drawHeight = 420;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const CATEGORIES = ['Works on both boards', 'Original Pico only', 'Pico 2 W only', 'Do not use in this course'];

// When each category applies, from the spec's Rules
const WHEN = {
  'Works on both boards': 'correct on the original Pico and the Pico 2 W, and breaks no course rule.',
  'Original Pico only': 'correct only on the original Pico (RP2040), and breaks no course rule.',
  'Pico 2 W only': 'correct only on the Pico 2 W (RP2350), and breaks no course rule.',
  'Do not use in this course': 'breaks a course rule or is wrong on both boards, even if it runs on one.'
};

const QUESTION = 'Which boards is this true for, and is it allowed in this course?';

// The key, in fixed order. Statement 1 is keyed "Do not use in this course", not the spec's
// "Original Pico only": Pin(25) breaks the course rule "never Pin(25)", and the spec's own
// Rules put any rule break in Do not use, even if it runs on one board.
const ITEMS = [
  { text: '"Turn on the onboard LED with Pin(25, Pin.OUT)."',
    category: 'Do not use in this course',
    why: 'It lights the LED only on the original Pico, where the LED is on GPIO 25. On the Pico 2 W the ' +
      'LED is on the wireless chip, so GPIO 25 does not reach it. The course rule is never Pin(25).',
    notes: { 'Original Pico only': 'It does run on the original Pico, but it breaks a course rule, and a ' +
      'rule break puts a statement in Do not use.' } },
  { text: '"Turn on the onboard LED with Pin("LED", Pin.OUT)."',
    category: 'Works on both boards',
    why: 'The name "LED" selects the correct connection on each board.' },
  { text: '"Join a Wi-Fi network with the network module."',
    category: 'Pico 2 W only',
    why: 'The original Pico has no wireless chip.' },
  { text: '"Install MicroPython by dropping the RPI_PICO firmware file onto the board in boot mode."',
    category: 'Original Pico only',
    why: 'Firmware is made for one board, and the Pico 2 W has its own file.' },
  { text: '"Read a button wired between a pin and ground with Pin.PULL_UP."',
    category: 'Works on both boards',
    why: 'A pull-up with the button to ground is the course pattern for both boards.' },
  { text: '"Read a button wired to 3.3 V with Pin.PULL_DOWN."',
    category: 'Do not use in this course',
    why: 'A pull-down can misread on some Pico 2 family chips, and our code must work on both boards.',
    notes: { 'Original Pico only': 'A pull-down does work on the original Pico, but the course rule is ' +
      'pull-up only, so the statement is not allowed.' } },
  { text: '"Read a potentiometer on GP26 with ADC(Pin(26)).read_u16()."',
    category: 'Works on both boards',
    why: 'GP26 is an analog pin on both boards, and the call is the same.' },
  { text: '"Load a 1 MB table of numbers into a list in RAM."',
    category: 'Do not use in this course',
    why: 'Neither board has 1 MB of RAM, typically 264 KB and 520 KB.' },
  { text: '"Connect the HC-SR04\'s 5 V echo wire straight to GP3."',
    category: 'Do not use in this course',
    why: 'A 5 V signal must never go on a GPIO pin.' },
  { text: '"Power a 3.3 V sensor from the 3V3(OUT) pin, pin 36."',
    category: 'Works on both boards',
    why: 'Pin 36 supplies 3.3 V on both boards, which have the same header layout.' },
  { text: '"Set up the LED with import board and import digitalio."',
    category: 'Do not use in this course',
    why: 'Those modules belong to CircuitPython, not MicroPython.' },
  { text: '"The board has 520 KB of RAM."',
    category: 'Pico 2 W only',
    why: 'The original Pico has 264 KB.' }
];

const MASTERY = 10;

let index = 0;
let answers = [];       // the committed category per statement (one attempt)
let choice = null;      // selected, not yet committed
let finished = false;
let resetScroll = false;

let categoryButtons = [];
let commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const name of CATEGORIES) categoryButtons.push(makeButton(name, () => pick(name)));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next statement', nextItem);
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
  describe('A sorting exercise about two Raspberry Pi boards. Twelve statements of the kind an ' +
    'assistant might make are shown one at a time. For each, choose Works on both boards, Original ' +
    'Pico only, Pico 2 W only, or Do not use in this course, press Commit, then read why.', LABEL);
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
  text('Board Difference Checker', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = ITEMS[index];
  const answered = answers[index] !== undefined;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Statement ' + (index + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  textSize(small);
  fill('dimgray');
  y = wrapText(narrow ? 'An assistant says, about a Pico or Pico 2 W:'
    : 'An assistant tells a student working on a Pico (RP2040) or Pico 2 W (RP2350):', margin, y, w, lead) + 2;

  textSize(narrow ? 16 : 17);
  y = drawBox(item.text, margin, y, w, 'white', 'steelblue', narrow ? 21 : 23) + 10;

  textSize(small);
  if (!answered) {
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead) + 6;
    textStyle(NORMAL);
  }

  // the four categories and when each applies (narrow screens drop them once the answer is in,
  // to make room for the feedback)
  for (const name of (narrow && answered ? [] : CATEGORIES)) {
    y = drawCategoryRow(name, margin, y, w, lead, choice === name || answers[index] === name) + 3;
  }

  if (answered) {
    const right = answers[index] === item.category;
    let msg = (right ? '✓ Correct: ' : '✗ Not quite: ') + item.category + '. ' + item.why;
    if (!right) {
      msg += ' You chose ' + answers[index] + '.';
      if (item.notes && item.notes[answers[index]]) msg += ' ' + item.notes[answers[index]];
    }
    textSize(narrow ? 14 : 15);
    y = drawBox(msg, margin, y + 6, w, right ? 'honeydew' : 'seashell',
      right ? 'seagreen' : 'chocolate', narrow ? 19 : 20);
  } else {
    fill('black');
    noStroke();
    y = wrapText(choice ? 'You chose ' + choice + '. Press Commit to lock it in, or change your choice.'
      : 'Choose a category below, then press Commit. One try per statement.', margin, y + 4, w, lead);
  }
  contentBottom = y;
}

// Bold category name followed by "when it applies", wrapped as one paragraph
function drawCategoryRow(name, x, y, w, lead, chosen) {
  noStroke();
  fill(chosen ? 'navy' : 'black');
  textStyle(BOLD);
  const head = (chosen ? '▶ ' : '') + name + ':';
  const hw = textWidth(head) + 6;
  textStyle(NORMAL);
  const words = WHEN[name].split(' ');
  let line = '';
  let lineW = w - hw;
  const rows = [];
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (textWidth(trial) > lineW && line) {
      rows.push(line);
      line = word;
      lineW = w;
    } else {
      line = trial;
    }
  }
  if (line) rows.push(line);
  textStyle(BOLD);
  text(head, x, y);
  textStyle(NORMAL);
  if (hw > w * 0.75) return wrapText(WHEN[name], x, y + lead, w, lead);
  rows.forEach((r, k) => {
    text(r, k === 0 ? x + hw : x, y);
    y += lead;
  });
  return y;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  text('Scroll the summary to see more.', 10, drawHeight + 52);
}

// ---------- interaction ----------

function pick(name) {
  if (answers[index] !== undefined) return;
  choice = name;
  refresh();
}

function commit() {
  if (finished || choice === null || answers[index] !== undefined) return;   // one attempt each
  answers[index] = choice;
  refresh();
}

function nextItem() {
  if (index < ITEMS.length - 1) {
    index++;
  } else {
    finished = true;
    showSummary();
  }
  choice = null;
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  choice = null;
  finished = false;
  refresh();
}

function countCorrect() {
  return ITEMS.filter((it, i) => answers[i] === it.category).length;
}

function showSummary() {
  const score = countCorrect();
  const rules = CATEGORIES.map(c => '<li><b>' + c + ':</b> ' + WHEN[c] + '</li>').join('');
  const byCategory = CATEGORIES.map(c => {
    const total = ITEMS.filter(it => it.category === c).length;
    const right = ITEMS.filter((it, i) => it.category === c && answers[i] === c).length;
    return '<li>' + c + ': ' + right + ' of ' + total + '</li>';
  }).join('');
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => answers[i] !== it.category)
    .map(([it, i]) => '<li><b>Statement ' + (i + 1) + ':</b> ' + it.text + '<br>You said: ' + answers[i] +
      '.<br><b>Key: ' + it.category + '.</b> ' + it.why + '</li>').join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + ITEMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Re-read the Board Differences and Outdated Pico Advice sections and try again.</b> ' +
      'Mastery is ' + MASTERY + ' of ' + ITEMS.length + '.</p><ul>' + rules + '</ul>';
  }
  content += '<p><b>Correct for each category</b></p><ul>' + byCategory + '</ul>';
  if (missed) content += '<p><b>Statements you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">RAM figures are typical values; confirm them against the data ' +
    'sheet for your board.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  categoryButtons.forEach((button, i) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = choice === CATEGORIES[i];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(commitButton, !finished && !answered);
  if (choice === null) commitButton.attribute('disabled', ''); else commitButton.removeAttribute('disabled');
  show(nextButton, answered);
  nextButton.html(index < ITEMS.length - 1 ? 'Next statement' : 'Show summary');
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
  let y = drawHeight + 8;
  if (finished) {
    retryButton.position(10, y);
  } else {
    y = flowButtons(categoryButtons, 10, y);
    // Commit or Next goes on the last row if it fits, otherwise on a new row
    const last = categoryButtons[categoryButtons.length - 1];
    const nx = last.elt.offsetLeft + last.elt.offsetWidth + 16;
    for (const button of [commitButton, nextButton]) {
      if (nx + button.elt.offsetWidth <= canvasWidth - 6) button.position(nx, y - 36);
      else button.position(10, y);
    }
  }
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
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
    cx += w + 6;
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
