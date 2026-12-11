// Error Source Sorter - p5.js MicroSim
// CANVAS_HEIGHT: 450
// Learning objective: distinguish random error from systematic error in each of 10 described
// measurement situations, with at least 8 of 10 correct on the first attempt.

let canvasWidth = 400;
let drawHeight = 400;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const KINDS = ['Random', 'Systematic'];
const MASTERY = 8;
const QUESTION = 'Does this error change from reading to reading, or does it repeat?';

// The two kinds, as the chapter's Random Error and Systematic Error sections define them
const WHEN = {
  Random: 'changes unpredictably from one reading to the next and shows up as scatter. Averaging n readings ' +
    'shrinks it by the square root of n.',
  Systematic: 'stays the same in size and direction every time. Averaging cannot remove it; only a reference ' +
    'standard or a different method reveals it.'
};

// The ten situations in fixed order. source: 'chapter' when the numbers are the chapter's own example.
const ITEMS = [
  { text: 'A kitchen scale reads 503, 503, 503, 503, 503 g on a certified 500 g mass.', kind: 'Systematic',
    source: 'chapter',
    why: 'Every reading is pushed the same way by the same amount, so averaging leaves the +3 g error in place.' },
  { text: 'A Pico reads a potentiometer held still and prints 32752, 32768, 32784, 32768, 32752, 32800, 32768, ' +
      '32784 counts.', kind: 'Random', source: 'chapter',
    why: 'The readings scatter around a center with no pattern, so averaging more of them shrinks the error of the mean.' },
  { text: 'A student always reads a ruler with the eye off to one side of the mark, and every length comes out ' +
      'about 0.3 mm short.', kind: 'Systematic', source: 'illustrative',
    why: 'Parallax shifts every reading the same way, so more readings give the same shifted answer.' },
  { text: 'A caliper\'s jaws are squeezed with a different force each time, and five readings of one block are ' +
      '41.27, 41.31, 41.25, 41.29, and 41.28 mm.', kind: 'Random', source: 'chapter',
    why: 'The size of the squeeze changes unpredictably, so the readings scatter and the mean is better than any one reading.' },
  { text: 'An ultrasonic distance program assumes 343 m/s for the speed of sound, but the air is at 0 °C, so ' +
      'every distance reads about 3.5% high.', kind: 'Systematic', source: 'chapter',
    why: 'The assumption is wrong by the same fraction every time, so only a corrected speed or a tape-measure check removes it.' },
  { text: 'A caliper shows 0.05 mm with its jaws closed, and every width is read 0.05 mm too large.',
    kind: 'Systematic', source: 'illustrative',
    why: 'A zero offset adds the same amount to every reading, so zeroing the caliper removes it and averaging does not.' },
  { text: 'A student times a swing by hand and records 1.92, 2.05, 1.98, 2.11, and 1.95 s.', kind: 'Random',
    source: 'illustrative',
    why: 'Reaction time varies from press to press with no pattern, so averaging reduces its effect.' },
  { text: 'A cloth tape has stretched, so every length reads 1% short.', kind: 'Systematic', source: 'illustrative',
    why: 'A gain error scales every reading by the same fraction, so repeating the measurement repeats the error.' },
  { text: 'A motor running nearby adds spikes of different sizes to the ADC readings at unpredictable moments.',
    kind: 'Random', source: 'illustrative',
    why: 'The size and timing of the spikes change from reading to reading, which is noise that averaging can reduce.' },
  { text: 'A 200 g mass is placed by hand on a different spot of the scale pan each time, and the readings are ' +
      '199, 201, 200, 199, and 201 g.', kind: 'Random', source: 'illustrative',
    why: 'The spot changes without a pattern, so the reading scatters around a center.' }
];

let index = 0;          // which item is showing
let choice = null;      // the kind selected but not yet committed
let answers = [];       // the committed kind per item (one attempt each)
let finished = false;
let resetScroll = false;

