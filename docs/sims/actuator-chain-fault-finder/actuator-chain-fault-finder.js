// Actuator Chain Fault Finder - p5.js MicroSim
// CANVAS_HEIGHT: 580
// Learning objective: attribute each of nine servo and motor symptoms to the failing link in the
// command-to-motion chain and to a hardware, software, or assumption fault, using meter readings.

let canvasWidth = 400;
let drawHeight = 495;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 7;
const QUESTION = 'Which link is failing, and what kind of fault is it?';
const HINT = 'Hint: compare each reading with the prediction in the chapter, and ask which link first disagrees.';

// The six links of the command-to-motion chain, as the chapter's Actuator section names them
const LINKS = ['L1 Program', 'L2 Signal pin and wire', 'L3 Driver', 'L4 Supply', 'L5 Ground join',
  'L6 Actuator and load'];
const LINK_SHORT = [['Program'], ['Signal pin', 'and wire'], ['Driver'], ['Supply'], ['Ground', 'join'],
  ['Actuator', 'and load']];
const CATEGORIES = ['Hardware', 'Software', 'Assumption'];

// What a working chain should read, from the chapter's worked examples.
// Meter on a PWM signal = duty fraction × 3.3 V: 1.5 ms / 20 ms = 7.5 % → 0.2475 V ≈ 0.25 V;
// 2.5 ms / 20 ms = 12.5 % → 0.4125 V ≈ 0.41 V; 50 % duty → 1.65 V.
const PREDICT = {
  servo: 'Working servo chain: about 5.0 V from the separate supply at the servo, ground continuity ' +
    'beeps (supply ground to Pico pin 38), and GP16 (pin 21) averages 0.25 V at 90° (1.5 ms of 20 ms).',
  motor: 'Working motor chain: 6.0 V at the driver, ground continuity beeps (supply ground to Pico pin 23), ' +
    'IN1 on GP18 averages 1.65 V at 50% duty and IN2 on GP19 reads 0.00 V for forward.'
};

// The nine scenarios in fixed order. link and cat index LINKS and CATEGORIES.
const SCENARIOS = [
  { kind: 'servo', setup: 'Servo at 90°. Nothing moves and there is no sound.',
    readings: ['Supply at the servo connector: 0.0 V (the supply switch is on).', 'Ground continuity: beeps.',
      'GP16 to ground: 0.25 V.'],
    link: 3, cat: 0,
    why: 'The signal is present and the grounds are joined, but the servo has no power, so the supply path is broken.' },
  { kind: 'servo', setup: 'Servo at 90°. It twitches and jitters.',
    readings: ['Supply at the servo: 5.0 V.', 'Ground continuity: silent.', 'GP16 to ground: 0.25 V.'],
    link: 4, cat: 0,
    why: 'Power and signal are fine, but without a shared ground the servo has no common zero for the pulse.' },
  { kind: 'servo', setup: 'Servo at 90°. Nothing moves and the program prints no error.',
    readings: ['Supply: 5.0 V.', 'Ground continuity: beeps.', 'GP16 to ground: 0.00 V.',
      'The code contains PWM(Pin(15)).'],
    link: 0, cat: 1,
    why: 'The pulses are on GP15, not GP16, so the code drives the wrong pin.' },
  { kind: 'servo', setup: 'Servo commanded to 0° and 180°. It reaches 90° properly, but it hums and gets warm at the ends.',
    readings: ['Supply: 5.0 V.', 'Ground continuity: beeps.', 'GP16 averages 0.41 V at 180°, from a 2.5 ms pulse.',
      'The data sheet says travel is 1.0 to 2.0 ms.'],
    link: 0, cat: 2,
    why: 'The code assumed a 0.5 to 2.5 ms range, so it commands past the servo\'s travel and the servo pushes on its end stop.' },
  { kind: 'motor', setup: 'DC motor at 50% duty. The motor does not turn.',
    readings: ['Motor supply at the driver: 6.0 V.', 'IN1 averages 1.65 V and IN2 reads 0.00 V.',
      'The driver outputs read 0.0 V.'],
    link: 2, cat: 0,
    why: 'The inputs and supply are right, but the driver produces no output, so the driver is not enabled or has failed (check its data sheet).' },
  { kind: 'motor', setup: 'DC motor. Forward works, but the reverse command makes the motor run forward again.',
    readings: ['During the forward command: IN1 averages 1.65 V and IN2 reads 0.00 V.',
      'During the reverse command: IN1 averages 1.65 V and IN2 reads 0.00 V.'],
    link: 0, cat: 1,
    why: 'The driver received the same inputs both times, so the reverse branch never changes the pins.' },
  { kind: 'motor', setup: 'DC motor at 50% duty. It starts and then slows nearly to a stop when the load is added.',
    readings: ['Motor supply: 6.0 V with the motor free, 3.1 V with the load on.', 'IN1 and IN2 are as commanded.'],
    link: 3, cat: 2,
    why: 'The supply was assumed to deliver the stall current, but it sags under load, so a supply with a higher current rating is needed.' },
  { kind: 'servo', setup: 'Servo at 90°. Nothing moves.',
    readings: ['Supply: 5.0 V.', 'Ground continuity: beeps.', 'GP16 to ground: 0.25 V.',
      'The signal at the servo\'s connector: 0.00 V.'],
    link: 1, cat: 0,
    why: 'The pin outputs the pulse, but it never reaches the servo, so the jumper or its breadboard row is open.' },
  { kind: 'servo', setup: 'Servo at 90° with the arm link attached. It buzzes and sags without reaching the angle.',
    readings: ['Supply under load: 5.0 V.', 'Ground continuity: beeps.', 'GP16 to ground: 0.25 V.',
      'The servo reaches 90° with the link removed.'],
    link: 5, cat: 2,
    why: 'Power and signal are correct, so the servo\'s torque was assumed to be enough for the load, and it is not.' }
];

