// AI Circuit Advice Auditor - p5.js MicroSim
// CANVAS_HEIGHT: 590
// Learning objective: judge ten statements from an assistant's wiring and circuit advice as accept or
// reject, and name the fault in each rejected statement, using Ohm's law, power, and the Pico limits.

let canvasWidth = 400;
let drawHeight = 470;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 8;
const FAULTS = ['A: Current too high', 'B: Voltage too high for a pin', 'C: Wrong, mixed, or missing supply',
  'D: Power rating exceeded', 'E: Arithmetic error'];
const RULES = 'Course rules: a Pico pin supplies 5 mA or less; no signal above 3.3 V on a pin; servos and motors ' +
  'get a separate supply with a shared ground; never mix the two arm kits\' supplies; every part stays below its ' +
  'power rating (a typical resistor is 1/4 W, 0.25 W).';

// The ten statements in fixed order. fault is an index into FAULTS, or -1 for Accept.
// trap names the misconception behind the likely wrong choice.
const STATEMENTS = [
  { text: 'On a Raspberry Pi Pico 2 W, put a 100 Ω resistor in series with a red LED (about 2.0 V drop) on GP15. ' +
      'The current is about 13 mA, which any pin can supply.', fault: 0,
    why: '1.3 V / 100 Ω = 13 mA, above the 5 mA course rule, and not every pin should supply it. Use 270 Ω or 330 Ω.',
    trap: 'The arithmetic is right, and that is the problem: a confident number can still break a rule.' },
  { text: 'Put a 1 kΩ resistor in series with a red LED (about 2.0 V drop) on GP15. The current is about 1.3 mA, ' +
      'so the LED is safe but dimmer than with 330 Ω.', fault: -1,
    why: '1.3 V / 1 kΩ = 1.3 mA, under 5 mA, and a smaller current means a dimmer LED.',
    trap: 'A dimmer LED is a trade-off, not a fault. Check the numbers before rejecting.' },
  { text: 'Power the HC-SR04 from VBUS and connect its Echo wire straight to GP3.', fault: 1,
    why: 'The echo signal is about 5 V, above the 3.3 V limit for a pin.',
    trap: 'A sensor powered from 5 V sends 5 V signals; the wire needs a divider.' },
  { text: 'Put a 2.2 kΩ resistor from Echo to GP3 and a 3.3 kΩ resistor from GP3 to GND. The pin sees about 3.0 V.', fault: -1,
    why: '5 V × 3.3/5.5 = 3.00 V, inside the limit.',
    trap: 'This is the chapter\'s preferred divider, and its arithmetic checks out.' },
  { text: 'Power the servo from the 3V3(OUT) pin so you do not need a second supply.', fault: 2,
    why: 'A servo needs its own supply that matches its label, with a shared ground. The pin supplies only a small current.',
    trap: 'Saving a supply is not a reason; the 3V3(OUT) pin cannot run a servo.' },
  { text: 'A 330 Ω resistor across a 12 V supply dissipates 0.44 W, so a 1/4 W resistor is fine.', fault: 3,
    why: '12² / 330 = 0.44 W, which is above 0.25 W, so the resistor is overloaded. The statement\'s own number contradicts its conclusion.',
    trap: 'The 0.44 W is computed correctly; the fault is comparing it with the 0.25 W rating. A part that works for a while can still be overloaded.' },
  { text: 'A 5 V supply across a 220 Ω resistor draws 2.27 mA.', fault: 4,
    why: '5 V / 220 Ω = 22.7 mA. The statement is off by a factor of 10.',
    trap: 'A wrong power of ten is an arithmetic error, not a rounding issue.' },
  { text: 'The Hiwonder kit\'s 12 V adapter fits the Feetech kit\'s controller socket, so use it if the other supply is missing.', fault: 2,
    why: 'Never mix the two kits\' supplies. A plug that fits does not mean the voltage matches.',
    trap: 'A connector that fits is not a supply that matches.' },
  { text: 'Run the servo from its own supply that matches its label. Join that supply\'s ground to Pico GND (pin 38), ' +
      'and send the signal on GP16 (pin 21).', fault: -1,
    why: 'A separate matching supply with a shared ground is the course rule.',
    trap: 'Pin 38 is a GND pin and GP16 is pin 21, so every detail checks out.' },
  { text: 'Before power-up, set the meter to continuity and touch the + and − rails. A steady beep means a short, so fix it first.', fault: -1,
    why: 'A continuity test with the power off is the course check for a short.',
    trap: 'This is the course check for a short, done with the power off.' }
];

