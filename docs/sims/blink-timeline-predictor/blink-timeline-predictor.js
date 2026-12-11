// Blink Timeline Predictor - p5.js MicroSim
// CANVAS_HEIGHT: 600
// Learning objective: execute four short MicroPython blink programs by hand,
// stating whether the onboard LED is on or off at each of 15 stated times.

let canvasWidth = 400;
let drawHeight = 550;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 13;
const QUESTION = 'Is the LED on or off at this time?';

// The three setup lines that come before every program
const SETUP = [
  { code: 'from machine import Pin' },
  { code: 'import time' },
  { code: 'led = Pin("LED", Pin.OUT)' }
];

// Each program body as statements: kind is 'while', 'for', 'value' or 'sleep'.
// Times are kept in whole milliseconds so 0.1 + 0.9 is exactly 1.0 s.
// These four programs were run in python3 against a mock machine.Pin and
// time.sleep; the recorded on and off times match the timelines drawn here.
const PROGRAMS = [
  [ { code: 'while True:', kind: 'while' },
    { code: '    led.value(1)', kind: 'value', v: 1 },
    { code: '    time.sleep(0.5)', kind: 'sleep', ms: 500 },
    { code: '    led.value(0)', kind: 'value', v: 0 },
    { code: '    time.sleep(0.5)', kind: 'sleep', ms: 500 } ],
  [ { code: 'while True:', kind: 'while' },
    { code: '    led.value(1)', kind: 'value', v: 1 },
    { code: '    time.sleep(0.1)', kind: 'sleep', ms: 100 },
    { code: '    led.value(0)', kind: 'value', v: 0 },
    { code: '    time.sleep(0.9)', kind: 'sleep', ms: 900 } ],
  [ { code: 'for i in range(3):', kind: 'for', n: 3 },
    { code: '    led.value(1)', kind: 'value', v: 1 },
    { code: '    time.sleep(0.25)', kind: 'sleep', ms: 250 },
    { code: '    led.value(0)', kind: 'value', v: 0 },
    { code: '    time.sleep(0.25)', kind: 'sleep', ms: 250 } ],
  [ { code: 'while True:', kind: 'while' },
    { code: '    led.value(1)', kind: 'value', v: 1 },
    { code: '    time.sleep(0.5)', kind: 'sleep', ms: 500 },
    { code: '    time.sleep(0.5)', kind: 'sleep', ms: 500 } ]
];

// The 15 questions in fixed order (t in ms from the first statement after the setup lines)
const QUESTIONS = [
  { p: 0, t: 250, answer: 'On', why: 'The first led.value(1) runs at t = 0, and the LED stays on for 0.5 s.' },
  { p: 0, t: 750, answer: 'Off', why: 'At t = 0.5 s led.value(0) runs, and the LED stays off until t = 1.0 s.' },
  { p: 0, t: 1250, answer: 'On', why: 'The cycle is 1.0 s, so t = 1.25 s is 0.25 s into the second cycle, while the LED is on.' },
  { p: 0, t: 2750, answer: 'Off', why: 't = 2.75 s is 0.75 s into the third cycle, while the LED is off.' },
  { p: 1, t: 50, answer: 'On', why: 'The LED is on for the first 0.1 s of each cycle.' },
  { p: 1, t: 500, answer: 'Off', why: 'After 0.1 s the LED is off for the remaining 0.9 s of the cycle.' },
  { p: 1, t: 1050, answer: 'On', why: 'The cycle is 1.0 s, so t = 1.05 s is 0.05 s into the second cycle.' },
  { p: 1, t: 1500, answer: 'Off', why: 't = 1.50 s is 0.5 s into the second cycle, during the off time.' },
  { p: 2, t: 100, answer: 'On', why: 'The first on time lasts from t = 0 to t = 0.25 s.' },
  { p: 2, t: 400, answer: 'Off', why: 'The first off time lasts from t = 0.25 s to t = 0.50 s.' },
  { p: 2, t: 1100, answer: 'On', why: 'The third pass starts at t = 1.0 s, and its on time lasts until t = 1.25 s.' },
  { p: 2, t: 2000, answer: 'Off', why: 'The loop ends at t = 1.5 s after a final led.value(0), and the LED stays off.' },
  { p: 3, t: 250, answer: 'On', why: 'led.value(1) runs at t = 0.' },
  { p: 3, t: 750, answer: 'On', why: 'Nothing ever sets the pin LOW, so the sleeps change nothing.' },
  { p: 3, t: 1250, answer: 'On', why: 'The loop sets the pin HIGH again, and it was never LOW.' }
];

