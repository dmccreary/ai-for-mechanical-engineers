// Problem Frame Readiness Judge - p5.js MicroSim
// CANVAS_HEIGHT: 590
// Learning objective: judge whether each of 8 problem cards is ready to
// decide, and name the faulty field of each card that is not.

let canvasWidth = 400;
let drawHeight = 470;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

const TASK = 'Task on every card: decide whether the shoulder servo can hold the sensor pod ' +
  'with the arm stretched out. (All values are illustrative.)';
const TEST = 'a card is ready to decide when it has a named unknown quantity, givens with numbers and units, ' +
  'written and consistent assumptions, and a testable requirement.';
const QUESTION = 'Is this card ready to decide? If not, which field is the problem?';

const READY = 'Ready to decide';
const PROBLEM_PREFIX = 'Problem is in the ';
const FIELDS = ['givens', 'unknown', 'assumptions', 'requirement'];
const JUDGMENTS = [READY].concat(FIELDS.map(f => PROBLEM_PREFIX + f));

const GOOD_GIVENS = 'Pod mass 50 g; link length 150 mm; stall torque 0.18 N·m';
const GOOD_UNKNOWN = 'Shoulder torque with the arm horizontal';
const GOOD_ASSUMPTIONS = 'Link has no mass; arm held still';
const GOOD_REQUIREMENT = 'Shoulder torque at most 0.09 N·m';

// The cards, in fixed order. Each differs from card 1 in at most one field.
const CARDS = [
  { givens: GOOD_GIVENS, unknown: GOOD_UNKNOWN, assumptions: GOOD_ASSUMPTIONS, requirement: GOOD_REQUIREMENT,
    answer: READY,
    why: 'Every field is a quantity or a testable statement, with units and a number.' },
  { givens: 'A small pod on a short link; a fairly strong servo', unknown: GOOD_UNKNOWN,
    assumptions: GOOD_ASSUMPTIONS, requirement: GOOD_REQUIREMENT,
    answer: PROBLEM_PREFIX + 'givens',
    why: 'The givens have no numbers or units, so the relationship τ = m·g·d cannot be evaluated.' },
  { givens: GOOD_GIVENS, unknown: 'Whether the arm works well', assumptions: GOOD_ASSUMPTIONS,
    requirement: GOOD_REQUIREMENT,
    answer: PROBLEM_PREFIX + 'unknown',
    why: '"Works well" is a judgment and not a quantity. The unknown is the torque.' },
  { givens: GOOD_GIVENS, unknown: GOOD_UNKNOWN, assumptions: '(none stated)', requirement: GOOD_REQUIREMENT,
    answer: PROBLEM_PREFIX + 'assumptions',
    why: 'With no assumptions written down, the calculation still uses some, and nobody can check them.' },
  { givens: GOOD_GIVENS, unknown: GOOD_UNKNOWN, assumptions: GOOD_ASSUMPTIONS,
    requirement: 'The arm should be strong enough',
    answer: PROBLEM_PREFIX + 'requirement',
    why: '"Strong enough" has no number, unit, or test, so no result can pass or fail it.' },
  { givens: 'Pod mass 80 g; link length 100 mm; stall torque 0.18 N·m', unknown: GOOD_UNKNOWN,
    assumptions: GOOD_ASSUMPTIONS, requirement: GOOD_REQUIREMENT,
    answer: READY,
    why: 'All fields are complete. The torque would be 0.080 × 9.81 × 0.100 = 0.078 N·m.' },
  { givens: 'Pod mass 50; link length 150; stall torque 0.18', unknown: GOOD_UNKNOWN,
    assumptions: GOOD_ASSUMPTIONS, requirement: GOOD_REQUIREMENT,
    answer: PROBLEM_PREFIX + 'givens',
    why: 'The numbers have no units, so grams could be read as kilograms and the answer would be ' +
      'off by a factor of 1000.' },
  { givens: GOOD_GIVENS, unknown: 'The largest shoulder torque the pod can cause',
    assumptions: 'The arm is held pointing straight up', requirement: GOOD_REQUIREMENT,
    answer: PROBLEM_PREFIX + 'assumptions',
    why: "Pointing straight up makes the pod's torque zero, which hides the largest torque the " +
      'unknown asks for.' }
];

