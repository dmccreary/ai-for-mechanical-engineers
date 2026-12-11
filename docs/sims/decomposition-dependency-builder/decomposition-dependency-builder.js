// Decomposition Dependency Builder - p5.js MicroSim
// CANVAS_HEIGHT: 625
// Learning objective: organize 6 subproblems of the sensor-pod arm task into
// four rounds by their dependencies.

let canvasWidth = 400;
let drawHeight = 540;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

const TASK = 'Task: Will the Pico-controlled arm hold the sensor pod at a set angle?';
const ROUND_IDEA = 'A round is a set of subproblems that can be worked at the same time, ' +
  'once every answer they need is ready.';
const QUESTION = 'Which round can this subproblem first be solved in?';
const ROUND_RULE = 'The round rule: a subproblem goes in round 1 if it needs nothing. Otherwise it ' +
  'goes one round after the latest round of anything it needs.';
const ROUNDS = 4;
const MASTERY = 5;

// The six subproblems from the chapter, with the key round and the feedback sentence
const SUBS = [
  { id: 'S1', short: 'Torque needed', needs: [], round: 1,
    text: 'Calculate the torque the shoulder needs to hold the pod and link with the arm horizontal',
    why: 'It uses only the givens, so it can start at once.' },
  { id: 'S2', short: 'Data sheet', needs: [], round: 1,
    text: 'Read the servo data sheet for stall torque, supply voltage, and stall current',
    why: 'It needs no other answer, so it runs in the same round as S1.' },
  { id: 'S3', short: 'Pass or fail', needs: ['S1', 'S2'], round: 2,
    text: 'Compare the calculated torque with the requirement of half the stall torque, and decide pass or fail',
    why: 'It needs the torque from S1 and the stall torque from S2, both round 1.' },
  { id: 'S4', short: 'Servo supply', needs: ['S2'], round: 2,
    text: 'Choose a separate servo supply that matches the data sheet voltage and shares ground with the Pico',
    why: 'It needs only the voltage and current from S2, so it is one round after S2.' },
  { id: 'S5', short: 'Pico program', needs: ['S3', 'S4'], round: 3,
    text: 'Write and run the Pico program that moves the servo to the held angle',
    why: 'It needs the pass decision from S3 and the supply and wiring from S4, both round 2.' },
  { id: 'S6', short: 'Measure torque', needs: ['S1', 'S5'], round: 4,
    text: 'Measure the torque the real arm holds and compare it with the calculated value',
    why: 'It needs the calculated torque from S1 and the working arm from S5, which is round 3.' }
];

function subById(id) {
  return SUBS.find(s => s.id === id);
}

let index = 0;          // subproblem being placed
let pending = null;     // round chosen but not committed
let answers = [];       // committed round per subproblem, first try only
let exploring = false;  // after all six: the plan view
let placed = {};        // explore mode: id -> round
let moveId = 'S1';
let lastMove = '';
let message = '';

let roundButtons = [];
let commitButton, nextButton, moveSelect, restoreButton, retryButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (let r = 1; r <= ROUNDS; r++) roundButtons.push(makeButton('Round ' + r, () => chooseRound(r)));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next subproblem', nextSub);

  moveSelect = createSelect();
  moveSelect.parent(document.querySelector('main'));
  for (const s of SUBS) moveSelect.option('Move ' + s.id, s.id);
  moveSelect.attribute('aria-label', 'Subproblem to move');
  moveSelect.style('font-size', '15px');
  moveSelect.style('height', '30px');
  moveSelect.changed(() => { moveId = moveSelect.value(); refresh(); });

  restoreButton = makeButton('Restore the plan', restorePlan);
  retryButton = makeButton('Try again', restart);

  noLoop();
  restart();
  describe('A planning exercise. Six subproblems of a servo arm task appear one at a time, each with ' +
    'the answers it needs. Place each in round 1 to 4, then see the plan drawn with arrows from each ' +
    'needed answer, and move subproblems to see which ones lose their inputs.', LABEL);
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
  text('Decomposition Dependency Builder', canvasWidth / 2, 10);
  textAlign(LEFT, TOP);

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  textSize(narrow ? 15 : 16);
  let y = wrapText(TASK, margin, 42, w, 20);
  textStyle(NORMAL);
  if (exploring) drawPlanView(y + 4);
  else drawQuizView(y + 2);
}

// ---------- quiz view: place S1 to S6 one at a time ----------