const TIMELINE_MS = 3000;   // every timeline shows t = 0 to 3.0 s

let qIndex = 0;
let answers = [];     // the learner's committed choice per question (one attempt)
let choice = null;    // selected but not yet committed
let finished = false;
let stepIndex = -1;   // -1: no statement stepped yet
let resetScroll = false;

let onButton, offButton, commitButton, nextButton, stepButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  onButton = makeButton('On', () => pick('On'));
  offButton = makeButton('Off', () => pick('Off'));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next question', nextQuestion);
  stepButton = makeButton('Step statement', stepStatement);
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
  describe('A MicroPython blink program is shown with numbered lines. For each of 15 stated times, ' +
    'choose whether the onboard LED is on or off and press Commit. After the last question on each ' +
    'of the four programs, a timeline of on and off periods appears, and Step statement walks through ' +
    'the statements one at a time.', LABEL);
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
  text('Blink Timeline Predictor', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawQuestion();
}

// ---------- the program, the question, and the timeline ----------

function drawQuestion() {
  const w = canvasWidth - 2 * margin;
  const wide = canvasWidth >= 640;
  const small = wide ? 15 : 14;
  const lead = small + 5;
  const q = QUESTIONS[qIndex];
  const answered = answers[qIndex] !== undefined;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text(wide ? 'Program ' + (q.p + 1) + ' of 4:  question ' + (qIndex + 1) + ' of ' + QUESTIONS.length
    : 'Program ' + (q.p + 1) + ' · Q' + (qIndex + 1) + ' of ' + QUESTIONS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + QUESTIONS.length, canvasWidth - margin, y);
  y += 22;
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(14);
  fill('dimgray');
  y = wrapText('t counts from the moment the first statement after the setup lines runs. ' +
    'Only the sleeps take time.', margin, y, w, 18) + 6;

  const lines = SETUP.concat(PROGRAMS[q.p]);
  const codeSize = wide ? 15 : 14;
  const codeW = codeBlockWidth(lines, codeSize);
  const current = timelineShown() && stepIndex >= 0 ? stepEvents(q.p)[stepIndex].line : -1;
  const codeBottom = drawCode(lines, current, margin, y, wide ? codeW : w, codeSize);

  // question and feedback: beside the code when wide, below it when narrow
  let qx = margin;
  let qy = codeBottom + 10;
  let qw = w;
  if (wide) {
    qx = margin + codeW + 14;
    qy = y;
    qw = canvasWidth - margin - qx;
  }
  textSize(wide ? 18 : 17);
  textStyle(BOLD);
  fill('black');
  if (wide) qy = wrapText('At t = ' + fmtTime(q.t) + ' s:', qx, qy, qw, 24);
  qy = wrapText((wide ? '' : 'At t = ' + fmtTime(q.t) + ' s: ') + QUESTION, qx, qy, qw, wide ? 24 : 22) + 6;
  textStyle(NORMAL);
  textSize(small);
  if (answered) {
    const right = answers[qIndex] === q.answer;
    // on narrow screens, shorten the feedback while stepping so the timeline fits
    const brief = !wide && stepIndex >= 0;
    const msg = (right ? '✓ Correct: ' : '✗ Not quite: ') + q.answer + '.' +
      (brief ? '' : ' ' + q.why +
      (right ? '' : ' You chose ' + answers[qIndex] + '.'));
    qy = drawBox(msg, qx, qy, qw, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead);
  } else {
    fill('black');
    const hint = choice ? 'You chose ' + choice + '. Press Commit to lock it in, or change your choice.'
      : 'Choose On or Off below, then press Commit. One try per question.';
    qy = wrapText(hint, qx, qy, qw, lead);
  }

  let bottom = wide ? Math.max(codeBottom, qy) : qy;
  if (timelineShown()) bottom = drawTimeline(q.p, margin, bottom + 12, w, small, lead);
  contentBottom = bottom;
}

