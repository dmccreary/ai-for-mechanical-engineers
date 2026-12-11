// Hint Ladder Climber - p5.js MicroSim
// CANVAS_HEIGHT: 645
// Learning objective: use a five-rung hint ladder, one rung at a time, to reach a correct
// torque within 0.0005 N·m on two problems, after first committing an unaided attempt.

let canvasWidth = 400;
let drawHeight = 600;
let controlHeight = 45;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const G = 9.81;
const TOLERANCE = 0.0005;   // N·m
const MASTERY_RUNG = 3;     // correct at rung 3 or lower on both problems
const QUESTION = 'What can you do before asking for any help?';

const RUNG_NAMES = ['Name the idea', 'Ask a guiding question', 'Give the setup', 'Fill in blanks',
  'Show a similar solved problem'];

// Two illustrative problems. The model answer is m g (L/2), rounded to four decimals.
const PROBLEMS = [
  { name: 'A', grams: 40, mm: 200,
    rungs: [
      'This is torque from a weight: force times perpendicular distance.',
      'Where does the weight of a uniform link act, and how far is that point from the shoulder?',
      'Convert 40 g to kilograms, multiply by 9.81 m/s² to get the force, then multiply by the ' +
        'distance in meters.',
      'τ = (0.040 kg)(9.81 m/s²)(__ m)',
      'A solved example: a 25 g link, 150 mm long, gives 0.025 × 9.81 × 0.075 = 0.0184 N·m. ' +
        'Repeat with your numbers.'
    ],
    wrong: [
      { value: 0.0785, text: 'The weight of a uniform link acts at its midpoint, 0.100 m out, not at the end.' },
      { value: 39.2, text: 'The mass must be in kilograms. 40 g is 0.040 kg. (If your mass was in kilograms, ' +
        'the distance was in millimeters: 100 mm is 0.100 m.)' },
      { value: 0.392, text: '0.392 N is a force. A torque is that force times a distance.' }
    ] },
  { name: 'B', grams: 30, mm: 240,
    rungs: [
      'This is torque from a weight: force times perpendicular distance.',
      'Where does the weight of a uniform link act, and how far is that point from the shoulder?',
      'Convert 30 g to kilograms, multiply by 9.81 m/s² to get the force, then multiply by the ' +
        'distance in meters.',
      'τ = (0.030 kg)(9.81 m/s²)(__ m)',
      'A solved example: a 50 g link, 100 mm long, gives 0.050 × 9.81 × 0.050 = 0.0245 N·m. ' +
        'Repeat with your numbers.'
    ],
    wrong: [
      { value: 0.0706, text: 'The weight of a uniform link acts at its midpoint, 0.120 m out, not at the end.' },
      { value: 35.3, text: 'The mass must be in kilograms. 30 g is 0.030 kg. (If your mass was in kilograms, ' +
        'the distance was in millimeters: 120 mm is 0.120 m.)' },
      { value: 0.294, text: '0.294 N is a force. A torque is that force times a distance.' }
    ] }
];

for (const p of PROBLEMS) {
  p.kg = p.grams / 1000;
  p.arm = p.mm / 2000;   // midpoint distance in meters
  p.answer = Math.round(p.kg * G * p.arm * 10000) / 10000;
}

let index = 0;          // which problem is showing
let revealed = 0;       // highest rung revealed on this problem
let attempts = [];      // per problem: list of { raw, value, rung, correct }
let results = [];       // per problem: { rung, missed }
let message = '';       // input problems such as an empty box
let finished = false;
let resetScroll = false;

