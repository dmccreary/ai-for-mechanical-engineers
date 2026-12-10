// Powers of Ten Ruler - p5.js MicroSim
// CANVAS_HEIGHT: 540
// Learning objective: apply order-of-magnitude reasoning to estimate the
// power of ten of 10 everyday and engineering quantities.

let canvasWidth = 400;
let drawHeight = 455;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let sliderLeftMargin = 175;

const MIN_EXPONENT = -6;
const MAX_EXPONENT = 9;
const MASTERY = 8;

const QUANTITIES = [
  { name: 'Thickness of one sheet of printer paper, in m', short: 'Paper thickness',
    value: '1 × 10⁻⁴ m', exponent: -4, typical: true,
    why: 'A sheet is about 0.1 mm, and 0.1 mm = 10⁻⁴ m.' },
  { name: 'Width of a Raspberry Pi Pico board, in m', short: 'Pico width',
    value: '2.1 × 10⁻² m', exponent: -2,
    why: 'The board is 21 mm wide, and 0.021 is nearer 10⁻² than 10⁻¹.' },
  { name: 'Mass of a paperclip, in kg', short: 'Paperclip mass',
    value: '1 × 10⁻³ kg', exponent: -3, typical: true,
    why: 'A paperclip is about 1 g, and 1 g = 10⁻³ kg.' },
  { name: 'Height of a doorway, in m', short: 'Doorway height',
    value: '2.0 m', exponent: 0, typical: true,
    why: 'A door is about 2 m, and 2 is nearer 10⁰ than 10¹.' },
  { name: 'Time between two heartbeats at rest, in s', short: 'Heartbeat gap',
    value: '0.8 s', exponent: 0, typical: true,
    why: 'About 75 beats a minute is 0.8 s between beats, nearer 10⁰ than 10⁻¹.' },
  { name: 'Length of an American football field, in m', short: 'Football field',
    value: '9.144 × 10¹ m', exponent: 2,
    why: '100 yd is 91.44 m, and 91 is nearer 10² than 10¹.' },
  { name: 'Mass of a car, in kg', short: 'Car mass',
    value: '1.5 × 10³ kg', exponent: 3, typical: true,
    why: 'A family car is about 1,500 kg.' },
  { name: 'Number of seconds in one day', short: 'Seconds in a day',
    value: '8.64 × 10⁴ s', exponent: 5,
    why: '24 × 3600 = 86,400, and 8.64 is above 3.16, so it rounds up to 10⁵.' },
  { name: 'Diameter of the Earth, in m', short: 'Earth diameter',
    value: '1.27 × 10⁷ m', exponent: 7,
    why: 'The diameter is about 12,700 km, which is 1.27 × 10⁷ m.' },
  { name: 'Speed of light, in m/s', short: 'Speed of light',
    value: '3.0 × 10⁸ m/s', exponent: 8,
    why: 'The speed is 299,792,458 m/s, which is 3.0 × 10⁸ to two figures.' }
];

let index = 0;
let choices = [];       // committed exponent for each quantity
let finished = false;