function drawQuizView(y) {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const sub = SUBS[index];
  const answered = answers[index] !== undefined;

  textSize(small);
  fill('dimgray');
  y = wrapText(ROUND_IDEA, margin, y, w, lead) + 6;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Subproblem ' + (index + 1) + ' of ' + SUBS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + SUBS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  // the current subproblem and what it needs
  textSize(narrow ? 15 : 16);
  const needs = 'Needs: ' + (sub.needs.length ? sub.needs.join(', ') : 'nothing (only the givens)');
  y = drawBox(sub.id + ': ' + sub.text + '.', margin, y, w, 'white', 'steelblue', narrow ? 20 : 21,
    needs) + 8;

  // the board: committed subproblems sit in their key round; the pending one is dashed
  const chips = [];
  SUBS.forEach((s, i) => {
    if (answers[i] !== undefined) chips.push({ id: s.id, round: s.round, mark: isCorrect(i) ? 'right' : 'wrong' });
  });
  if (!answered && pending) chips.push({ id: sub.id, round: pending, mark: 'pending' });
  const boardH = narrow ? 180 : 150;
  drawBoard(y, boardH, chips, false);
  y += boardH + 8;

  textSize(small);
  if (answered) {
    const right = isCorrect(index);
    const t = (right ? '✓ Correct: round ' : '✗ Not quite: round ') + sub.round + '. ' + sub.why +
      (right ? '' : ' (You chose round ' + answers[index] + '.)');
    drawBox(t, margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead);
  } else if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  } else {
    fill('black');
    textStyle(BOLD);
    y = wrapText(QUESTION, margin, y, w, lead);
    textStyle(NORMAL);
    wrapText(pending ? 'You chose round ' + pending + '. Press Commit to check it. You get one try.'
      : 'Press a round button, then press Commit.', margin, y + 2, w, lead);
  }
}

// ---------- plan view: arrows, parallel pair, and moving subproblems ----------

function drawPlanView(y) {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const score = countCorrect();

  textSize(16);
  textStyle(BOLD);
  fill('black');
  y = wrapText('Correct: ' + score + ' of ' + SUBS.length +
    (score >= MASTERY ? '   ✓ Mastery reached' : '   Try again'), margin, y, w, 21);
  textStyle(NORMAL);
  textSize(small);
  if (score < MASTERY) y = wrapText(ROUND_RULE, margin, y, w, lead);
  const missed = SUBS.map((s, i) => [s, i]).filter(([s, i]) => !isCorrect(i))
    .map(([s, i]) => s.id + ' is round ' + s.round + ' (you said ' + answers[i] + ')');
  if (missed.length) y = wrapText('Missed: ' + missed.join('; ') + '.', margin, y, w, lead);
  fill('darkgoldenrod');
  textStyle(BOLD);
  y = wrapText('Highlighted: S1 and S2 need nothing, so two teammates can do them at the same time.',
    margin, y, w, lead) + 6;
  textStyle(NORMAL);

  // the status message, measured first so the board can take the rest of the height
  const broken = brokenLinks();
  textSize(small);
  let t;
  if (broken.length === 0) {
    t = (lastMove ? lastMove + ' ' : '') + 'Every subproblem has its inputs. ' +
      'Choose a subproblem below and press a round to move it.';
  } else {
    const lost = SUBS.filter(s => broken.some(b => b.to === s.id))
      .map(s => s.id + ' (from ' + broken.filter(b => b.to === s.id).map(b => b.from).join(', ') + ')');
    t = (lastMove ? lastMove + ' ' : '') + 'Lost inputs: ' + lost.join(', ') +
      '. A needed answer must come from an earlier round.';
  }
  const boxH = splitLines(t, w - 24).length * lead + 14;

  const chips = SUBS.map(s => ({ id: s.id, round: placed[s.id], mark: 'plan' }));
  const boardH = Math.max(150, drawHeight - y - boxH - 16);
  drawBoard(y, boardH, chips, true);
  y += boardH + 8;
  drawBox(t, margin, y, w, broken.length ? 'seashell' : 'white', broken.length ? 'firebrick' : 'silver', lead);
}

// Links whose needed answer is not in an earlier round than the subproblem that needs it
function brokenLinks() {
  const out = [];
  for (const s of SUBS) {
    for (const n of s.needs) {
      if (placed[n] >= placed[s.id]) out.push({ from: n, to: s.id });
    }
  }
  return out;
}

// ---------- the board ----------