let sIndex = 0;
let firstAnswers = [];   // {verdict, fault} first committed answer per statement (scored)
let verdict = null;      // 'Accept' or 'Reject', selected but not yet checked
let replaying = false;   // second look at missed statements, not scored
let replayList = [];
let replayPos = 0;
let replayAnswer = null;
let message = '';
let finished = false;
let resetScroll = false;

let acceptButton, rejectButton, checkButton, nextButton, replayButton, retryButton;
let faultSelect, vInput, rInput, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  acceptButton = makeButton('Accept', () => { verdict = 'Accept'; message = ''; refresh(); });
  rejectButton = makeButton('Reject', () => { verdict = 'Reject'; message = ''; refresh(); });
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next statement', nextStatement);
  replayButton = makeButton('Replay missed', startReplay);
  retryButton = makeButton('Try again', restart);

  faultSelect = createSelect();
  faultSelect.parent(document.querySelector('main'));
  faultSelect.attribute('aria-label', 'Fault in a rejected statement');
  faultSelect.style('font-size', '15px');
  faultSelect.option('Choose a fault', '');
  FAULTS.forEach((f, i) => faultSelect.option(f, String(i)));
  faultSelect.changed(() => { message = ''; refresh(); });

  vInput = makeInput('Calculator voltage in volts', '3.3');    // neutral example: 3.3 V / 1 kΩ = 3.3 mA
  rInput = makeInput('Calculator resistance in ohms', '1000');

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
  describe('Ten statements of wiring and circuit advice written in an assistant\'s style. For each one, ' +
    'choose Accept or Reject, and for a Reject choose the fault: current too high, voltage too high for ' +
    'a pin, wrong or mixed supply, power rating exceeded, or arithmetic error. Press Check to see whether ' +
    'you were right and why. A calculator row gives current and power for a voltage across a resistance. ' +
    'After statement 10 you can replay the ones you missed.', LABEL);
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

function makeInput(aria, value) {
  const input = createInput(value);
  input.parent(document.querySelector('main'));
  input.attribute('aria-label', aria);
  input.attribute('inputmode', 'decimal');
  input.attribute('autocomplete', 'off');
  input.size(52);
  input.style('font-size', '15px');
  input.style('height', '22px');
  input.input(() => redraw());
  return input;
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
  text('AI Circuit Advice Auditor', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished && !replaying) drawScrollHint();
  else drawStatement();
  drawControlLabels();
}

// ---------- the statement ----------

function currentIndex() {
  return replaying ? replayList[replayPos] : sIndex;
}

function answerText(st) {
  return st.fault < 0 ? 'Accept' : 'Reject, ' + FAULTS[st.fault];
}

function isRight(st, a) {
  if (a.verdict === 'Accept') return st.fault < 0;
  return st.fault >= 0 && a.fault === st.fault;
}

function drawStatement() {
  const i = currentIndex();
  const st = STATEMENTS[i];
  const answer = replaying ? replayAnswer : firstAnswers[i];
  const done = answer !== null && answer !== undefined;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;
  const w = canvasWidth - 2 * margin;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text(replaying ? 'Replay ' + (replayPos + 1) + ' of ' + replayList.length + ': statement ' + (i + 1)
    : 'Statement ' + (i + 1) + ' of ' + STATEMENTS.length, margin, y);
  if (!replaying) {
    textAlign(RIGHT, TOP);
    text('Answered: ' + firstAnswers.filter(a => a).length + ' of ' + STATEMENTS.length, canvasWidth - margin, y);
    textAlign(LEFT, TOP);
  }
  textStyle(NORMAL);
  y += 26;

  // the assistant's statement in a chat bubble
  textSize(narrow ? 15 : 16);
  const bubbleLines = splitLines(keepUnits('“' + st.text + '”'), w - 24);
  const bh = 26 + bubbleLines.length * (narrow ? 20 : 22) + 8;
  fill('white');
  stroke('slategray');
  strokeWeight(1.5);
  rect(margin, y, w, bh, 10);
  triangle(margin + 24, y + bh - 1, margin + 40, y + bh - 1, margin + 22, y + bh + 10);
  noStroke();
  fill('white');
  rect(margin + 23, y + bh - 3, 16, 3);
  fill('slategray');
  textSize(13);
  textStyle(BOLD);
  text('Assistant says (an example, not a real product):', margin + 12, y + 8);
  textStyle(NORMAL);
  fill('black');
  textSize(narrow ? 15 : 16);
  let by = y + 26;
  for (const line of bubbleLines) {
    text(line, margin + 12, by);
    by += narrow ? 20 : 22;
  }
  y += bh + 16;

  textSize(16);
  textStyle(BOLD);
  y = wrapText('Would you power this?', margin, y, w, 22) + 2;
  textStyle(NORMAL);
  textSize(small);
  if (!(done && narrow)) y = drawBox(RULES, margin, y, w, 'white', 'lightsteelblue', lead) + 8;

  if (done) {
    const right = isRight(st, answer);
    let msg;
    if (right) {
      msg = '✓ Correct: ' + answerText(st) + '. ' + st.why;
    } else if (answer.verdict === 'Reject' && st.fault >= 0) {
      msg = '✗ Not quite. Reject is right, but the fault is ' + FAULTS[st.fault] + ', not ' + FAULTS[answer.fault] +
        '. ' + st.why;
    } else {
      msg = '✗ Not quite. The answer is ' + answerText(st) + '. ' + st.trap + ' ' + st.why;
    }
    if (replaying) msg += ' (Replay: not scored.)';
    y = drawBox(keepUnits(msg), margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 8;
  } else {
    fill('black');
    y = wrapText('Choose Accept or Reject. For Reject, also choose the fault. Then press Check. ' +
      (replaying ? 'A replay is not scored.' : 'One try counts.'), margin, y, w, lead) + 4;
    if (message) y = drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead) + 6;
  }
  y = drawCalculator(margin, y, w, small, lead);
  contentBottom = y;
}