// The timeline is revealed once the last question on a program is committed
function timelineShown() {
  const q = QUESTIONS[qIndex];
  const last = qIndex === QUESTIONS.length - 1 || QUESTIONS[qIndex + 1].p !== q.p;
  return last && answers[qIndex] !== undefined;
}

function longestCode(lines) {
  return lines.reduce((m, ln) => Math.max(m, ln.code.length), 0);
}

function codeBlockWidth(lines, size) {
  push();
  textFont('monospace');
  textSize(size);
  const wCode = textWidth('x'.repeat(longestCode(lines))) + size * 2.2 + 22;
  pop();
  return wCode;
}

// Numbered code; the statement being stepped is highlighted
function drawCode(lines, current, x, y, w, size) {
  const rowH = size + 5;
  const h = 10 + lines.length * rowH + 4;
  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, h, 6);
  noStroke();
  let ry = y + 8;
  for (let i = 0; i < lines.length; i++) {
    if (i === current) {
      fill('lightyellow');
      stroke('goldenrod');
      rect(x + 3, ry - 2, w - 6, rowH, 3);
      noStroke();
    }
    push();
    textFont('monospace');
    textSize(size);
    fill('gray');
    text(String(i + 1).padStart(2, ' '), x + 6, ry + 1);
    fill(i < SETUP.length ? 'dimgray' : 'black');
    text(lines[i].code, x + 6 + size * 2.2, ry + 1);
    pop();
    ry += rowH;
  }
  return y + h;
}

// ---------- running a program by the sim's rules ----------

// Every statement the program runs before t = 3.0 s, with its time and the LED state after it
function stepEvents(p) {
  const prog = PROGRAMS[p];
  const offset = SETUP.length;
  const events = [];
  let t = 0;
  let led = null;   // not set yet
  let pass = 0;
  const loop = prog[0];
  while (t < TIMELINE_MS) {
    if (loop.kind === 'for' && pass >= loop.n) {
      events.push({ line: -1, t: t, led: led, text: 'The for loop has finished after ' + loop.n +
        ' passes, at t = ' + fmtTime(t) + ' s. Nothing sets the pin again, so the LED stays ' +
        onOff(led) + ' from here on.' });
      break;
    }
    pass++;
    events.push({ line: offset, t: t, led: led, text: loop.kind === 'for'
      ? 'Line ' + (offset + 1) + ' at t = ' + fmtTime(t) + ' s: the for loop starts pass ' + pass +
        ' (i = ' + (pass - 1) + '). It takes no time, and the LED is ' + stateWord(led) + '.'
      : 'Line ' + (offset + 1) + ' at t = ' + fmtTime(t) + ' s: while True: starts pass ' + pass +
        ' at once. It takes no time, and the LED is ' + stateWord(led) + '.' });
    for (let k = 1; k < prog.length && t < TIMELINE_MS; k++) {
      const s = prog[k];
      const ln = offset + k + 1;
      if (s.kind === 'value') {
        const before = led;
        led = s.v;
        events.push({ line: offset + k, t: t, led: led, text: 'Line ' + ln + ' at t = ' + fmtTime(t) +
          ' s: led.value(' + s.v + ') ' + (before === s.v ? 'runs, but the LED is already ' + onOff(led) +
          ', so nothing changes.' : 'turns the LED ' + onOff(led) + '.') });
      } else {
        events.push({ line: offset + k, t: t, led: led, text: 'Line ' + ln + ' from t = ' + fmtTime(t) +
          ' s to ' + fmtTime(t + s.ms) + ' s: the program waits ' + fmtTime(s.ms) +
          ' s, and the LED stays ' + onOff(led) + '. A sleep never changes the LED.' });
        t += s.ms;
      }
    }
  }
  return events;
}

