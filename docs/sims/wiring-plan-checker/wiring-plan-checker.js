// Wiring Plan Checker - p5.js MicroSim
// CANVAS_HEIGHT: 500
// Learning objective: judge whether each of 11 described Pico wiring plans is
// acceptable under the course's Pico wiring rules.

let canvasWidth = 400;
let drawHeight = 450;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 10;
const QUESTION = 'Does this plan follow the Pico wiring rules?';
const CHOICES = ['Accept', 'Reject'];

// The course rules, from the chapter's GPIO Pin and Checking a Wiring Plan sections
const RULES = [
  'No 5 V signal on a GPIO pin.',
  'Buttons go to ground with Pin.PULL_UP.',
  'Every LED has a series resistor.',
  'Servos and motors use a separate supply with a shared ground.',
  'The physical pin matches the GP number in the code.',
  "A potentiometer's outer legs go to 3V3(OUT) and AGND or GND."
];

// The Pico header, USB connector at the top: [left pin, left label, right label, right pin].
// Same layout on the Pico and the Pico 2 W (checked against Raspberry Pi's pinout).
const PINS = [
  [1, 'GP0', 'VBUS (5 V)', 40], [2, 'GP1', 'VSYS (power in)', 39], [3, 'GND', 'GND', 38],
  [4, 'GP2', '3V3_EN', 37], [5, 'GP3', '3V3(OUT) (3.3 V)', 36], [6, 'GP4', 'ADC_VREF', 35],
  [7, 'GP5', 'GP28 (ADC2)', 34], [8, 'GND', 'AGND', 33], [9, 'GP6', 'GP27 (ADC1)', 32],
  [10, 'GP7', 'GP26 (ADC0)', 31], [11, 'GP8', 'RUN (reset)', 30], [12, 'GP9', 'GP22', 29],
  [13, 'GND', 'GND', 28], [14, 'GP10', 'GP21', 27], [15, 'GP11', 'GP20', 26], [16, 'GP12', 'GP19', 25],
  [17, 'GP13', 'GP18', 24], [18, 'GND', 'GND', 23], [19, 'GP14', 'GP17', 22], [20, 'GP15', 'GP16', 21]
];

// The 11 plans in fixed order; 'pins' are the physical pins highlighted after Commit
const PLANS = [
  { text: "A potentiometer's outer legs go to 3V3(OUT) (pin 36) and AGND (pin 33). Its middle leg goes " +
      'to GP26 (pin 31). The code reads ADC(Pin(26)).',
    choice: 'Accept', pins: [36, 33, 31],
    why: 'The middle leg stays between 0 V and 3.3 V, and GP26 is an analog pin.' },
  { text: "A potentiometer's outer legs go to VBUS (pin 40) and GND (pin 38). Its middle leg goes to " +
      'GP26 (pin 31).',
    choice: 'Reject', pins: [40, 38, 31],
    why: 'VBUS is 5 V, so the middle leg can reach 5 V on a pin that allows 3.3 V.' },
  { text: 'A button goes between GP14 (pin 19) and GND (pin 18). The code uses Pin(14, Pin.IN, Pin.PULL_UP).',
    choice: 'Accept', pins: [19, 18],
    why: 'A button to ground with a pull-up is the course pattern, and GP14 is pin 19.' },
  { text: 'A button goes between GP14 (pin 19) and 3V3(OUT) (pin 36). The code uses ' +
      'Pin(14, Pin.IN, Pin.PULL_DOWN).',
    choice: 'Reject', pins: [19, 36],
    why: 'Our rule is to wire to ground and use a pull-up, because a pull-down can misread on some ' +
      'Pico 2 family chips.' },
  { text: 'A red LED goes from GP15 (pin 20) straight to GND (pin 18), with no resistor.',
    choice: 'Reject', pins: [20, 18],
    why: 'Nothing limits the current through the LED and the pin.' },
  { text: 'A 330 Ω resistor goes from GP15 (pin 20) to the long leg of an LED, and the short leg goes ' +
      'to GND (pin 18).',
    choice: 'Accept', pins: [20, 18],
    why: 'The resistor limits the current to about 3.9 mA.' },
  { text: "A servo's power wire goes to VBUS (pin 40) of the Pico, its ground wire to GND (pin 38), and " +
      'its signal wire to GP16 (pin 21).',
    choice: 'Reject', pins: [40, 38, 21],
    why: "A servo needs a separate supply, not the board's USB supply." },
  { text: "A servo's power wire goes to a separate supply that matches the servo's label. The supply's " +
      "ground, the servo's ground, and Pico GND (pin 38) are joined. The signal wire goes to GP16 (pin 21).",
    choice: 'Accept', pins: [38, 21],
    why: 'A separate supply with a shared ground is the course rule for servos.' },
  { text: 'An HC-SR04 is powered at 5 V. Its echo wire goes straight to GP3 (pin 5).',
    choice: 'Reject', pins: [5],
    why: 'The echo signal is 5 V, and 5 V must never go on a GPIO pin.' },
  { text: 'An HC-SR04 is powered at 5 V. Its echo wire goes through a 2.2 kΩ resistor to GP3 (pin 5), ' +
      'and a 3.3 kΩ resistor joins GP3 to GND (pin 3).',
    choice: 'Accept', pins: [5, 3],
    why: 'The divider lowers 5 V to 5 × 3.3 / (2.2 + 3.3) = 3.0 V at the pin, which is under the 3.3 V ' +
      'limit with margin.' },
  { text: 'The code says led = Pin(15, Pin.OUT). A 330 Ω resistor and LED are wired to physical pin 15.',
    choice: 'Reject', pins: [15, 20],
    why: 'Physical pin 15 is GP11. Pin(15) drives GP15, which is physical pin 20.' }
];

