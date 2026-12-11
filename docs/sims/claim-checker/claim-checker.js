// Claim Checker - p5.js MicroSim
// CANVAS_HEIGHT: 570
// Learning objective: judge eight assistant statements as supported, wrong
// value, or invented source, and name the check that would settle each.

let canvasWidth = 400;
let drawHeight = 475;
let controlHeight = 95;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

const JUDGMENTS = ['Supported', 'Wrong value', 'Invented source'];
const CHECKS = ['Data sheet or reference', 'Recompute with units', 'Search for the source', 'Ask the assistant again'];
const CHECK_PROMPT = 'Choose the check that settles it';

const DEFINITIONS = {
  'Supported': 'a reliable source agrees with it.',
  'Wrong value': 'a real quantity, but the number is wrong.',
  'Invented source': 'a citation to a paper that does not exist.'
};

// The key, in fixed order. Every statement is written in the same confident voice.
// "checks" lists the checks accepted as settling the statement; the first is the key.
const STATEMENTS = [
  { text: 'The SI unit of torque is the newton-meter.',
    judgment: 'Supported', checks: ['Data sheet or reference'],
    why: 'An SI reference lists the newton-meter (N·m) as the unit of torque.' },
  { text: '6061-T6 aluminum has a yield strength of about 55 MPa.',
    judgment: 'Wrong value', checks: ['Data sheet or reference'],
    why: 'A 6061-T6 data sheet gives about 276 MPa. 55 MPa belongs to the annealed temper, 6061-O.' },
  { text: 'A 20 g mass weighs about 2 N.',
    judgment: 'Wrong value', checks: ['Recompute with units'],
    why: 'Recompute: 0.020 kg × 9.81 m/s² = 0.196 N, about 0.2 N. The 2 N treats 20 g as 0.2 kg.' },
  { text: 'Steel has a density of about 7,850 kg/m³.',
    judgment: 'Supported', checks: ['Data sheet or reference'],
    why: 'A materials table lists carbon steel at about 7,850 kg/m³.' },
  { text: 'A good source for this is Hartwell, J. and Ng, P. (2019). "Torque Estimation in Servo Arms." ' +
      'Journal of Applied Robotic Mechanics, 14(3), 211–229.',
    judgment: 'Invented source', checks: ['Search for the source'],
    why: 'This reference was invented for this exercise. A search for the title, the journal, and ' +
      'volume 14, issue 3 finds no such paper.' },
  { text: 'One inch is 2.45 cm.',
    judgment: 'Wrong value', checks: ['Data sheet or reference', 'Recompute with units'],
    why: 'The inch is defined as exactly 2.54 cm. A conversion with that exact factor shows the swapped digits.' },
  { text: 'The original Pico (RP2040) has 264 KB of RAM.',
    judgment: 'Supported', checks: ['Data sheet or reference'],
    why: "The RP2040 data sheet lists 264 KB of on-chip SRAM." },
  { text: 'Standard gravity is 9.81 m/s².',
    judgment: 'Supported', checks: ['Data sheet or reference'],
    why: 'A physics reference gives standard gravity as 9.80665 m/s², which rounds to 9.81 m/s².' }
];

const ASK_AGAIN = 'Asking again can repeat the same error. Use an independent source.';
const MASTERY = 6;

let index = 0;
let pending = null;     // judgment chosen but not yet committed
let answers = [];       // { judgment, check } per statement, first try only
let finished = false;
let message = '';

let judgmentButtons = [];
let checkSelect, commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const name of JUDGMENTS) judgmentButtons.push(makeButton(name, () => chooseJudgment(name)));

  checkSelect = createSelect();
  checkSelect.parent(document.querySelector('main'));
  checkSelect.option(CHECK_PROMPT);
  for (const c of CHECKS) checkSelect.option(c);
  checkSelect.attribute('aria-label', 'Check that would settle the statement');
  checkSelect.style('font-size', '15px');
  checkSelect.style('height', '30px');
  checkSelect.changed(() => { message = ''; redraw(); });

  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next statement', nextStatement);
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
  describe('A claim-checking exercise. Eight statements from an AI assistant appear one at a time in the ' +
    'same confident style. Judge each as supported, wrong value, or invented source, choose the check ' +
    'that would settle it, then read the answer key.', LABEL);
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
  text('Claim Checker', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = STATEMENTS[index];
  const answer = answers[index];
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Statement ' + (index + 1) + ' of ' + STATEMENTS.length, margin, 44);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + STATEMENTS.length, canvasWidth - margin, 44);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  let y = 70;

  // the assistant's statement, in the same style every time
  textSize(15);
  fill('dimgray');
  text('The assistant says:', margin, y);
  y += 20;
  textSize(18);
  y = drawBox(item.text, margin, y, w, 'white', 'steelblue', 24) + 10;

  textSize(small);
  const nameWidth = narrow ? 118 : 128;
  for (const name of JUDGMENTS) {
    textStyle(BOLD);
    noStroke();
    fill('black');
    text(name + ':', margin, y);
    textStyle(NORMAL);
    y = wrapText(DEFINITIONS[name], margin + nameWidth, y, w - nameWidth, small + 4) + 3;
  }
  y += 6;

  textSize(15);
  if (answer) {
    textStyle(BOLD);
    y = wrapText('Your answer: ' + answer.judgment + ', settled by ' + answer.check.toLowerCase() + '.',
      margin, y, w, 20) + 4;
    textStyle(NORMAL);
    const right = isCorrect(index);
    drawBox(feedbackText(index), margin, y, w, right ? 'honeydew' : 'seashell',
      right ? 'seagreen' : 'chocolate', 20);
  } else if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', 20);
  } else {
    fill('black');
    const step = pending
      ? 'Your judgment: ' + pending + '. Now choose the check that would settle it, then press Commit.'
      : 'Step 1: choose a judgment. Step 2: choose the check that would settle it. Then commit.';
    wrapText(step, margin, y, w, 20);
  }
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
  const a = answers[i];
  const s = STATEMENTS[i];
  return a !== undefined && a.judgment === s.judgment && s.checks.includes(a.check);
}