let answerInput, submitButton, hintButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  answerInput = createInput('');
  answerInput.parent(document.querySelector('main'));
  answerInput.attribute('aria-label', 'Torque in N·m');
  answerInput.attribute('inputmode', 'decimal');
  answerInput.size(80);
  answerInput.style('font-size', '15px');
  answerInput.style('height', '24px');
  answerInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  submitButton = makeButton('Submit', submit);
  hintButton = makeButton('Request rung 1', requestRung);
  nextButton = makeButton('Next problem', nextProblem);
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
  describe('A hint ladder exercise with two torque problems about a uniform link. Type an unaided ' +
    'answer in N·m first. If it is wrong, request hints one rung at a time, from naming the idea to a ' +
    'similar solved problem, and answer again after each rung.', LABEL);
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
  text('Hint Ladder Climber', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const p = PROBLEMS[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const tries = attempts[index];
  const done = results[index] !== undefined;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Problem ' + p.name + ' of 2', margin, y);
  textAlign(RIGHT, TOP);
  text('Rungs shown: ' + revealed + ' of 5', canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  textSize(narrow ? 15 : 17);
  y = drawBox('A uniform link has a mass of ' + p.grams + ' g and a length of ' + p.mm + ' mm. Find the ' +
    'torque of its weight about the shoulder end, in N·m. Use g = 9.81 m/s². (Illustrative numbers.)',
    margin, y, w, 'white', 'steelblue', narrow ? 19 : 23) + 8;

  textSize(small);
  if (tries.length === 0) {
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead);
    textStyle(NORMAL);
    fill('dimgray');
    y = wrapText('Make your own attempt first: type the torque in N·m below and press Submit. ' +
      'The hint ladder unlocks after it.', margin, y, w, lead) + 6;
  }

  y = drawLadder(p, y, w, narrow) + 6;

  // every submitted answer is evidence, so list them
  if (tries.length > 0) {
    textSize(small);
    fill('black');
    const keep = narrow ? 4 : 6;
    const shown = tries.slice(-keep).map(t => t.raw + (t.correct ? ' ✓' : ' ✗') + ' (' +
      (t.rung === 0 ? 'no hint' : 'rung ' + t.rung) + ')');
    y = wrapText('Your answers: ' + (tries.length > keep ? '…, ' : '') + shown.join(', '), margin, y, w, lead) + 4;
  }

  textSize(small);
  const fb = feedback();
  if (fb) {
    y = drawBox(fb.text, margin, y, w, fb.good ? 'honeydew' : 'seashell',
      fb.good ? 'seagreen' : 'chocolate', lead);
    if (fb.next) {
      fill('dimgray');
      y = wrapText(fb.next, margin, y + 4, w, lead);
    }
  } else if (message) {
    fill('firebrick');
    y = wrapText(message, margin, y, w, lead);
  } else if (revealed > 0 && !done) {
    fill('dimgray');
    y = wrapText('Rung ' + revealed + ' is shown. Use it, then submit a new answer.' + (revealed === 5 ?
      ' This is the last rung: a wrong answer now shows the worked solution.' : ''), margin, y, w, lead);
  }
  contentBottom = y;

  // unit label beside the answer box
  if (!done) {
    noStroke();
    fill('black');
    textSize(15);
    textAlign(LEFT, CENTER);
    text('N·m', 10 + answerInput.elt.offsetWidth + 6, drawHeight + 23);
    textAlign(LEFT, TOP);
  }
}

// The five rungs as numbered rows; revealed rungs show their text, the rest stay locked.
// The bold rung name runs into its text to keep the ladder short on narrow screens.
function drawLadder(p, y, w, narrow) {
  const size = narrow ? 14 : 15;
  const lead = size + 4;
  const badge = narrow ? 0 : 30;   // a numbered circle, like a rung, where there is room
  const x0 = margin + 6 + badge;
  const tw = w - 12 - badge;
  textSize(size);
  for (let k = 0; k < 5; k++) {
    const open = k < revealed;
    const body = open ? p.rungs[k] : (k === revealed && attempts[index].length > 0 &&
      !results[index] ? 'Locked. Available after a wrong answer.' : 'Locked.');
    const head = (narrow ? (k + 1) + '. ' : '') + RUNG_NAMES[k] + ':';
    const rows = flowRows(head, body, tw);
    const h = Math.max(rows.length * lead, badge) + 6;
    fill(open ? 'white' : 'whitesmoke');
    stroke(open ? 'steelblue' : 'silver');
    strokeWeight(1);
    rect(margin, y, w, h, 4);
    noStroke();
    if (badge) {
      const cx = margin + 4 + badge / 2;
      const cy = y + 3 + (badge - 6) / 2 + 2;
      fill(open ? 'steelblue' : 'gainsboro');
      circle(cx, cy, badge - 8);
      fill(open ? 'white' : 'dimgray');
      textStyle(BOLD);
      textAlign(CENTER, CENTER);
      text(k + 1, cx, cy);
      textAlign(LEFT, TOP);
    }
    fill(open ? 'black' : 'dimgray');
    const ty = y + 4 + Math.max(0, (badge - 2 - rows.length * lead) / 2);   // center a single line on the badge
    rows.forEach((r, j) => {
      let x = x0;
      if (j === 0) {
        textStyle(BOLD);
        text(head, x, ty);
        x += headWidth(head);
        textStyle(NORMAL);
      }
      text(r, x, ty + j * lead);
    });
    y += h + 3;
  }
  return y - 3;
}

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

// The message for the latest answer, or null
function feedback() {
  const p = PROBLEMS[index];
  const tries = attempts[index];
  const res = results[index];
  if (res && !res.missed) {
    return { good: true, text: '✓ Correct: τ = ' + p.answer.toFixed(4) + ' N·m, reached at rung ' + res.rung +
      '. ' + solution(p) };
  }
  if (tries.length === 0 || message) return null;
  const last = tries[tries.length - 1];
  if (last.rung !== revealed) return null;   // a rung was opened after the last answer
  const known = matchWrong(p, last.value);
  if (res && res.missed) {
    return { good: false, text: '✗ ' + (known ? known + ' ' : 'Not within 0.0005 N·m. ') +
      'This problem is recorded as missed at rung 5. Worked solution: ' + solution(p) };
  }
  return { good: false, text: '✗ ' + (known || 'Not within 0.0005 N·m. Request a hint.'),
    next: 'Try again, or request rung ' + (revealed + 1) + '.' };
}

function solution(p) {
  return 'The weight acts at the midpoint, ' + p.arm.toFixed(3) + ' m from the shoulder, so τ = ' +
    p.kg.toFixed(3) + ' kg × 9.81 m/s² × ' + p.arm.toFixed(3) + ' m = ' + p.answer.toFixed(4) + ' N·m.';
}

// Feedback for a known wrong answer: within 1% of the listed value
function matchWrong(p, v) {
  for (const k of p.wrong) {
    if (Math.abs(v - k.value) <= 0.01 * k.value) return k.text;
  }
  if (v < 0 && Math.abs(Math.abs(v) - p.answer) <= TOLERANCE) {
    return 'Give the size of the torque as a positive number.';
  }
  return null;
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

function readNumber() {
  const raw = String(answerInput.value()).trim().replace(',', '.');
  const m = raw.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
  return m ? { raw: m[0], value: Number(m[0]) } : null;
}

function submit() {
  if (finished || results[index] !== undefined) return;
  const n = readNumber();
  if (!n) {
    message = String(answerInput.value()).trim() === '' ? 'Type your torque in N·m first, such as 0.123.'
      : 'That is not a number. Type the torque in N·m, such as 0.123.';
    refresh();
    return;
  }
  message = '';
  const p = PROBLEMS[index];
  const correct = Math.abs(n.value - p.answer) <= TOLERANCE + 1e-12;
  attempts[index].push({ raw: n.raw, value: n.value, rung: revealed, correct: correct });
  if (correct) {
    results[index] = { rung: revealed, missed: false };
  } else if (revealed === 5) {
    results[index] = { rung: 5, missed: true };
  }
  refresh();
}

// Only the next rung, and only after a wrong answer at the current one
function canRequest() {
  const tries = attempts[index];
  return !finished && results[index] === undefined && revealed < 5 && tries.length > 0 &&
    tries[tries.length - 1].rung === revealed;
}

function requestRung() {
  if (!canRequest()) return;
  revealed++;
  message = '';
  refresh();
}

function nextProblem() {
  if (index < PROBLEMS.length - 1) {
    index++;
    revealed = 0;
    answerInput.value('');
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  revealed = 0;
  attempts = PROBLEMS.map(() => []);
  results = [];
  message = '';
  finished = false;
  answerInput.value('');
  refresh();
}

function showSummary() {
  const rows = PROBLEMS.map((p, i) => {
    const r = results[i];
    const count = r.missed ? '5, missed (worked solution shown)' : r.rung === 0 ? '0, unaided' : String(r.rung);
    return '<li><b>Problem ' + p.name + ':</b> rung ' + count + '. Model answer ' + p.answer.toFixed(4) +
      ' N·m.</li>';
  }).join('');
  const met = results.every(r => !r.missed && r.rung <= MASTERY_RUNG);
  let content = '<p style="font-size:19px"><b>Rung counts</b></p><ul>' + rows + '</ul>';
  content += '<p><b>Fewer rungs mean more of the thinking was yours.</b></p>';
  if (met) {
    content += '<p><b>✓ Mastery reached:</b> both problems correct at rung 3 or lower.</p>';
  } else {
    content += '<p><b>Mastery not yet met.</b> Mastery is a correct answer on both problems at rung 3 or ' +
      'lower. If you needed rung 4 or 5, reread the hint ladder and the uniform-link examples in the ' +
      'chapter, then try again tomorrow.</p>';
  }
  content += '<p style="color:dimgray">Both problems and all numbers are illustrative. g = 9.81 m/s².</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const done = results[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(answerInput, !finished && !done);
  show(submitButton, !finished && !done);
  show(hintButton, !finished && !done && revealed < 5);
  hintButton.html('Request rung ' + Math.min(revealed + 1, 5));
  if (canRequest()) hintButton.removeAttribute('disabled'); else hintButton.attribute('disabled', '');
  show(nextButton, !finished && done);
  nextButton.html(index < PROBLEMS.length - 1 ? 'Next problem' : 'Show summary');
  show(retryButton, finished);
  show(summaryPanel, finished);
  if (resetScroll && finished) {
    summaryPanel.elt.scrollTop = 0;
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y1 = drawHeight + 8;
  if (finished) {
    retryButton.position(10, y1);
  } else if (results[index] !== undefined) {
    nextButton.position(10, y1);
  } else {
    answerInput.position(10, y1 + 1);
    const sx = 10 + answerInput.elt.offsetWidth + 48;
    submitButton.position(sx, y1);
    hintButton.position(sx + submitButton.elt.offsetWidth + 10, y1);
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