// The LED state as on/off segments from t = 0 to 3.0 s
function segments(p) {
  const segs = [];
  for (const e of stepEvents(p)) {
    if (e.led === null) continue;
    const last = segs[segs.length - 1];
    if (last && last.led === e.led) continue;
    if (last) last.end = e.t;
    segs.push({ start: e.t, end: TIMELINE_MS, led: e.led });
  }
  return segs;
}

function drawTimeline(p, x, y, w, small, lead) {
  noStroke();
  fill('black');
  textSize(15);
  textStyle(BOLD);
  y = wrapText('Timeline of program ' + (p + 1) + ' (LED on is the raised level)', x, y, w, 20);
  textStyle(NORMAL);

  const left = x + 40;
  const right = x + w - 14;
  const px = t => left + (right - left) * t / TIMELINE_MS;
  const top = y + 18;        // room for the question labels
  const hi = top + 4;
  const lo = top + 40;

  // the on periods, filled
  const segs = segments(p);
  noStroke();
  for (const s of segs) {
    if (s.led === 1) {
      fill('gold');
      rect(px(s.start), hi, px(s.end) - px(s.start), lo - hi);
    }
  }

  // question markers; the ✓ and ✗ marks are dropped if two labels would touch
  textSize(13);
  const here = QUESTIONS.map((q, i) => i).filter(i => QUESTIONS[i].p === p);
  const marks = here.every((i, k) => k === 0 ||
    px(QUESTIONS[i].t) - px(QUESTIONS[here[k - 1]].t) > textWidth('Q15 ✓') + 6);
  QUESTIONS.forEach((q, i) => {
    if (q.p !== p) return;
    const qxp = px(q.t);
    stroke('gray');
    strokeWeight(1);
    drawingContext.setLineDash([3, 3]);
    line(qxp, top - 2, qxp, lo + 4);
    drawingContext.setLineDash([]);
    noStroke();
    fill(answers[i] === q.answer ? 'seagreen' : 'chocolate');
    textSize(13);
    textAlign(CENTER, BOTTOM);
    text('Q' + (i + 1) + (marks ? (answers[i] === q.answer ? ' ✓' : ' ✗') : ''), qxp, top - 2);
    textAlign(LEFT, TOP);
  });

  // level labels
  noStroke();
  fill('dimgray');
  textSize(13);
  textAlign(RIGHT, CENTER);
  text('on', left - 6, hi);
  text('off', left - 6, lo);
  textAlign(LEFT, TOP);

  // the waveform outline
  stroke('black');
  strokeWeight(2.5);
  noFill();
  beginShape();
  segs.forEach(s => {
    const yy = s.led === 1 ? hi : lo;
    vertex(px(s.start), yy);
    vertex(px(s.end), yy);
  });
  endShape();
  strokeWeight(1);

  // time axis
  const ay = lo + 8;
  stroke('gray');
  line(left, ay, right, ay);
  noStroke();
  fill('black');
  textSize(13);
  textAlign(CENTER, TOP);
  for (let t = 0; t <= TIMELINE_MS; t += 500) {
    stroke('gray');
    line(px(t), ay, px(t), ay + 4);
    noStroke();
    text(fmtTime(t), px(t), ay + 6);
  }
  textAlign(LEFT, TOP);
  text('t (s)', x, ay + 6);

  // step cursor
  const events = stepEvents(p);
  if (stepIndex >= 0) {
    const e = events[stepIndex];
    const cx = px(e.t);
    stroke('steelblue');
    strokeWeight(2);
    line(cx, top - 2, cx, lo + 4);
    strokeWeight(1);
    noStroke();
    fill('steelblue');
    triangle(cx - 6, lo + 12, cx + 6, lo + 12, cx, lo + 5);
  }

  y = ay + 26;
  textSize(small);
  fill('black');
  noStroke();
  if (stepIndex >= 0) {
    const e = events[stepIndex];
    y = drawBox('Statement ' + (stepIndex + 1) + ' of ' + events.length + '. ' + e.text, x, y, w,
      'lightyellow', 'goldenrod', lead);
  } else {
    y = wrapText('Press Step statement to run the program one statement at a time and see which ' +
      'line changes the LED.', x, y, w, lead);
  }
  return y;
}

