// Learning Use Sorter - p5.js MicroSim
// CANVAS_HEIGHT: 610
// Learning objective: judge whether each of 12 described uses of an AI assistant is tutor use,
// answer-machine use, or a case for working without AI, with at least 10 of 12 correct.

let canvasWidth = 400;
let drawHeight = 530;
let controlHeight = 80;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const QUESTION = 'In each case, who is doing the thinking, and is an assistant allowed?';
const MASTERY = 10;

// The three bins and the criterion for each, from the chapter
const BINS = ['Tutor use', 'Answer-machine use', 'Work without AI'];
const BIN_MEANING = {
  'Tutor use': 'you stay the one who thinks, and the assistant asks, hints, explains, quizzes, or ' +
    'finds a mistake in your work.',
  'Answer-machine use': 'the assistant produces the work you were supposed to produce.',
  'Work without AI': 'the situation rules an assistant out: no-AI rules, a first attempt, an answer ' +
    'you could not check, a hardware safety decision, or restricted content.'
};

// The answer key. All twelve cases are illustrative.
// Shorter wording of the same criteria for narrow screens
const BIN_SHORT = {
  'Tutor use': 'you do the thinking; it asks, hints, explains, or checks your work.',
  'Answer-machine use': 'it produces the work you were meant to produce.',
  'Work without AI': 'no-AI rules, a first attempt, no way to check, a hardware safety decision, ' +
    'or restricted content.'
};

const ITEMS = [
  { text: 'I wrote my own torque estimate and setup, then asked the assistant to point out the first ' +
      'step that looks wrong.',
    bin: 'Tutor use', why: 'The learner made an attempt first and the assistant responds to it.' },
  { text: 'I pasted the whole lab handout and asked for the finished report.',
    bin: 'Answer-machine use', why: 'The assistant produced the work the learner was supposed to produce.' },
  { text: 'I asked the assistant to quiz me on the ten verification steps and not reveal any answer ' +
      'until I replied.',
    bin: 'Tutor use', why: 'This is retrieval practice, and the learner does the recall.' },
  { text: 'During a quiz whose rules say no AI, I opened an assistant on my phone.',
    bin: 'Work without AI', why: 'The rules of the quiz forbid it, so the right choice is to work unaided.' },
  { text: 'I asked the assistant to write the MicroPython that reads my sensor and submitted it ' +
      'without running it.',
    bin: 'Answer-machine use', why: 'The learner neither did nor checked the work.' },
  { text: 'I asked the assistant for a second analogy for torque, then asked where the analogy fails.',
    bin: 'Tutor use', why: 'An analogy request followed by an analogy breakdown keeps the learner thinking.' },
  { text: 'I am starting the first practice problem on a new topic and have tried nothing yet.',
    bin: 'Work without AI', why: 'The attempt-first rule says the first attempt is made without help.' },
  { text: 'I asked for five practice problems with no answers, solved them, and then asked for the key.',
    bin: 'Tutor use', why: 'The learner solved first and used the key to check.' },
  { text: 'My sensor failed, so I asked the assistant to produce realistic readings for my lab table.',
    bin: 'Answer-machine use', why: 'Invented readings are fabricated data, which breaks academic ' +
      'integrity even if disclosed.' },
  { text: 'Before powering the full arm, I asked the assistant to tell me it is safe to switch on.',
    bin: 'Work without AI', why: 'The assistant cannot read the supply label or test the emergency ' +
      'stop on the bench.' },
  { text: "I asked the assistant to explain the data sheet's stall torque table, then checked each row " +
      'against the PDF.',
    bin: 'Tutor use', why: 'The assistant explains and the learner checks against the primary source.' },
  { text: 'I wanted worked answers to a question my instructor marked as not to be shared, so I ' +
      'considered pasting it.',
    bin: 'Work without AI', why: 'Restricted course material must not be pasted into an assistant.' }
];

let order = [];         // shuffled item indexes; case n on screen is ITEMS[order[n - 1]]
let current = 0;        // which case is showing (position in order)
let placed = [];        // bin per position ('' = not placed)
let checked = false;    // true after Check, which locks the placements
let firstScore = null;  // score on the first Check of the session: the evidence
let attemptCount = 0;   // how many times Check was pressed this session
let resetScroll = false;