function drawBoard(top, h, chips, withArrows) {
  const narrow = canvasWidth < 520;
  const gap = 6;
  const colW = (canvasWidth - 2 * margin - (ROUNDS - 1) * gap) / ROUNDS;
  const headerH = 24;
  const colX = r => margin + (r - 1) * (colW + gap);

  // columns
  for (let r = 1; r <= ROUNDS; r++) {
    fill('white');
    stroke('lightsteelblue');
    strokeWeight(1);
    rect(colX(r), top, colW, h, 6);
    noStroke();
    fill('steelblue');
    textSize(14);
    textStyle(BOLD);
    textAlign(CENTER, TOP);
    text('Round ' + r, colX(r) + colW / 2, top + 5);
    textStyle(NORMAL);
    textAlign(LEFT, TOP);
  }

  // chip positions: stacked in ID order inside each column
  const laneSpace = withArrows ? 16 : 0;   // a strip above the chips for long links
  const pos = {};
  for (let r = 1; r <= ROUNDS; r++) {
    const inCol = chips.filter(c => c.round === r);
    const room = h - headerH - 6 - laneSpace;
    const chipH = Math.min(narrow ? 48 : 34, (room - (inCol.length - 1) * 6) / Math.max(1, inCol.length));
    inCol.forEach((c, k) => {
      pos[c.id] = { x: colX(r) + 6, y: top + headerH + laneSpace + k * (chipH + 6), w: colW - 12, h: chipH, chip: c };
    });
  }

  // arrows first, so chips sit on top of them
  if (withArrows) {
    const broken = brokenLinks();
    let lanes = 0;
    for (const s of SUBS) {
      for (const n of s.needs) {
        const ra = placed[n], rb = placed[s.id];
        const bad = broken.some(x => x.from === n && x.to === s.id);
        const usesLane = rb - ra !== 1 && ra !== rb;
        const laneY = top + headerH + 4 + 4 * lanes;
        if (usesLane) lanes++;
        drawLink(pos[n], pos[s.id], ra, rb, laneY, bad);
      }
    }
  }

  for (const id in pos) drawChip(pos[id]);
}

function drawLink(a, b, ra, rb, laneY, bad) {
  const color = bad ? 'firebrick' : 'slategray';
  if (rb - ra === 1) {
    // neighbouring rounds: right side of a to left side of b
    const x1 = a.x + a.w, y1 = a.y + a.h / 2;
    const x2 = b.x - 1, y2 = b.y + b.h / 2;
    const dx = (x2 - x1) / 2;
    bezierArrow(x1, y1, x1 + dx, y1, x2 - dx, y2, x2, y2, color, bad);
  } else if (ra === rb) {
    // same round: loop out to the right
    const x1 = a.x + a.w, y1 = a.y + a.h / 2;
    const x2 = b.x + b.w, y2 = b.y + b.h / 2;
    bezierArrow(x1, y1, x1 + 16, y1, x2 + 16, y2, x2 + 1, y2, color, bad);
  } else {
    // two or more rounds apart, or backwards: over the top, through the strip above the chips
    const x1 = a.x + a.w / 2 + (ra > rb ? -10 : 10), y1 = a.y;
    const x2 = b.x + b.w / 2 + (ra > rb ? 10 : -10), y2 = b.y - 1;
    bezierArrow(x1, y1, x1, laneY - 4, x2, laneY - 4, x2, y2, color, bad);
  }
}

function bezierArrow(x1, y1, cx1, cy1, cx2, cy2, x2, y2, color, dashed) {
  noFill();
  stroke(color);
  strokeWeight(2);
  if (dashed) drawingContext.setLineDash([6, 4]);
  bezier(x1, y1, cx1, cy1, cx2, cy2, x2, y2);
  drawingContext.setLineDash([]);
  // arrowhead along the curve's direction at its end
  let ang = Math.atan2(y2 - cy2, x2 - cx2);
  if (cx2 === x2 && cy2 === y2) ang = Math.atan2(y2 - y1, x2 - x1);
  noStroke();
  fill(color);
  push();
  translate(x2, y2);
  rotate(ang);
  triangle(0, 0, -9, -5, -9, 5);
  pop();
  strokeWeight(1);
}

