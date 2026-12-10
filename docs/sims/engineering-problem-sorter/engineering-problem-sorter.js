// Engineering Problem Sorter - p5.js MicroSim
// CANVAS_HEIGHT: 630
// Learning objective: distinguish givens, unknowns, assumptions, and
// constraints among 10 statements about a servo-arm design problem.

let canvasWidth = 400;
let drawHeight = 510;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

const PROBLEM = 'A student wants a two-link servo arm to hold a marker away from ' +
  'the shoulder axis. Decide which part of the problem each statement is. ' +
  '(All values are illustrative.)';

const CATEGORIES = ['Given', 'Unknown', 'Assumption', 'Constraint'];

const DEFINITIONS = {
  Given: 'a fact or value stated about the situation.',
  Unknown: 'a quantity the problem asks you to find.',
  Assumption: 'a statement taken as true, without proof, to simplify the problem.',
  Constraint: 'a limit or requirement that the solution must meet.'
};

const STATEMENTS = [
  { text: 'The marker has a mass of 20 g.', category: 'Given',
    why: 'It is a stated value about the situation.' },
  { text: 'What is the largest torque the shoulder servo must supply?', category: 'Unknown',
    why: 'It asks for a quantity that has not been found yet.' },
  { text: 'The two links are treated as having no mass.', category: 'Assumption',
    why: 'It simplifies the model, and real links do have mass.' },
  { text: 'The hand must reach a point 150 mm from the shoulder axis.', category: 'Constraint',
    why: 'It is a requirement the design must meet.' },
  { text: "The shoulder servo's data sheet lists a stall torque of 0.18 N·m.", category: 'Given',
    why: 'It is a stated value from a source.' },
  { text: 'The arm is held still when the torque is calculated.', category: 'Assumption',
    why: 'It ignores motion to keep the calculation simple, and a moving arm needs more torque.' },
  { text: "The required torque must not exceed half of the servo's stall torque.", category: 'Constraint',
    why: 'It is a limit the solution must satisfy.' },
  { text: 'What is the smallest stall torque a servo needs for the half-of-stall limit to be met?', category: 'Unknown',
    why: 'It asks for a quantity to be found.' },
  { text: 'The arm is built from two links of equal length.', category: 'Given',
    why: 'It is a stated fact about the design, not something to find or to simplify.' },
  { text: 'The servo supplies the same torque at every angle.', category: 'Assumption',
    why: 'It is taken as true to simplify, and it has not been shown for this servo.' }
];

const MASTERY = 8;

let index = 0;          // which statement is showing
let answers = [];       // the learner's first (and only) choice per statement
let finished = false;

let categoryButtons = [];
let nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const name of CATEGORIES) {
    const button = makeButton(name, () => choose(name));
    categoryButtons.push(button);
  }
  nextButton = makeButton('Next statement', nextStatement);
  retryButton = makeButton('Try again', restart);

  summaryPanel = createDiv('');
  summaryPanel.parent(document.querySelector('main'));
  summaryPanel.style('box-sizing', 'border-box');
  summaryPanel.style('overflow-y', 'auto');
  summaryPanel.style('padding', '0 16px 12px 16px');
  summaryPanel.style('line-height', '1.35');
  summaryPanel.style('background', 'aliceblue');

  noLoop();
  restart();
  describe('A sorting exercise. Ten statements about a servo arm design problem are shown one ' +
    'at a time. Choose Given, Unknown, Assumption, or Constraint for each, then read why.', LABEL);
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
  text('Engineering Problem Sorter', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = STATEMENTS[index];
  const choice = answers[index];

  // smaller reference text on narrow screens so the feedback still fits
  const small = canvasWidth < 420 ? 14 : 15;
  textSize(small);
  let y = wrapText(PROBLEM, margin, 44, w, small + 4) + 8;

  textSize(16);
  textStyle(BOLD);
  noStroke();
  fill('black');
  text('Statement ' + (index + 1) + ' of ' + STATEMENTS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + STATEMENTS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  textSize(19);
  y = drawBox(item.text, margin, y, w, 'white', 'steelblue', 25) + 10;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  noStroke();
  y = wrapText('Which part of the problem is this statement?', margin, y, w, 20) + 6;

  textSize(small);
  const nameWidth = canvasWidth < 420 ? 94 : 100;
  for (const name of CATEGORIES) {
    textStyle(BOLD);
    noStroke();
    fill('black');
    text(name + ':', margin, y);
    textStyle(NORMAL);
    y = wrapText(DEFINITIONS[name], margin + nameWidth, y, w - nameWidth, small + 4) + 3;
  }

  if (choice !== undefined) {
    const right = choice === item.category;
    const message = (right ? '✓ Correct: ' : '✗ Not quite: this is ') + item.category + '. ' + item.why;
    textSize(16);
    drawBox(message, margin, y + 8, w, right ? 'honeydew' : 'seashell',
      right ? 'seagreen' : 'chocolate', 21);
  }
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  if (summaryPanel.elt.scrollHeight <= summaryPanel.elt.clientHeight) return;
  noStroke();
  fill('black');
  textSize(15);
  text('Scroll the summary to see more.', 10, drawHeight + 52);
}

// ---------- interaction ----------

function choose(name) {
  if (answers[index] !== undefined) return;   // one attempt each
  answers[index] = name;
  refresh();
}

function nextStatement() {
  if (index < STATEMENTS.length - 1) {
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
  refresh();
}

function countCorrect() {
  return STATEMENTS.filter((s, i) => answers[i] === s.category).length;
}

function showSummary() {
  const score = countCorrect();
  const definitions = CATEGORIES.map(c => '<li><b>' + c + ':</b> ' + DEFINITIONS[c] + '</li>').join('');
  const byCategory = CATEGORIES.map(c => {
    const total = STATEMENTS.filter(s => s.category === c).length;
    const right = STATEMENTS.filter((s, i) => s.category === c && answers[i] === c).length;
    return '<li>' + c + ': ' + right + ' of ' + total + '</li>';
  }).join('');
  const missed = STATEMENTS.filter((s, i) => answers[i] !== s.category)
    .map(s => '<li>"' + s.text + '"<br><b>' + s.category + '.</b> ' + s.why + '</li>').join('');

  let content = '<p style="font-size:19px;margin-top:48px"><b>Correct: ' + score + ' of ' +
    STATEMENTS.length + '</b></p>';
  content += score >= MASTERY
    ? '<p><b>✓ Mastery reached</b></p>'
    : '<p><b>Review these and try again</b></p><ul>' + definitions + '</ul>';
  content += '<p><b>Correct in each category</b></p><ul>' + byCategory + '</ul>';
  if (missed) content += '<p><b>Statements you missed</b></p><ul>' + missed + '</ul>';
  summaryPanel.html(content);
  summaryPanel.elt.scrollTop = 0;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  for (const button of categoryButtons) {
    if (finished) button.hide(); else button.show();
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
  }
  if (!finished && answered) nextButton.show(); else nextButton.hide();
  nextButton.html(index < STATEMENTS.length - 1 ? 'Next statement' : 'Show summary');
  if (finished) {
    retryButton.show();
    summaryPanel.show();
  } else {
    retryButton.hide();
    summaryPanel.hide();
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
    nextButton.position(10, y + 4);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place buttons left to right, wrapping to a new row when needed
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
  fill('black');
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