// Ohm's law calculator: I = V / R and P = V² / R, from the two boxes in the control area
function drawCalculator(x, y, w, small, lead) {
  const v = readNumber(vInput);
  const r = readNumber(rInput);
  let s;
  if (v === null || r === null || r <= 0) {
    s = 'Calculator: type a voltage across a resistor and its resistance in the boxes below.';
  } else {
    const i = v / r;
    s = 'Calculator: ' + fmtNum(v) + ' V across ' + fmtNum(r) + ' Ω gives I = ' + fmtNum(i * 1000) + ' mA and P = ' +
      fmtNum(v * v / r) + ' W.';
  }
  noStroke();
  fill('dimgray');
  textSize(small);
  y = wrapText(keepUnits(s), x, y, w, lead);
  fill('black');
  return y;
}

function drawControlLabels() {
  noStroke();
  textSize(15);
  textAlign(LEFT, CENTER);
  fill('black');
  if (!finished || replaying) {
    const off = verdict !== 'Reject';
    fill(off ? 'gray' : 'black');
    text('Fault:', 10, drawHeight + 59);
  }
  fill('black');
  text('Calculator: V', 10, drawHeight + 95);
  text('V,  R', vInput.x + vInput.elt.offsetWidth + 5, drawHeight + 95);
  text('Ω', rInput.x + rInput.elt.offsetWidth + 5, drawHeight + 95);
  textAlign(LEFT, TOP);
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 59);
  textAlign(LEFT, TOP);
}

// ---------- checking ----------

function check() {
  const i = currentIndex();
  if (verdict === null) {
    message = 'Choose Accept or Reject first.';
    redraw();
    return;
  }
  const fault = faultSelect.value();
  if (verdict === 'Reject' && fault === '') {
    message = 'For a Reject, also choose the fault from the Fault list.';
    redraw();
    return;
  }
  const a = { verdict: verdict, fault: verdict === 'Reject' ? Number(fault) : -1 };
  if (replaying) replayAnswer = a; else firstAnswers[i] = a;
  message = '';
  refresh();
}

function nextStatement() {
  if (replaying) {
    if (replayPos < replayList.length - 1) {
      replayPos++;
      replayAnswer = null;
    } else {
      replaying = false;
      resetScroll = true;
    }
  } else if (sIndex < STATEMENTS.length - 1) {
    sIndex++;
  } else {
    finished = true;
    showSummary();
  }
  verdict = null;
  faultSelect.value('');
  message = '';
  refresh();
}

function startReplay() {
  replayList = STATEMENTS.map((st, i) => i).filter(i => !isRight(STATEMENTS[i], firstAnswers[i]));
  if (replayList.length === 0) return;
  replaying = true;
  replayPos = 0;
  replayAnswer = null;
  verdict = null;
  faultSelect.value('');
  refresh();
}

function restart() {
  sIndex = 0;
  firstAnswers = STATEMENTS.map(() => null);
  verdict = null;
  replaying = false;
  replayAnswer = null;
  message = '';
  finished = false;
  faultSelect.value('');
  refresh();
}