let prevButton, nextButton, binButtons = [], checkButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  prevButton = makeButton('Previous', () => move(-1));
  nextButton = makeButton('Next', () => move(1));
  for (const b of BINS) binButtons.push(makeButton(b, () => place(b)));
  checkButton = makeButton('Check', check);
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
  describe('A sorting exercise with twelve short cases of a student using an AI assistant. Place each ' +
    'case in one of three bins, Tutor use, Answer-machine use, or Work without AI, move cases between ' +
    'bins as needed, then press Check to see the score and the reason for each miss.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 8px');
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
  text('Learning Use Sorter', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (checked) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Case ' + (current + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Placed: ' + countPlaced() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 24;

  textSize(small);
  y = wrapText(QUESTION, margin, y, w, lead) + 4;
  textStyle(NORMAL);

  textSize(narrow ? 16 : 17);
  y = drawBox('"' + ITEMS[order[current]].text + '"', margin, y, w, 'white', 'steelblue', narrow ? 21 : 23);

  textSize(small);
  fill('dimgray');
  const where = placed[current] ? 'In bin: ' + placed[current] + '. Press another bin to move it.'
    : 'Not placed yet. Press a bin below.';
  y = wrapText(where + ' (All cases are illustrative.)', margin, y + 4, w, lead) + 6;

  // the unplaced tray and the three bins, each listing the case numbers placed in it
  // the tray disappears once it is empty
  if (countPlaced() < ITEMS.length) y = drawBand('Not placed', '', '', y, w, small) + 4;
  for (const b of BINS) y = drawBand(b, (narrow ? BIN_SHORT : BIN_MEANING)[b], b, y, w, small) + 4;
  y -= 4;

  if (countPlaced() === ITEMS.length) {
    fill('darkgreen');
    textStyle(BOLD);
    y = wrapText('All twelve are placed. Move any you want to change, then press Check.' +
      (firstScore === null ? ' Only the first Check counts.' : ''), margin, y + 6, w, lead);
    textStyle(NORMAL);
  }
  contentBottom = y;
}

// One bin: its name and criterion, then a row of numbered chips for the cases in it
function drawBand(name, meaning, key, y, w, size) {
  const lead = size + 4;
  textSize(size);
  const head = name + (meaning ? ':' : '');
  const rows = meaning ? flowRows(head, meaning, w - 16) : [''];
  const members = [];
  for (let i = 0; i < ITEMS.length; i++) if (placed[i] === key) members.push(i);
  const chip = 26;
  const gap = 3;
  const perRow = Math.max(1, Math.floor((w - 16 + gap) / (chip + gap)));
  const chipRows = Math.max(1, Math.ceil(members.length / perRow));
  const h = rows.length * lead + chipRows * (chip + gap) + 8;
  fill(key ? 'white' : 'whitesmoke');
  stroke(key ? 'steelblue' : 'silver');
  strokeWeight(1);
  rect(margin, y, w, h, 6);
  noStroke();
  fill('black');
  rows.forEach((r, j) => {
    let x = margin + 8;
    if (j === 0) {
      textStyle(BOLD);
      text(head, x, y + 5);
      x += headWidth(head);
      textStyle(NORMAL);
    }
    text(r, x, y + 5 + j * lead);
  });
  let cy = y + 5 + rows.length * lead + 1;
  if (members.length === 0) {
    fill('dimgray');
    text('empty', margin + 8, cy + 4);
  }
  textAlign(CENTER, CENTER);
  members.forEach((i, k) => {
    const cx = margin + 8 + (k % perRow) * (chip + gap);
    const ry = cy + Math.floor(k / perRow) * (chip + gap);
    const isCurrent = i === current;
    fill(isCurrent ? 'lightyellow' : (key ? 'lightsteelblue' : 'white'));
    stroke(isCurrent ? 'goldenrod' : 'gray');
    strokeWeight(isCurrent ? 3 : 1);
    rect(cx, ry, chip, chip, 4);
    noStroke();
    fill('black');
    textStyle(isCurrent ? BOLD : NORMAL);
    text(i + 1, cx + chip / 2, ry + chip / 2 + 1);
  });
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  strokeWeight(1);
  return y + h;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary to see more.', canvasWidth - 10, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function countPlaced() {
  return placed.filter(b => b).length;
}

function move(step) {
  if (checked) return;
  current = (current + step + ITEMS.length) % ITEMS.length;
  refresh();
}