// ---------- interaction ----------

function pick(name) {
  if (answers[qIndex] !== undefined) return;
  choice = name;
  refresh();
}

function commit() {
  if (finished || choice === null || answers[qIndex] !== undefined) return;   // one attempt each
  answers[qIndex] = choice;
  stepIndex = -1;
  refresh();
}

function nextQuestion() {
  if (qIndex < QUESTIONS.length - 1) {
    qIndex++;
  } else {
    finished = true;
    showSummary();
  }
  choice = null;
  stepIndex = -1;
  refresh();
}

function stepStatement() {
  const n = stepEvents(QUESTIONS[qIndex].p).length;
  stepIndex = (stepIndex + 1) % n;
  refresh();
}

function restart() {
  qIndex = 0;
  answers = [];
  choice = null;
  finished = false;
  stepIndex = -1;
  refresh();
}

function countCorrect() {
  return QUESTIONS.filter((q, i) => answers[i] === q.answer).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + QUESTIONS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You ran each loop as a timeline: a led.value() call changes ' +
      'the LED at the instant it runs, and a sleep only waits.</p>';
  } else {
    content += '<p><b>Re-read the Time Delay section and try again.</b> Mastery is ' + MASTERY + ' of ' +
      QUESTIONS.length + '. Only <code>led.value()</code> changes the LED; <code>time.sleep()</code> ' +
      'only waits, and the loop\'s first statement runs at t = 0.</p>';
  }
  const missed = QUESTIONS.map((q, i) => [q, i]).filter(([q, i]) => answers[i] !== q.answer)
    .map(([q, i]) => '<li><b>Question ' + (i + 1) + '</b> (program ' + (q.p + 1) + ', t = ' + fmtTime(q.t) +
      ' s): you said ' + answers[i] + '. <b>Correct: ' + q.answer + '.</b> ' + q.why + '</li>').join('');
  if (missed) content += '<p><b>Questions you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">Times follow the sim\'s rules: each sleep lasts exactly its ' +
    'stated time, and every other statement takes no time. On a real board each period is a little ' +
    'longer.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[qIndex] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(onButton, !finished && !answered);
  show(offButton, !finished && !answered);
  show(commitButton, !finished && !answered);
  for (const [button, name] of [[onButton, 'On'], [offButton, 'Off']]) {
    button.style('background', choice === name ? 'lightsteelblue' : '');
    button.style('font-weight', choice === name ? 'bold' : 'normal');
  }
  if (choice === null) commitButton.attribute('disabled', ''); else commitButton.removeAttribute('disabled');
  show(nextButton, answered);
  nextButton.html(qIndex === QUESTIONS.length - 1 ? 'Show summary'
    : (QUESTIONS[qIndex + 1].p !== QUESTIONS[qIndex].p ? 'Next program' : 'Next question'));
  show(stepButton, answered && timelineShown());
  if (!finished) {
    const n = stepEvents(QUESTIONS[qIndex].p).length;
    stepButton.html(stepIndex === n - 1 ? 'Step from start' : 'Step statement');
  }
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
  onButton.position(10, y);
  offButton.position(10 + onButton.elt.offsetWidth + 8, y);
  commitButton.position(offButton.elt.offsetLeft + offButton.elt.offsetWidth + 18, y);
  nextButton.position(10, y);
  stepButton.position(10 + nextButton.elt.offsetWidth + 12, y);
  retryButton.position(10, y);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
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

// ---------- text helpers ----------

function fmtTime(ms) {
  return (ms / 1000).toFixed(2);
}

function onOff(led) {
  return led === 1 ? 'ON' : 'OFF';
}

function stateWord(led) {
  return led === null ? 'not set yet' : onOff(led);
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