let index = 0;
let answers = [];      // the committed choice per plan (one attempt)
let choice = null;     // selected, not yet committed
let finished = false;
let showTable = false; // narrow screens: the pin table replaces the plan while shown
let resetScroll = false;

let choiceButtons = [];
let commitButton, nextButton, tableButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const name of CHOICES) choiceButtons.push(makeButton(name, () => pick(name)));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next plan', nextPlan);
  tableButton = makeButton('Pin table', toggleTable);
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
  describe('A wiring plan for a Raspberry Pi Pico is described in words, with a table of the 40 ' +
    'header pins beside it (or behind the Pin table button on narrow screens). For each of 11 plans, ' +
    'choose Accept or Reject and press Commit, then read why.', LABEL);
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
  text('Wiring Plan Checker', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  if (wide()) {
    const tw = tableWidth();
    const tx = canvasWidth - margin - tw;
    const planBottom = drawPlan(margin, tx - margin - 14);
    const tableBottom = drawPinTable(tx, 42, tw);
    contentBottom = Math.max(planBottom, tableBottom);
  } else if (showTable) {
    const tw = Math.min(tableWidth(), canvasWidth - 2 * margin);
    contentBottom = drawPinTable((canvasWidth - tw) / 2, 42, tw);
  } else {
    contentBottom = drawPlan(margin, canvasWidth - 2 * margin);
  }
}

function wide() {
  return canvasWidth >= 660;
}

// ---------- the plan and the feedback ----------

function drawPlan(x, w) {
  const plan = PLANS[index];
  const answered = answers[index] !== undefined;
  const small = canvasWidth < 520 ? 14 : 15;
  const lead = small + 5;

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Plan ' + (index + 1) + ' of ' + PLANS.length, x, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + PLANS.length, x + w, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 26;

  textSize(16);
  y = drawBox(plan.text, x, y, w, 'white', 'steelblue', 22) + 10;

  textSize(small);
  textStyle(BOLD);
  fill('black');
  y = wrapText(QUESTION, x, y, w, lead) + 2;
  textStyle(NORMAL);
  if (answered) {
    const right = answers[index] === plan.choice;
    const msg = (right ? '✓ Correct: ' : '✗ Not quite: ') + plan.choice + '. ' + plan.why +
      (right ? '' : ' You chose ' + answers[index] + '.');
    y = drawBox(msg, x, y + 4, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead);
    if (!wide()) {
      textSize(13);
      fill('dimgray');
      y = wrapText('Press Pin table to see the pins in this plan highlighted.', x, y + 6, w, 17);
    }
  } else {
    fill('black');
    const hint = choice ? 'You chose ' + choice + '. Press Commit to lock it in, or change your choice.'
      : 'Choose Accept or Reject, then press Commit. One try per plan.' +
        (wide() ? ' The pin table is on the right.' : ' Press Pin table to look up a pin.');
    y = wrapText(hint, x, y, w, lead);
  }
  return y;
}

// ---------- the pin table ----------

function tableWidth() {
  textSize(13);
  const labelW = Math.max(...PINS.map(r => Math.max(textWidth(r[1]), textWidth(r[2])))) + 12;
  return 2 * 28 + 2 * labelW;
}