function drawChip(p) {
  const c = p.chip;
  const sub = subById(c.id);
  let bg = 'white', border = 'steelblue', prefix = '';
  if (c.mark === 'right') { bg = 'honeydew'; border = 'seagreen'; prefix = '✓ '; }
  if (c.mark === 'wrong') { bg = 'seashell'; border = 'chocolate'; prefix = '✗ '; }
  if (c.mark === 'plan') {
    const parallel = c.id === 'S1' || c.id === 'S2';
    const bad = brokenLinks().some(b => b.to === c.id);
    bg = parallel ? 'lightyellow' : 'white';
    border = bad ? 'firebrick' : (parallel ? 'goldenrod' : 'steelblue');
    if (bad) prefix = '✗ ';
  }
  fill(bg);
  stroke(border);
  strokeWeight(c.mark === 'pending' ? 1.5 : 2);
  if (c.mark === 'pending') drawingContext.setLineDash([5, 4]);
  rect(p.x, p.y, p.w, p.h, 5);
  drawingContext.setLineDash([]);
  strokeWeight(1);

  noStroke();
  fill('black');
  const size = 13;
  textSize(size);
  const label = prefix + c.id + ' ' + sub.short;
  const lines = splitLines(label, p.w - 8);
  const lineH = size + 1;
  const shown = lines.slice(0, Math.max(1, Math.floor((p.h - 4) / lineH)));
  let ty = p.y + (p.h - shown.length * lineH) / 2 + 1;
  for (const [k, line] of shown.entries()) {
    textStyle(k === 0 ? BOLD : NORMAL);
    text(line, p.x + 5, ty);
    ty += lineH;
  }
  textStyle(NORMAL);
}

// ---------- logic ----------

function isCorrect(i) {
  return answers[i] !== undefined && answers[i] === SUBS[i].round;
}

function countCorrect() {
  return SUBS.filter((s, i) => isCorrect(i)).length;
}

// ---------- interaction ----------

function chooseRound(r) {
  if (exploring) {
    placed[moveId] = r;
    lastMove = moveId + ' moved to round ' + r + '.';
    refresh();
    return;
  }
  if (answers[index] !== undefined) return;
  pending = r;
  message = '';
  refresh();
}

function commit() {
  if (exploring || answers[index] !== undefined) return;
  if (!pending) {
    message = 'Press a round button first, then press Commit.';
    redraw();
    return;
  }
  answers[index] = pending;
  message = '';
  refresh();
}

function nextSub() {
  if (index < SUBS.length - 1) {
    index++;
    pending = null;
  } else {
    exploring = true;
    restorePlan();
    return;
  }
  refresh();
}

function restorePlan() {
  for (const s of SUBS) placed[s.id] = s.round;
  lastMove = '';
  refresh();
}

function restart() {
  index = 0;
  pending = null;
  answers = [];
  exploring = false;
  message = '';
  lastMove = '';
  moveId = 'S1';
  moveSelect.selected('S1');
  refresh();
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !exploring && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  roundButtons.forEach((button, i) => {
    const r = i + 1;
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = exploring ? placed[moveId] === r : (answered ? answers[index] : pending) === r;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(commitButton, !exploring && !answered);
  show(nextButton, !exploring && answered);
  nextButton.html(index < SUBS.length - 1 ? 'Next subproblem' : 'Show the plan');
  show(moveSelect, exploring);
  show(restoreButton, exploring);
  show(retryButton, exploring);
  layoutControls();
  redraw();
}

function layoutControls() {
  let x = 10;
  const y1 = drawHeight + 8;
  for (const button of roundButtons) {
    button.position(x, y1);
    x += button.elt.offsetWidth + 6;
  }
  const y2 = drawHeight + 46;
  commitButton.position(10, y2);
  nextButton.position(10, y2);
  moveSelect.position(10, y2);
  x = 10 + moveSelect.elt.offsetWidth + 8;
  restoreButton.position(x, y2);
  x += restoreButton.elt.offsetWidth + 8;
  retryButton.position(x, y2);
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

// Draw wrapped text in a rounded box (with an optional bold last line) and return the y below it
function drawBox(str, x, y, w, background, border, lineHeight, boldLine) {
  const lines = splitLines(str, w - 24);
  textStyle(BOLD);
  const extra = boldLine ? splitLines(boldLine, w - 24) : [];
  textStyle(NORMAL);
  const h = (lines.length + extra.length) * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  let ty = wrapText(str, x + 12, y + 9, w - 24, lineHeight);
  if (boldLine) {
    textStyle(BOLD);
    fill('steelblue');
    wrapText(boldLine, x + 12, ty, w - 24, lineHeight);
    textStyle(NORMAL);
  }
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