let kindButtons = [];
let commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const k of KINDS) kindButtons.push(makeButton(k, () => choose(k)));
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
  describe('An error sorting exercise. Ten measurement situations are shown one at a time. For each, ' +
    'choose Random or Systematic and press Commit, then read why. Random error changes from reading to ' +
    'reading; systematic error repeats with the same size and direction.', LABEL);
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
  text('Error Source Sorter', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = ITEMS[index];
  const answer = answers[index];
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Item ' + (index + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 25;

  textSize(small);
  fill('dimgray');
  y = wrapText(item.source === 'chapter' ? 'The situation (numbers from the chapter\'s worked examples):'
    : 'The situation (numbers are illustrative):', margin, y, w, lead) + 2;

  textSize(narrow ? 16 : 17);
  y = drawBox(keepUnits(item.text), margin, y, w, 'white', 'steelblue', narrow ? 21 : 23) + 10;

  textSize(small);
  textStyle(BOLD);
  fill('black');
  y = wrapText(QUESTION, margin, y, w, lead) + 6;
  textStyle(NORMAL);

  // the two kinds and how each behaves
  // on narrow screens the feedback replaces the two definitions once the item is answered
  if (!(narrow && answer !== undefined)) {
    for (const k of KINDS) y = drawKindRow(k, margin, y, w, lead) + 4;
  }

  if (answer !== undefined) {
    const right = answer === item.kind;
    const message = right ? '✓ Correct: ' + item.kind + '. ' + item.why
      : '✗ Not quite: this is mainly a ' + item.kind.toLowerCase() + ' error. ' + item.why;
    textSize(narrow ? 15 : 16);
    y = drawBox(keepUnits(message), margin, y + 4, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate',
      narrow ? 20 : 21);
  } else {
    textSize(small);
    fill('dimgray');
    y = wrapText(choice ? 'You chose ' + choice + '. Press Commit to lock it in; one try counts.'
      : 'Choose Random or Systematic, then press Commit. One try counts.', margin, y + 4, w, lead);
  }
  contentBottom = y;
}

// Bold kind name followed by how it behaves, wrapped as one paragraph
function drawKindRow(name, x, y, w, lead) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  const head = name + ' error';
  const hw = textWidth(head) + 6;
  text(head, x, y);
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
  textSize(14);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function choose(kind) {
  if (answers[index] !== undefined) return;
  choice = kind;
  refresh();
}

function commit() {
  if (answers[index] !== undefined || choice === null) return;
  answers[index] = choice;   // one attempt each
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
  return ITEMS.filter((it, i) => answers[i] === it.kind).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + ITEMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You asked whether each error changes from reading to reading or repeats.</p>';
  } else {
    content += '<p><b>Re-read the items you missed and try again.</b> Mastery is ' + MASTERY + ' of ' +
      ITEMS.length + '.</p>';
  }
  const byKind = KINDS.map(k => {
    const total = ITEMS.filter(it => it.kind === k).length;
    const right = ITEMS.filter((it, i) => it.kind === k && answers[i] === k).length;
    return '<li>' + k + ': ' + right + ' of ' + total + '</li>';
  }).join('');
  content += '<p><b>Correct for each kind</b> (the key has 5 of each)</p><ul>' + byKind + '</ul>';
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => answers[i] !== it.kind)
    .map(([it, i]) => '<li><b>Item ' + (i + 1) + ':</b> ' + it.text + '<br>You said: ' + answers[i] +
      '. <b>Key: ' + it.kind + '.</b> ' + it.why + '</li>').join('');
  if (missed) content += '<p><b>Items you missed</b></p><ul>' + missed + '</ul>';
  content += '<p>A result with no scatter can still be wrong (item 1), and more readings never remove a ' +
    'systematic error. Only a reference standard or a different method finds one.</p>';
  content += '<p style="color:dimgray">Items 3 and 6 to 10 use illustrative numbers written for this exercise.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  kindButtons.forEach((button, i) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered ? answers[index] === KINDS[i] : choice === KINDS[i];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(commitButton, !finished && !answered);
  if (choice === null) commitButton.attribute('disabled', ''); else commitButton.removeAttribute('disabled');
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
  let x = 10;
  for (const button of kindButtons) {
    button.position(x, y);
    x += button.elt.offsetWidth + 8;
  }
  commitButton.position(x + 10, y);
  nextButton.position(x + 10, y);
  retryButton.position(10, y);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- text helpers ----------

// Keep a number and its unit on one line when text wraps (a no-break space joins them)
function keepUnits(str) {
  return str.replace(/(\d) (m\/s|mm|g|s|°C|counts)(?=[\s.,]|$)/g, '$1\u00a0$2');
}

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