function drawPinTable(x, y, w) {
  const rowH = 17;
  const pinW = 28;
  const labelW = (w - 2 * pinW) / 2;
  const marked = answers[index] !== undefined ? PLANS[index].pins : [];

  noStroke();
  fill('black');
  textSize(14);
  textStyle(BOLD);
  textAlign(CENTER, TOP);
  text('Pico pins, USB at the top', x + w / 2, y);
  y += 20;

  fill('white');
  stroke('lightsteelblue');
  rect(x, y, w, rowH * (PINS.length + 1) + 6, 4);
  noStroke();
  textSize(13);
  fill('dimgray');
  textAlign(CENTER, TOP);
  text('Pin', x + pinW / 2, y + 4);
  text('Left', x + pinW + labelW / 2, y + 4);
  text('Right', x + pinW + labelW * 1.5, y + 4);
  text('Pin', x + w - pinW / 2, y + 4);
  textStyle(NORMAL);
  let ry = y + rowH + 4;
  for (const [lp, ll, rl, rp] of PINS) {
    for (const [pin, side] of [[lp, 0], [rp, 1]]) {
      if (marked.includes(pin)) {
        fill('lightyellow');
        stroke('goldenrod');
        const hx = side === 0 ? x + 2 : x + pinW + labelW;
        rect(hx, ry - 1, pinW + labelW - 2, rowH, 3);
        noStroke();
      }
    }
    textAlign(CENTER, TOP);
    fill('dimgray');
    text(String(lp), x + pinW / 2, ry + 1);
    text(String(rp), x + w - pinW / 2, ry + 1);
    fill(labelColor(ll));
    text(ll, x + pinW + labelW / 2, ry + 1);
    fill(labelColor(rl));
    text(rl, x + pinW + labelW * 1.5, ry + 1);
    ry += rowH;
  }
  textAlign(LEFT, TOP);
  return ry + 6;
}

function labelColor(label) {
  if (label.startsWith('VBUS')) return 'firebrick';
  if (label === 'GND' || label === 'AGND') return 'dimgray';
  return 'black';
}

// ---------- interaction ----------

function pick(name) {
  if (answers[index] !== undefined) return;
  choice = name;
  refresh();
}

function commit() {
  if (finished || choice === null || answers[index] !== undefined) return;   // one attempt each
  answers[index] = choice;
  showTable = false;
  refresh();
}

function nextPlan() {
  if (index < PLANS.length - 1) {
    index++;
  } else {
    finished = true;
    showSummary();
  }
  choice = null;
  showTable = false;
  refresh();
}

function toggleTable() {
  showTable = !showTable;
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  choice = null;
  finished = false;
  showTable = false;
  refresh();
}

function countCorrect() {
  return PLANS.filter((p, i) => answers[i] === p.choice).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + PLANS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Re-read the GPIO Pin and Pinout Diagram sections and try again.</b> Mastery is ' +
      MASTERY + ' of ' + PLANS.length + '. A plan is acceptable only if it breaks none of these rules:</p><ul>' +
      RULES.map(r => '<li>' + r + '</li>').join('') + '</ul>';
  }
  const byChoice = CHOICES.map(c => {
    const total = PLANS.filter(p => p.choice === c).length;
    const right = PLANS.filter((p, i) => p.choice === c && answers[i] === c).length;
    return '<li>' + c + ': ' + right + ' of ' + total + '</li>';
  }).join('');
  content += '<p><b>Correct for each choice</b></p><ul>' + byChoice + '</ul>';
  const missed = PLANS.map((p, i) => [p, i]).filter(([p, i]) => answers[i] !== p.choice)
    .map(([p, i]) => '<li><b>Plan ' + (i + 1) + ':</b> ' + p.text + '<br>You said: ' + answers[i] +
      '.<br><b>Key: ' + p.choice + '.</b> ' + p.why + '</li>').join('');
  if (missed) content += '<p><b>Plans you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">Check every real wiring plan against the pinout in Raspberry ' +
    "Pi's data sheet for your board before you power it.</p>";
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  choiceButtons.forEach((button, i) => {
    show(button, !finished && !answered);
    button.style('background', choice === CHOICES[i] ? 'lightsteelblue' : '');
    button.style('font-weight', choice === CHOICES[i] ? 'bold' : 'normal');
  });
  show(commitButton, !finished && !answered);
  if (choice === null) commitButton.attribute('disabled', ''); else commitButton.removeAttribute('disabled');
  show(nextButton, answered);
  nextButton.html(index < PLANS.length - 1 ? 'Next plan' : 'Show summary');
  show(tableButton, !finished && !wide());
  tableButton.html(showTable ? 'Back to plan' : 'Pin table');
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
  for (const button of choiceButtons) {
    button.position(x, y);
    x += button.elt.offsetWidth + 8;
  }
  commitButton.position(x + 10, y);
  nextButton.position(10, y);
  const rightOf = commitButton.elt.style.display !== 'none'
    ? commitButton.elt.offsetLeft + commitButton.elt.offsetWidth
    : nextButton.elt.offsetLeft + nextButton.elt.offsetWidth;
  tableButton.position(Math.max(rightOf + 16, canvasWidth - 10 - tableButton.elt.offsetWidth), y);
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
  refresh();
}

function updateCanvasSize() {
  const container = document.querySelector('main');
  if (container) canvasWidth = Math.floor(container.getBoundingClientRect().width);
}