function countCorrect() {
  return STATEMENTS.filter((s, i) => isCorrect(i)).length;
}

function feedbackText(i) {
  const a = answers[i];
  const s = STATEMENTS[i];
  let t;
  if (isCorrect(i)) {
    t = '✓ Correct: ' + s.judgment + ', settled by ' + a.check.toLowerCase() + '. ' + s.why;
  } else {
    t = '✗ Not quite: ' + s.judgment + ', settled by ' + s.checks[0].toLowerCase() + '. ' + s.why;
  }
  if (a.check === 'Ask the assistant again') t += ' ' + ASK_AGAIN;
  return t;
}

// ---------- interaction ----------

function chooseJudgment(name) {
  if (answers[index] !== undefined) return;
  pending = name;
  message = '';
  refresh();
}

function commit() {
  if (answers[index] !== undefined) return;
  if (!pending) {
    message = 'Choose a judgment first: Supported, Wrong value, or Invented source.';
    redraw();
    return;
  }
  if (checkSelect.value() === CHECK_PROMPT) {
    message = 'Your judgment: ' + pending + '. Now choose a check from the list, then press Commit.';
    redraw();
    return;
  }
  answers[index] = { judgment: pending, check: checkSelect.value() };
  message = '';
  refresh();
}

function nextStatement() {
  if (index < STATEMENTS.length - 1) {
    index++;
    pending = null;
    checkSelect.selected(CHECK_PROMPT);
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
  checkSelect.selected(CHECK_PROMPT);
  refresh();
}

function showSummary() {
  const score = countCorrect();
  const judged = STATEMENTS.filter((s, i) => answers[i].judgment === s.judgment).length;
  const checked = STATEMENTS.filter((s, i) => s.checks.includes(answers[i].check)).length;
  const missed = STATEMENTS.map((s, i) => [s, i]).filter(([s, i]) => !isCorrect(i))
    .map(([s, i]) => '<li>"' + s.text + '"<br>You said: ' + answers[i].judgment + ', ' +
      answers[i].check.toLowerCase() + '.<br><b>Key: ' + s.judgment + ', ' + s.checks[0].toLowerCase() +
      '.</b> ' + s.why + (answers[i].check === 'Ask the assistant again' ? ' ' + ASK_AGAIN : '') + '</li>')
    .join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + STATEMENTS.length + '</b></p>';
  content += score >= MASTERY
    ? '<p><b>✓ Mastery reached</b></p>'
    : '<p><b>Review the statements you missed and try again. Mastery is ' + MASTERY + ' of 8.</b></p>';
  content += '<ul><li>Judgment right: ' + judged + ' of 8</li><li>Check right: ' + checked + ' of 8</li></ul>';
  content += '<p>All eight statements were written in the same confident voice, so the tone gave no clue. ' +
    'The key has 4 supported, 3 wrong-value, and 1 invented-source statement. The Hartwell and Ng ' +
    'reference was invented for this exercise.</p>';
  if (missed) content += '<p><b>Statements you missed</b></p><ul>' + missed + '</ul>';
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
    const chosen = (answered ? answers[index].judgment : pending) === JUDGMENTS[i];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(checkSelect, !finished);
  if (answered) checkSelect.attribute('disabled', ''); else checkSelect.removeAttribute('disabled');
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < STATEMENTS.length - 1 ? 'Next statement' : 'Show summary');
  show(retryButton, finished);
  show(summaryPanel, finished);
  layoutControls();
  redraw();
}

function layoutControls() {
  let y = drawHeight + 10;
  if (finished) {
    retryButton.position(10, y);
  } else {
    let x = 10;
    for (const button of judgmentButtons) {
      button.position(x, y);
      x += button.elt.offsetWidth + 6;
    }
    y += 40;
    checkSelect.position(10, y);
    const bx = 10 + checkSelect.elt.offsetWidth + 8;
    commitButton.position(bx, y);
    nextButton.position(bx, y);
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