const FIELD_NAMES = { givens: 'Givens', unknown: 'Unknown', assumptions: 'Assumptions', requirement: 'Requirement' };
const MASTERY = 7;

let index = 0;
let pending = null;     // judgment chosen but not yet committed
let answers = [];       // first (and only) committed judgment per card
let finished = false;
let message = '';

let judgmentButtons = [];
let commitButton, nextButton, retryButton, summaryPanel;
let prefixLabel = { x: 0, y: 0, show: false };

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  // The first button is "Ready to decide"; the other four complete "Problem is in the ..."
  judgmentButtons.push(makeButton(READY, () => choose(READY)));
  for (const f of FIELDS) {
    const button = makeButton(f, () => choose(PROBLEM_PREFIX + f));
    button.attribute('aria-label', PROBLEM_PREFIX + f);
    judgmentButtons.push(button);
  }
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next card', nextCard);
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
  describe('A judging exercise. Eight problem cards for a servo arm appear one at a time, each with ' +
    'givens, an unknown, assumptions, and a requirement. Judge whether each card is ready to decide, ' +
    'or which field is the problem, then read why.', LABEL);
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
  text('Problem Frame Readiness Judge', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(small);
  fill('dimgray');
  let y = wrapText(TASK, margin, 42, w, lead) + 4;
  fill('black');
  textStyle(BOLD);
  const testLabel = 'Test:';
  text(testLabel, margin, y);
  const indent = textWidth(testLabel) + 6;
  textStyle(NORMAL);
  y = wrapIndented(TEST, margin, y, w, indent, lead) + 8;

  textSize(16);
  textStyle(BOLD);
  text('Card ' + (index + 1) + ' of ' + CARDS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + CARDS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y = drawCard(CARDS[index], y + 24) + 10;

  const answer = answers[index];
  textSize(small);
  if (answer !== undefined) {
    const right = answer === CARDS[index].answer;
    textStyle(BOLD);
    y = wrapText('Your judgment: ' + answer + '.', margin, y, w, lead) + 4;
    textStyle(NORMAL);
    drawBox(feedbackText(index), margin, y, w, right ? 'honeydew' : 'seashell',
      right ? 'seagreen' : 'chocolate', lead);
  } else if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  } else {
    fill('black');
    textStyle(BOLD);
    y = wrapText(QUESTION, margin, y, w, lead);
    textStyle(NORMAL);
    wrapText(pending ? 'Your choice: ' + pending + '. Press Commit to check it.'
      : 'Choose a judgment below, then press Commit. You get one try per card.', margin, y + 2, w, lead);
  }
  drawControlLabels();
}

// The card: four fields in a white box, field names in a left column
function drawCard(card, top) {
  const narrow = canvasWidth < 520;
  const size = narrow ? 15 : 16;
  const lead = size + 5;
  const nameW = narrow ? 106 : 124;
  const x = margin;
  const w = canvasWidth - 2 * margin;
  const valueW = w - nameW - 24;
  textSize(size);
  // measure first so the box can be drawn behind the text
  let h = 10;
  for (const f of FIELDS) h += splitLines(card[f], valueW).length * lead + 6;
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, top, w, h + 4, 8);
  strokeWeight(1);

  let y = top + 10;
  FIELDS.forEach((f, i) => {
    if (i > 0) {
      stroke('gainsboro');
      line(x + 10, y - 4, x + w - 10, y - 4);
    }
    noStroke();
    fill('steelblue');
    textStyle(BOLD);
    text(FIELD_NAMES[f], x + 12, y);
    textStyle(NORMAL);
    fill('black');
    y = wrapText(card[f], x + 12 + nameW, y, valueW, lead) + 6;
  });
  return top + h + 4;
}