let exponentSlider, commitButton, nextButton, restartButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  exponentSlider = createSlider(MIN_EXPONENT, MAX_EXPONENT, 0, 1);
  exponentSlider.parent(document.querySelector('main'));
  exponentSlider.attribute('aria-label', 'Your power of ten exponent');
  exponentSlider.input(() => redraw());

  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next quantity', nextQuantity);
  restartButton = makeButton('Try again', restart);

  noLoop();
  restart();
  describe('An estimation exercise. Use the slider to choose a power of ten for ten ' +
    'quantities, then compare your choice with the true value on a logarithmic ruler.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '16px');
  button.style('height', '30px');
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
  text('Powers of Ten Ruler', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawSummary();
    return;
  }

  const item = QUANTITIES[index];
  const choice = choices[index];
  const committed = choice !== undefined;
  const w = canvasWidth - 2 * margin;

  textSize(15);
  noStroke();
  fill('black');
  text('Quantity ' + (index + 1) + ' of ' + QUANTITIES.length, margin, 44);
  textAlign(RIGHT, TOP);
  text('Within one power of ten: ' + countCorrect() + ' of ' + QUANTITIES.length,
    canvasWidth - margin, canvasWidth < 420 ? 62 : 44);
  textAlign(LEFT, TOP);

  textSize(19);
  let y = drawBox(item.name, margin, 84, w, 'white', 'steelblue', 25) + 10;
  textSize(16);
  textStyle(BOLD);
  wrapText('About what power of ten is this?', margin, y, w, 20);
  textStyle(NORMAL);

  const rulerY = 225;
  const left = margin + 10;
  const right = canvasWidth - margin - 10;
  drawRuler(rulerY, left, right);

  const shown = committed ? choice : exponentSlider.value();
  drawChoiceMarker(exponentX(shown, left, right), rulerY - 14);
  drawMarkerLabel('You: ' + powerOfTen(shown), exponentX(shown, left, right), rulerY - 36);
  if (committed) {
    drawTrueMarker(exponentX(item.exponent, left, right), rulerY);
    drawMarkerLabel('True: ' + powerOfTen(item.exponent), exponentX(item.exponent, left, right), rulerY + 48);

    textSize(16);
    const typical = item.typical ? ' (typical value)' : '';
    textStyle(BOLD);
    let top = wrapText('Value: ' + item.value + typical, margin, rulerY + 68, w, 21) + 4;
    textStyle(NORMAL);
    const good = Math.abs(choice - item.exponent) <= 1;
    drawBox(feedbackText(item, choice), margin, top, w, good ? 'honeydew' : 'seashell',
      good ? 'seagreen' : 'chocolate', 21);
  } else {
    textSize(15);
    wrapText('Move the slider to set the marker, then press Commit. Within one power of ten counts as correct.',
      margin, rulerY + 72, w, 20);
  }

  noStroke();
  fill('black');
  textSize(16);
  textAlign(LEFT, CENTER);
  text('Your exponent: ' + powerOfTen(shown), 10, drawHeight + 22);
  textAlign(LEFT, TOP);
}

function drawRuler(y, left, right) {
  stroke('black');
  strokeWeight(2);
  line(left, y, right, y);
  const step = (right - left) / (MAX_EXPONENT - MIN_EXPONENT);
  for (let e = MIN_EXPONENT; e <= MAX_EXPONENT; e++) {
    const x = exponentX(e, left, right);
    stroke('black');
    strokeWeight(1);
    line(x, y - 6, x, y + 6);
    // label every tick when there is room, otherwise every third one
    if (step >= 36 || e % 3 === 0) {
      noStroke();
      fill('black');
      textSize(14);
      textAlign(CENTER, TOP);
      text(powerOfTen(e), x, y + 12);
    }
  }
  textAlign(LEFT, TOP);
}

function exponentX(e, left, right) {
  return map(e, MIN_EXPONENT, MAX_EXPONENT, left, right);
}

// Learner's choice: an orange diamond. True value: a blue circle.
function drawChoiceMarker(x, y) {
  fill('darkorange');
  stroke('black');
  strokeWeight(1);
  quad(x, y - 9, x + 7, y, x, y + 9, x - 7, y);
}

function drawTrueMarker(x, y) {
  fill('royalblue');
  stroke('black');
  strokeWeight(1);
  circle(x, y, 13);
}

function drawMarkerLabel(label, x, y) {
  noStroke();
  fill('black');
  textSize(15);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  const half = textWidth(label) / 2 + 4;
  text(label, constrain(x, half, canvasWidth - half), y);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
}