function countCorrect() {
  return firstAnswers.filter((a, i) => a && isRight(STATEMENTS[i], a)).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + STATEMENTS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You checked each statement against the rules and the arithmetic ' +
      'instead of trusting how confident it sounded.</p>';
  } else {
    content += '<p><b>Re-read the sections on the electrical safety check and try again.</b> Mastery is ' + MASTERY +
      ' of ' + STATEMENTS.length + '.</p><p>' + RULES + '</p>';
  }
  const accepts = STATEMENTS.filter(st => st.fault < 0).length;
  content += '<p>The key has ' + accepts + ' Accept and ' + (STATEMENTS.length - accepts) + ' Reject statements, ' +
    'so rejecting everything does not pass.</p>';
  const missed = STATEMENTS.map((st, i) => [st, i]).filter(([st, i]) => !isRight(st, firstAnswers[i]))
    .map(([st, i]) => '<li><b>Statement ' + (i + 1) + ':</b> “' + st.text + '”<br>You said: ' +
      (firstAnswers[i].verdict === 'Accept' ? 'Accept' : 'Reject, ' + FAULTS[firstAnswers[i].fault]) +
      '. <b>Key: ' + answerText(st) + '.</b> ' + st.why + '</li>').join('');
  if (missed) {
    content += '<p><b>Statements you missed</b> (press Replay missed for a second look, not scored)</p><ul>' + missed + '</ul>';
  }
  content += '<p style="color:dimgray">The statements are examples written for this book in the style assistants ' +
    'use, not recordings of any product. Check real advice against the data sheets for your parts.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const active = !finished || replaying;
  const answer = replaying ? replayAnswer : (finished ? null : firstAnswers[sIndex]);
  const done = active && answer !== null && answer !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  [[acceptButton, 'Accept'], [rejectButton, 'Reject']].forEach(([button, v]) => {
    show(button, active);
    const chosen = done ? answer.verdict === v : verdict === v;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    if (done) button.attribute('disabled', ''); else button.removeAttribute('disabled');
  });
  show(faultSelect, active);
  if (done || verdict !== 'Reject') faultSelect.attribute('disabled', ''); else faultSelect.removeAttribute('disabled');
  if (verdict !== 'Reject' && !done) faultSelect.value('');
  show(checkButton, active && !done);
  show(nextButton, done);
  const last = replaying ? replayPos === replayList.length - 1 : sIndex === STATEMENTS.length - 1;
  nextButton.html(last ? 'Show summary' : 'Next statement');
  const anyMissed = finished && STATEMENTS.some((st, i) => !isRight(st, firstAnswers[i]));
  show(replayButton, finished && !replaying && anyMissed);
  show(retryButton, finished && !replaying);
  show(summaryPanel, finished && !replaying);
  if (resetScroll && finished && !replaying) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y = drawHeight + 8;
  acceptButton.position(10, y);
  rejectButton.position(10 + acceptButton.elt.offsetWidth + 8, y);
  const cx = 10 + acceptButton.elt.offsetWidth + 8 + rejectButton.elt.offsetWidth + 16;
  checkButton.position(cx, y);
  nextButton.position(cx, y);
  replayButton.position(10, y);
  retryButton.position(finished && STATEMENTS.some((st, i) => !isRight(st, firstAnswers[i])) ?
    10 + replayButton.elt.offsetWidth + 12 : 10, y);
  textSize(15);
  faultSelect.position(10 + textWidth('Fault:') + 8, drawHeight + 46);
  faultSelect.style('max-width', (canvasWidth - 30 - textWidth('Fault:')) + 'px');
  vInput.position(10 + textWidth('Calculator: V') + 6, drawHeight + 82);
  rInput.position(vInput.x + vInput.elt.offsetWidth + 5 + textWidth('V,  R') + 6, drawHeight + 82);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- formatting ----------

function readNumber(input) {
  const raw = String(input.value()).trim().replace(',', '.');
  if (raw === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(raw)) return null;
  return Number(raw);
}

// Three significant figures, written without exponent notation for everyday sizes
function fmtNum(x) {
  if (x === 0) return '0';
  return String(Number(x.toPrecision(3)));
}

// Keep a number and its unit on one line when text wraps
function keepUnits(str) {
  return str.replace(/(\d) (V|mA|A|W|kΩ|Ω)(?=[\s.,)”]|$)/g, '$1 $2');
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
  const h = splitLines(str, w - 20).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  wrapText(str, x + 10, y + 8, w - 20, lineHeight);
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