// Place the case that is showing, then go to the next unplaced case, if any
function place(bin) {
  if (checked) return;
  placed[current] = bin;
  for (let k = 1; k <= ITEMS.length; k++) {
    const i = (current + k) % ITEMS.length;
    if (!placed[i]) {
      current = i;
      break;
    }
  }
  refresh();
}

function score() {
  return order.filter((item, i) => placed[i] === ITEMS[item].bin).length;
}

function check() {
  if (checked || countPlaced() < ITEMS.length) return;
  checked = true;
  attemptCount++;
  if (firstScore === null) firstScore = score();
  showSummary();
  refresh();
}

function restart() {
  order = shuffle(ITEMS.map((it, i) => i));
  placed = ITEMS.map(() => '');
  current = 0;
  checked = false;
  refresh();
}

function showSummary() {
  const s = score();
  const entry = i => {
    const item = ITEMS[order[i]];
    const right = placed[i] === item.bin;
    return '<li><b>Case ' + (i + 1) + (right ? ' ✓' : ' ✗') + ':</b> ' + item.text + '<br>' +
      (right ? 'Correct: ' + item.bin + '.' : 'You chose ' + placed[i] + '. <b>Correct bin: ' + item.bin +
        '.</b> ' + item.why) + '</li>';
  };
  const wrong = [];
  const right = [];
  for (let i = 0; i < ITEMS.length; i++) (placed[i] === ITEMS[order[i]].bin ? right : wrong).push(i);
  const noAI = [];
  for (let i = 0; i < ITEMS.length; i++) if (ITEMS[order[i]].bin === 'Work without AI') noAI.push(i + 1);

  let content = '<p style="font-size:19px"><b>' + s + ' of 12 correct</b></p>';
  content += '<p>Mastery needs 10 of 12 on the first Check.';
  if (attemptCount > 1) content += ' Your first Check scored <b>' + firstScore + ' of 12</b>, and that is ' +
    'the one that counts.';
  content += '</p>';
  content += firstScore >= MASTERY ? '<p><b>✓ Mastery reached on the first Check.</b></p>'
    : '<p><b>Mastery not yet met on the first Check.</b> Apply the three questions to each case: who is ' +
      'doing the thinking, could the answer be checked, and do the rules allow an assistant?</p>';
  content += '<p>Cases ' + noAI.slice(0, -1).join(', ') + ', and ' + noAI[noAI.length - 1] +
    ' are situations where no assistant should be used at all.</p>';
  if (wrong.length) content += '<p><b>Cases you missed</b></p><ul>' + wrong.map(entry).join('') + '</ul>';
  if (right.length) content += '<p><b>Cases you placed correctly</b></p><ul>' + right.map(entry).join('') +
    '</ul>';
  content += '<p style="color:dimgray">All twelve cases are illustrative. Follow your own course AI ' +
    'policy where it differs.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(prevButton, !checked);
  show(nextButton, !checked);
  binButtons.forEach((button, k) => {
    show(button, !checked);
    const chosen = placed[current] === BINS[k];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(checkButton, !checked);
  if (countPlaced() === ITEMS.length) checkButton.removeAttribute('disabled');
  else checkButton.attribute('disabled', '');
  show(retryButton, checked);
  show(summaryPanel, checked);
  if (resetScroll && checked) {
    summaryPanel.elt.scrollTop = 0;
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y1 = drawHeight + 8;
  if (checked) {
    retryButton.position(10, y1);
  } else {
    // the three bins, then navigation and Check, wrapping to a second row on narrow screens
    flowButtons(binButtons.concat([prevButton, nextButton, checkButton]), 10, y1);
  }
  // keep the title visible above the summary panel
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

// Width of a bold head plus the gap before its text (textWidth ignores a trailing space)
function headWidth(head) {
  textStyle(BOLD);
  const hw = textWidth(head) + 6;
  textStyle(NORMAL);
  return hw;
}

// Wrap body text whose first line starts after a bold head; returns the body's lines
function flowRows(head, body, w) {
  const hw = headWidth(head);
  const rows = [];
  let line = '';
  let lineW = w - hw;
  for (const word of body.split(' ')) {
    const trial = line ? line + ' ' + word : word;
    if (textWidth(trial) > lineW && (line || rows.length === 0)) {
      rows.push(line);
      line = word;
      lineW = w;
    } else {
      line = trial;
    }
  }
  if (line) rows.push(line);
  return rows;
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