let index = 0;
let attempts = [];      // number of checks used per scenario (0, 1 or 2)
let firstRight = [];    // true when the first check was right (the score)
let resolved = [];      // true once the scenario is answered or revealed
let message = '';       // feedback for the current scenario
let messageKind = '';   // 'right', 'wrong', 'hint' or 'note'
let finished = false;
let resetScroll = false;

let linkSelect, catSelect, checkButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  linkSelect = makeSelect('Failing link', 'Choose a link', LINKS);
  catSelect = makeSelect('Fault category', 'Choose a kind', CATEGORIES);
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next scenario', nextScenario);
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
  describe('Nine servo and DC motor fault scenarios. Each gives a symptom and illustrative meter readings, ' +
    'with the six-link command-to-motion chain drawn below: program, signal pin and wire, driver, supply, ' +
    'ground join, and actuator and load. Choose the failing link and whether the fault is hardware, ' +
    'software, or a wrong assumption, then press Check. The failing link is marked on the chain after you answer.', LABEL);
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

function makeSelect(aria, placeholder, options) {
  const sel = createSelect();
  sel.parent(document.querySelector('main'));
  sel.attribute('aria-label', aria);
  sel.style('font-size', '15px');
  sel.style('height', '28px');
  sel.option(placeholder, '');
  options.forEach((o, i) => sel.option(o, String(i)));
  sel.changed(() => { if (messageKind !== 'hint') message = ''; redraw(); });
  return sel;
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
  text('Actuator Chain Fault Finder', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) drawScrollHint();
  else drawScenario();
  drawControlLabels();
}

// ---------- the scenario ----------

function drawScenario() {
  const sc = SCENARIOS[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const w = canvasWidth - 2 * margin;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Scenario ' + (index + 1) + ' of ' + SCENARIOS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + SCENARIOS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 25;

  // setup and symptom
  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  y = drawBox(sc.setup, margin, y, w, 'white', 'steelblue', narrow ? 19 : 21) + 6;
  textStyle(NORMAL);

  // what a working chain reads (the chapter's prediction)
  textSize(small);
  fill('dimgray');
  if (!(narrow && resolved[index])) y = wrapText(PREDICT[sc.kind], margin, y, w, lead) + 4;

  // the readings
  y = drawReadings(sc, margin, y, w, small, lead) + 8;

  // the chain
  y = drawChain(sc, margin, y, w, narrow) + 6;

  if (message) {
    const colors = { right: ['honeydew', 'seagreen'], wrong: ['seashell', 'chocolate'],
      hint: ['lightyellow', 'goldenrod'], note: ['lightyellow', 'goldenrod'] }[messageKind];
    textSize(small);
    y = drawBox(message, margin, y, w, colors[0], colors[1], lead) + 4;
  }
  if (!resolved[index] && !message) {
    textSize(16);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y + 2, w, 20);
    textStyle(NORMAL);
  }
  contentBottom = y;
}