function drawSummary() {
  const score = countCorrect();
  const w = canvasWidth - 2 * margin;
  textSize(16);
  textStyle(BOLD);
  let y = wrapText('Within one power of ten: ' + score + ' of ' + QUANTITIES.length + '.  ' +
    (score >= MASTERY ? '✓ Mastery reached' : 'Try again to reach 8.'), margin, 46, w, 21) + 6;
  textStyle(NORMAL);

  // legend
  drawChoiceMarker(margin + 8, y + 9);
  noStroke();
  fill('black');
  textSize(14);
  text('your choice', margin + 20, y + 2);
  drawTrueMarker(margin + 124, y + 9);
  noStroke();
  fill('black');
  text('true order', margin + 136, y + 2);
  y += 30;

  const left = 142;
  const right = canvasWidth - 20;
  const rowHeight = 30;
  const axisY = y + QUANTITIES.length * rowHeight + 4;

  for (let e = MIN_EXPONENT; e <= MAX_EXPONENT; e += 3) {
    const x = exponentX(e, left, right);
    stroke('gainsboro');
    strokeWeight(1);
    line(x, y, x, axisY);
    noStroke();
    fill('black');
    textSize(14);
    textAlign(CENTER, TOP);
    text(powerOfTen(e), x, axisY + 6);
  }

  QUANTITIES.forEach((item, i) => {
    const rowY = y + i * rowHeight + rowHeight / 2;
    noStroke();
    fill('black');
    textSize(14);
    textAlign(LEFT, CENTER);
    text(item.short, 10, rowY);
    const trueX = exponentX(item.exponent, left, right);
    const choiceX = exponentX(choices[i], left, right);
    stroke('gray');
    strokeWeight(2);
    line(trueX, rowY, choiceX, rowY);
    drawTrueMarker(trueX, rowY);
    // draw the diamond smaller on top so an exact match shows both shapes
    fill('darkorange');
    stroke('black');
    strokeWeight(1);
    quad(choiceX, rowY - 5, choiceX + 4, rowY, choiceX, rowY + 5, choiceX - 4, rowY);
  });
  textAlign(LEFT, TOP);
}

// ---------- logic ----------

function powerOfTen(e) {
  const digits = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return '10' + String(e).split('').map(c => digits[c]).join('');
}

function feedbackText(item, choice) {
  const difference = Math.abs(choice - item.exponent);
  const order = item.value + ' is of order ' + powerOfTen(item.exponent);
  if (difference === 0) return '✓ Exact: ' + order + '. ' + item.why;
  if (difference === 1) return '✓ Close: ' + order + '; you chose ' + powerOfTen(choice) + '. ' + item.why;
  return '✗ Off by ' + difference + ' powers of ten: ' + order + '. ' + item.why;
}

function countCorrect() {
  return QUANTITIES.filter((item, i) =>
    choices[i] !== undefined && Math.abs(choices[i] - item.exponent) <= 1).length;
}

// ---------- interaction ----------

function commit() {
  if (choices[index] !== undefined) return;
  choices[index] = exponentSlider.value();
  refresh();
}

function nextQuantity() {
  if (index < QUANTITIES.length - 1) {
    index++;
    exponentSlider.value(0);
  } else {
    finished = true;
  }
  refresh();
}

function restart() {
  index = 0;
  choices = [];
  finished = false;
  exponentSlider.value(0);
  refresh();
}

function refresh() {
  const committed = choices[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(exponentSlider, !finished);
  show(commitButton, !finished && !committed);
  show(nextButton, !finished && committed);
  show(restartButton, finished);
  nextButton.html(index < QUANTITIES.length - 1 ? 'Next quantity' : 'Show summary');
  if (committed) exponentSlider.attribute('disabled', '');
  else exponentSlider.removeAttribute('disabled');
  layoutControls();
  redraw();
}

function layoutControls() {
  exponentSlider.position(sliderLeftMargin, drawHeight + 12);
  exponentSlider.size(canvasWidth - sliderLeftMargin - 20);
  commitButton.position(10, drawHeight + 45);
  nextButton.position(10, drawHeight + 45);
  restartButton.position(10, drawHeight + 45);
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

function wrapText(str, x, y, w, lineHeight) {
  noStroke();
  fill('black');
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  return y;
}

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