function drawControlLabels() {
  if (!prefixLabel.show) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text(prefixLabel.text, prefixLabel.x, prefixLabel.y);
  textAlign(LEFT, TOP);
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

// ---------- logic ----------

function isCorrect(i) {
  return answers[i] !== undefined && answers[i] === CARDS[i].answer;
}

function countCorrect() {
  return CARDS.filter((c, i) => isCorrect(i)).length;
}

function feedbackText(i) {
  const c = CARDS[i];
  return (isCorrect(i) ? '✓ Correct: ' : '✗ Not quite: ') + c.answer + '. ' + c.why;
}

// ---------- interaction ----------

function choose(judgment) {
  if (answers[index] !== undefined) return;
  pending = judgment;
  message = '';
  refresh();
}

function commit() {
  if (answers[index] !== undefined) return;
  if (!pending) {
    message = 'Choose a judgment first: Ready to decide, or the field that has the problem.';
    redraw();
    return;
  }
  answers[index] = pending;
  message = '';
  refresh();
}

function nextCard() {
  if (index < CARDS.length - 1) {
    index++;
    pending = null;
  } else {
    finished = true;
    showSummary();
  }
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
  const missed = CARDS.map((c, i) => [c, i]).filter(([c, i]) => !isCorrect(i))
    .map(([c, i]) => '<li><b>Card ' + (i + 1) + '</b> (' + FIELDS.map(f => FIELD_NAMES[f] + ': ' + c[f])
      .join('; ') + ')<br>You said: ' + answers[i] + '.<br><b>Key: ' + c.answer + '.</b> ' + c.why + '</li>')
    .join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + CARDS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the test and try again.</b> A card is ready to decide when:</p><ol>' +
      '<li>the unknown is a named quantity,</li>' +
      '<li>every given has a number and a unit,</li>' +
      '<li>every assumption is written down and consistent with the unknown, and</li>' +
      '<li>each requirement is testable.</li></ol>';
  }
  content += '<p>The key has 2 cards ready to decide, 2 with a problem in the givens, 1 in the ' +
    'unknown, 2 in the assumptions, and 1 in the requirement.</p>';
  if (missed) content += '<p><b>Cards you missed</b></p><ul>' + missed + '</ul>';
  summaryPanel.html(content);
  summaryPanel.elt.scrollTop = 0;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  judgmentButtons.forEach((button, i) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = (answered ? answers[index] : pending) === JUDGMENTS[i];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < CARDS.length - 1 ? 'Next card' : 'Show summary');
  show(retryButton, finished);
  show(summaryPanel, finished);
  layoutControls();
  redraw();
}

// Flow layout: [Ready to decide]  Problem is in the: [givens] [unknown] [assumptions] [requirement]
// wrapping to a new row when the canvas is narrow, then Commit / Next on the last row.
function layoutControls() {
  const rowH = 36;
  let x = 10;
  let y = drawHeight + 8;
  const right = canvasWidth - 10;
  prefixLabel.show = !finished;
  if (finished) {
    retryButton.position(10, y);
  } else {
    judgmentButtons[0].position(x, y);
    x += judgmentButtons[0].elt.offsetWidth + 14;
    textSize(15);
    prefixLabel.text = 'Problem is in the:';
    const labelW = textWidth(prefixLabel.text) + 8;
    prefixLabel.x = x;
    prefixLabel.y = y + 15;
    x += labelW;
    for (const button of judgmentButtons.slice(1)) {
      if (x + button.elt.offsetWidth > right) {
        x = 10;
        y += rowH;
      }
      button.position(x, y);
      x += button.elt.offsetWidth + 6;
    }
    y += rowH + 2;
    commitButton.position(10, y);
    nextButton.position(10, y);
  }
  // keep the title visible above the summary panel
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

// Wrapped text whose first line starts after an indent (for a bold lead-in)
function wrapIndented(str, x, y, w, indent, lineHeight) {
  noStroke();
  const words = str.split(' ');
  let line = '';
  let first = true;
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    const avail = first ? w - indent : w;
    if (textWidth(trial) > avail && line) {
      text(line, first ? x + indent : x, y);
      y += lineHeight;
      first = false;
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) {
    text(line, first ? x + indent : x, y);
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