function drawReadings(sc, x, y, w, small, lead) {
  textSize(small);
  const lines = [];
  for (const r of sc.readings) {
    splitLines(r, w - 34).forEach((line, k) => lines.push([line, k === 0]));
  }
  const h = 8 + lead + lines.length * lead + 6;
  fill('white');
  stroke('slategray');
  strokeWeight(1);
  rect(x, y, w, h, 8);
  noStroke();
  fill('slategray');
  textStyle(BOLD);
  text('Meter readings (illustrative)', x + 10, y + 7);
  textStyle(NORMAL);
  fill('black');
  let ly = y + 7 + lead;
  for (const [line, first] of lines) {
    if (first) text('•', x + 12, ly);
    text(line, x + 26, ly);
    ly += lead;
  }
  return y + h;
}

// Six boxes in one row (wide) or two rows of three (narrow), joined by arrows
function drawChain(sc, x, y, w, narrow) {
  const perRow = narrow ? 3 : 6;
  const gap = narrow ? 18 : 14;
  const bw = (w - (perRow - 1) * gap) / perRow;
  const bh = 44;
  const done = resolved[index];
  const chosen = linkSelect.value() === '' ? -1 : Number(linkSelect.value());

  if (!narrow) {
    textSize(14);
    textStyle(BOLD);
    fill('black');
    noStroke();
    text('The command-to-motion chain', x, y);
    textStyle(NORMAL);
    y += 20;
  }

  for (let i = 0; i < LINKS.length; i++) {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const bx = x + col * (bw + gap);
    const by = y + row * (bh + 14);
    const unused = i === 2 && sc.kind === 'servo';
    const isFault = done && i === sc.link;
    let bg = 'white';
    let border = 'slategray';
    let weight = 1;
    if (unused) { bg = 'gainsboro'; border = 'darkgray'; }
    if (!done && i === chosen) { bg = 'lightsteelblue'; border = 'steelblue'; weight = 2; }
    if (isFault) { bg = 'mistyrose'; border = 'crimson'; weight = 3; }
    fill(bg);
    stroke(border);
    strokeWeight(weight);
    rect(bx, by, bw, bh, 6);
    // arrow to the next box in the same row
    if (col < perRow - 1 && i < LINKS.length - 1) {
      stroke('dimgray');
      strokeWeight(1.5);
      const ax = bx + bw + 2;
      const ay = by + bh / 2;
      line(ax, ay, ax + gap - 4, ay);
      noStroke();
      fill('dimgray');
      triangle(ax + gap - 3, ay, ax + gap - 9, ay - 4, ax + gap - 9, ay + 4);
    }
    strokeWeight(1);
    noStroke();
    fill(unused ? 'dimgray' : 'black');
    textAlign(CENTER, TOP);
    textSize(13);
    textStyle(BOLD);
    const lab = 'L' + (i + 1) + (isFault ? ' fault' : unused ? ' (not used)' : '');
    text(lab, bx + bw / 2, by + 4);
    textStyle(NORMAL);
    const name = LINK_SHORT[i];
    if (name.length === 1 || textWidth(name.join(' ')) < bw - 8) {
      text(fitText(name.join(' '), bw - 6), bx + bw / 2, by + 23);
    } else {
      text(fitText(name[0], bw - 6), bx + bw / 2, by + 18);
      text(fitText(name[1], bw - 6), bx + bw / 2, by + 31);
    }
    textAlign(LEFT, TOP);
  }
  const rows = Math.ceil(LINKS.length / perRow);
  return y + rows * bh + (rows - 1) * 14;
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  if (!finished) {
    const pos = labelPositions();
    text('Link:', pos.linkX, pos.linkY);
    text('Fault:', pos.catX, pos.catY);
  }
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
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- checking ----------

function check() {
  if (resolved[index]) return;
  const l = linkSelect.value();
  const c = catSelect.value();
  if (l === '' || c === '') {
    message = 'Choose both a failing link and a kind of fault, then press Check.';
    messageKind = 'note';
    redraw();
    return;
  }
  const sc = SCENARIOS[index];
  const linkOK = Number(l) === sc.link;
  const catOK = Number(c) === sc.cat;
  attempts[index]++;
  const answer = LINKS[sc.link] + ', ' + CATEGORIES[sc.cat] + '. ' + sc.why;
  if (linkOK && catOK) {
    resolved[index] = true;
    if (attempts[index] === 1) firstRight[index] = true;
    message = '✓ Correct: ' + answer + (attempts[index] > 1 ? ' (Second try, so it does not count toward the score.)' : '');
    messageKind = 'right';
  } else if (attempts[index] === 1) {
    let which;
    if (linkOK) which = 'Your link is right, but the kind of fault is not.';
    else if (catOK) which = 'Your kind of fault is right, but the link is not.';
    else which = 'Both the link and the kind of fault are wrong.';
    message = '✗ Not quite. ' + which + ' ' + HINT + ' One more try.';
    messageKind = 'hint';
  } else {
    resolved[index] = true;
    message = '✗ Not quite. The answer is ' + answer;
    messageKind = 'wrong';
  }
  refresh();
}

function nextScenario() {
  if (index < SCENARIOS.length - 1) {
    index++;
  } else {
    finished = true;
    showSummary();
  }
  linkSelect.value('');
  catSelect.value('');
  message = '';
  messageKind = '';
  refresh();
}

function restart() {
  index = 0;
  attempts = SCENARIOS.map(() => 0);
  firstRight = SCENARIOS.map(() => false);
  resolved = SCENARIOS.map(() => false);
  message = '';
  messageKind = '';
  finished = false;
  linkSelect.value('');
  catSelect.value('');
  refresh();
}

function countCorrect() {
  return firstRight.filter(r => r).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + SCENARIOS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You used the readings to place each fault in the chain.</p>';
  } else {
    content += '<p><b>Re-read the Actuator and Hardware Fault Isolation sections and try again.</b> Mastery is ' +
      MASTERY + ' of ' + SCENARIOS.length + ' on the first try.</p>';
  }
  content += '<p>Several scenarios share a symptom ("nothing moves"), yet the failing link differs each time. ' +
    'The readings, not the symptom alone, point to the link.</p>';
  const missed = SCENARIOS.map((sc, i) => [sc, i]).filter(([sc, i]) => !firstRight[i])
    .map(([sc, i]) => '<li><b>Scenario ' + (i + 1) + ':</b> ' + sc.setup + '<br><b>Answer: ' + LINKS[sc.link] +
      ', ' + CATEGORIES[sc.cat] + '.</b> ' + sc.why + '</li>').join('');
  if (missed) content += '<p><b>Scenarios you missed on the first try</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">All readings are illustrative. A meter on a PWM signal reads about the ' +
    'duty fraction times 3.3 V: 1.5 ms of 20 ms gives 0.25 V, 2.5 ms gives 0.41 V, and 50% duty gives 1.65 V.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  const done = !finished && resolved[index];
  show(linkSelect, !finished);
  show(catSelect, !finished);
  [linkSelect, catSelect].forEach(s => {
    if (done) s.attribute('disabled', ''); else s.removeAttribute('disabled');
  });
  show(checkButton, !finished && !done);
  show(nextButton, done);
  nextButton.html(index === SCENARIOS.length - 1 ? 'Show summary' : 'Next scenario');
  show(retryButton, finished);
  show(summaryPanel, finished);
  if (resetScroll && finished) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

// Wide: both selects on row 1, buttons on row 2. Narrow: Link on row 1, Fault and the button on row 2.
function labelPositions() {
  textSize(15);
  const linkX = 10;
  const linkSelX = linkX + textWidth('Link:') + 8;
  const wide = linkSelX + linkSelect.elt.offsetWidth + 20 + textWidth('Fault:') + 8 + catSelect.elt.offsetWidth <
    canvasWidth - 10;
  if (wide) {
    const catX = linkSelX + linkSelect.elt.offsetWidth + 20;
    return { wide, linkX, linkY: drawHeight + 22, linkSelX, catX, catY: drawHeight + 22,
      catSelX: catX + textWidth('Fault:') + 8, buttonX: 10, buttonY: drawHeight + 46 };
  }
  const catSelX = 10 + textWidth('Fault:') + 8;
  return { wide, linkX, linkY: drawHeight + 22, linkSelX, catX: 10, catY: drawHeight + 60, catSelX,
    buttonX: catSelX + catSelect.elt.offsetWidth + 14, buttonY: drawHeight + 45 };
}

function layoutControls() {
  const p = labelPositions();
  linkSelect.position(p.linkSelX, drawHeight + 8);
  catSelect.position(p.catSelX, p.catY - 14);
  checkButton.position(p.buttonX, p.buttonY);
  nextButton.position(p.buttonX, p.buttonY);
  retryButton.position(10, drawHeight + 8);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- text helpers ----------

// Shorten a label with an ellipsis if it would overflow its box
function fitText(str, w) {
  if (textWidth(str) <= w) return str;
  while (str.length > 1 && textWidth(str + '…') > w) str = str.slice(0, -1);
  return str + '…';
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
  const h = splitLines(str, w - 20).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  wrapText(str, x + 10, y + 7, w - 20, lineHeight);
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
