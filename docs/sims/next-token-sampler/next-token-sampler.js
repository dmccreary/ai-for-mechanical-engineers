// Next-Token Sampler - p5.js MicroSim
// CANVAS_HEIGHT: 640
// Learning objective: predict how changing the temperature changes the
// spread of sampled next tokens, by ordering low, medium, and high
// temperature from least to most varied output before drawing samples.

let canvasWidth = 400;
let drawHeight = 510;
let controlHeight = 130;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let sliderLeftMargin = 230;

const SAMPLES = 50;
const TEMPS = [
  { name: 'low', t: 0.2 },
  { name: 'medium', t: 1.0 },
  { name: 'high', t: 2.0 }
];

// Illustrative probability tables from the chapter
const PROMPTS = [
  { name: 'Prompt A', text: 'The SI unit of force is the',
    tokens: [' newton', ' pound', ' dyne', ' kilogram', '(everything else)'],
    probs: [0.92, 0.03, 0.02, 0.02, 0.01] },
  { name: 'Prompt B', text: 'The best material for a robot arm link is',
    tokens: [' aluminum', ' carbon', ' steel', ' plastic'],
    probs: [0.40, 0.35, 0.15, 0.10] }
];

const ORDERS = [
  'low, medium, high', 'low, high, medium', 'medium, low, high',
  'medium, high, low', 'high, low, medium', 'high, medium, low'
];
const ORDER_PROMPT = 'Your order, least to most varied';

let promptIndex = 0;
let committedOrder = null;    // e.g. 'low, medium, high'
let counts = [null, null, null];  // per temperature: array of counts, or null
let drawing = null;           // { temp, target, drawn } while a draw animates
let message = '';

let promptSelect, orderSelect, commitButton, tempSlider, drawButton, resetButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  promptSelect = createSelect();
  promptSelect.parent(document.querySelector('main'));
  for (const p of PROMPTS) promptSelect.option(p.name);
  promptSelect.attribute('aria-label', 'Prompt');
  promptSelect.style('font-size', '15px');
  promptSelect.changed(() => { promptIndex = PROMPTS.findIndex(p => p.name === promptSelect.value()); restart(); });

  orderSelect = createSelect();
  orderSelect.parent(document.querySelector('main'));
  orderSelect.option(ORDER_PROMPT);
  for (const o of ORDERS) orderSelect.option(o);
  orderSelect.attribute('aria-label', 'Your order of the temperatures, least to most varied');
  orderSelect.style('font-size', '15px');
  orderSelect.changed(() => { message = ''; redraw(); });

  commitButton = makeButton('Commit order', commitOrder);
  drawButton = makeButton('Draw 50 samples', startDraw);
  resetButton = makeButton('Start over', restart);

  tempSlider = createSlider(0, 2, 1, 1);
  tempSlider.parent(document.querySelector('main'));
  tempSlider.attribute('aria-label', 'Temperature: low, medium, or high');
  tempSlider.input(() => redraw());

  noLoop();
  restart();
  describe('A next-token sampler. A bar chart shows the probability of each next token for a prompt. ' +
    'Commit an order of three temperatures from least to most varied, then draw 50 samples at each ' +
    'temperature and compare the number of distinct tokens.', LABEL);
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

function tempIndex() {
  return Number(tempSlider.value());
}

// Raise each probability to the power 1/T and renormalize
function reshaped(probs, t) {
  const raised = probs.map(p => Math.pow(p, 1 / t));
  const sum = raised.reduce((a, b) => a + b, 0);
  return raised.map(r => r / sum);
}

function draw() {
  if (drawing) stepDraw();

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
  text('Next-Token Sampler', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  const w = canvasWidth - 2 * margin;
  const p = PROMPTS[promptIndex];
  textSize(17);
  textStyle(BOLD);
  let y = wrapText(p.name + ': "' + p.text + ' ___"', margin, 42, w, 22);
  textStyle(NORMAL);

  y = drawLegend(y + 4);
  y = drawBars(y + 4);
  y = drawResults(y + 8);
  drawFeedback(y + 6);
  drawControlLabels();
}

// ---------- chart ----------

function drawLegend(y) {
  textSize(14);
  const t = TEMPS[tempIndex()];
  const items = [
    { color: 'steelblue', label: 'probability at ' + t.name + ' temperature (illustrative)' },
    { color: 'darkorange', label: 'draws out of 50 at ' + t.name }
  ];
  let x = margin;
  for (const item of items) {
    const itemW = 18 + textWidth(item.label) + 16;
    if (x + itemW > canvasWidth - margin && x > margin) {
      x = margin;
      y += 20;
    }
    noStroke();
    fill(item.color);
    rect(x, y + 3, 12, 12);
    fill('black');
    text(item.label, x + 18, y);
    x += itemW;
  }
  return y + 20;
}

function drawBars(y) {
  const p = PROMPTS[promptIndex];
  const ti = tempIndex();
  const probs = reshaped(p.probs, TEMPS[ti].t);
  const c = counts[ti];
  textSize(15);
  const labelW = Math.max(...p.tokens.map(tok => textWidth(tok.trim()))) + 10;
  const barLeft = margin + labelW;
  const barMax = canvasWidth - margin - barLeft - 70;
  const rowH = canvasWidth < 520 ? 34 : 38;
  const barH = canvasWidth < 520 ? 13 : 14;
  p.tokens.forEach((tok, i) => {
    const rowY = y + i * rowH;
    noStroke();
    fill('black');
    textAlign(LEFT, CENTER);
    text(tok.trim(), margin, rowY + rowH / 2 - 2);
    // probability bar
    fill('steelblue');
    rect(barLeft, rowY + 2, Math.max(1, probs[i] * barMax), barH);
    fill('black');
    textSize(14);
    text(formatProb(probs[i]), barLeft + probs[i] * barMax + 6, rowY + 2 + barH / 2);
    // sample bar
    const n = c ? c[i] : 0;
    fill('darkorange');
    if (n > 0) rect(barLeft, rowY + 4 + barH, (n / SAMPLES) * barMax, barH);
    fill('black');
    text(c ? n + '/50' : '', barLeft + (n / SAMPLES) * barMax + 6, rowY + 4 + barH * 1.5);
    textSize(15);
  });
  stroke('gray');
  line(barLeft, y, barLeft, y + p.tokens.length * rowH);
  noStroke();
  textAlign(LEFT, TOP);
  return y + p.tokens.length * rowH;
}

function formatProb(v) {
  if (v > 0 && v < 0.0005) return '<0.001';
  return v.toFixed(3);
}

// One line per temperature: distinct tokens and the top token's count
function drawResults(y) {
  const p = PROMPTS[promptIndex];
  const narrow = canvasWidth < 520;
  textSize(narrow ? 14 : 15);
  const w = canvasWidth - 2 * margin;
  const cols = [0, 0.3, 0.62].map(f => margin + f * w);
  textStyle(BOLD);
  noStroke();
  fill('black');
  text('Temperature', cols[0], y);
  text('Distinct tokens', cols[1], y);
  text(narrow ? 'Top token' : 'Top token (' + p.tokens[0].trim() + ')', cols[2], y);
  textStyle(NORMAL);
  y += 20;
  TEMPS.forEach((t, i) => {
    const c = counts[i];
    fill(i === tempIndex() ? 'black' : 'dimgray');
    text(t.name + ' (' + t.t.toFixed(1) + ')', cols[0], y);
    text(c ? String(distinct(c)) : '—', cols[1], y);
    text(c ? c[0] + '/50' : '—', cols[2], y);
    y += 20;
  });
  fill('black');
  return y;
}

function distinct(c) {
  return c.filter(n => n > 0).length;
}

function drawFeedback(y) {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  textSize(narrow ? 14 : 15);
  const lead = narrow ? 18 : 20;
  if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
    return;
  }
  if (!committedOrder) {
    fill('black');
    wrapText('First predict: which temperature gives the least variety in the next token, ' +
      'and which gives the most? Choose an order and press Commit order.', margin, y, w, lead);
    return;
  }
  if (counts.some(c => c === null)) {
    const left = TEMPS.filter((t, i) => counts[i] === null).map(t => t.name);
    fill('black');
    wrapText('Your order: ' + committedOrder + '. Now draw 50 samples at each temperature. Still to draw: ' +
      left.join(', ') + '.', margin, y, w, lead);
    return;
  }
  const result = verdict();
  drawBox(result.text, margin, y, w, result.good ? 'honeydew' : 'seashell',
    result.good ? 'seagreen' : 'chocolate', lead);
}

function verdict() {
  const p = PROMPTS[promptIndex];
  const d = counts.map(distinct);
  const good = committedOrder === 'low, medium, high';
  const top = TEMPS.map(t => reshaped(p.probs, t.t)[0]);
  let s;
  if (good) {
    s = '✓ Your order matches: higher temperature gave more variety.';
    const notes = [];
    for (let i = 0; i < 2; i++) {
      const a = TEMPS[i].name, b = TEMPS[i + 1].name;
      if (d[i] === d[i + 1]) {
        notes.push(a + ' and ' + b + ' both drew ' + d[i] + ' distinct tokens');
      } else if (d[i] > d[i + 1]) {
        notes.push('by chance ' + a + ' drew more distinct tokens than ' + b);
      }
    }
    if (notes.length > 0) {
      s += ' In this run ' + notes.join(', and ') + '; 50 draws is a small sample. ' +
        'The top token\'s probability still falls: ' +
        top.map(v => v.toFixed(2)).join(', ') + '.';
    }
  } else {
    s = '✗ Not quite: low temperature gave the least variety and high the most. ';
    s += promptIndex === 0
      ? 'At low temperature the top token takes almost all the probability (' + top[0].toFixed(3) + ').'
      : 'At low temperature the top two tokens take almost all the probability (' +
        (reshaped(p.probs, 0.2)[0] + reshaped(p.probs, 0.2)[1]).toFixed(2) + ').';
    s += ' Distinct tokens: ' + d.join(', ') + '.';
  }
  if (promptIndex === 0) {
    s += ' Even at high temperature the top token is common because 0.92 is large.';
  }
  return { good: good, text: s };
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  const t = TEMPS[tempIndex()];
  text('Temperature: ' + t.name + ' (' + t.t.toFixed(1) + ')', 10, drawHeight + 97);
  // the three labeled stops under the slider
  const sx = sliderLeftMargin;
  const sw = canvasWidth - sliderLeftMargin - 20;
  textSize(13);
  fill('dimgray');
  textAlign(LEFT, TOP);
  const wide = sw >= 260;
  text(wide ? 'low 0.2' : 'low', sx, drawHeight + 110);
  textAlign(CENTER, TOP);
  text(wide ? 'medium 1.0' : 'medium', sx + sw / 2, drawHeight + 110);
  textAlign(RIGHT, TOP);
  text(wide ? 'high 2.0' : 'high', sx + sw, drawHeight + 110);
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  if (committedOrder) {
    const x = 10 + drawButton.elt.offsetWidth + 12;
    const label = (canvasWidth < 520 ? 'Order: ' : 'Your order: ') + committedOrder;
    text(label, x, drawHeight + 59);
  }
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function commitOrder() {
  if (committedOrder) return;
  if (orderSelect.value() === ORDER_PROMPT) {
    message = 'Choose an order first, then press Commit order.';
    redraw();
    return;
  }
  committedOrder = orderSelect.value();
  message = '';
  refresh();
}

function startDraw() {
  if (!committedOrder || drawing) return;
  const ti = tempIndex();
  counts[ti] = PROMPTS[promptIndex].tokens.map(() => 0);
  drawing = { temp: ti, drawn: 0 };
  refresh();
  loop();
}

// Add two samples per frame so the histogram fills over about half a second
function stepDraw() {
  const p = PROMPTS[promptIndex];
  const probs = reshaped(p.probs, TEMPS[drawing.temp].t);
  for (let k = 0; k < 2 && drawing.drawn < SAMPLES; k++) {
    const r = random();
    let cumulative = 0;
    let pick = probs.length - 1;
    for (let i = 0; i < probs.length; i++) {
      cumulative += probs[i];
      if (r < cumulative) { pick = i; break; }
    }
    counts[drawing.temp][pick]++;
    drawing.drawn++;
  }
  if (drawing.drawn >= SAMPLES) {
    drawing = null;
    noLoop();
    refresh();
  }
}

function restart() {
  if (drawing) { drawing = null; noLoop(); }
  committedOrder = null;
  counts = [null, null, null];
  message = '';
  orderSelect.selected(ORDER_PROMPT);
  tempSlider.value(1);
  refresh();
}

function refresh() {
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(orderSelect, !committedOrder);
  show(commitButton, !committedOrder);
  show(drawButton, !!committedOrder);
  if (committedOrder) tempSlider.removeAttribute('disabled');
  else tempSlider.attribute('disabled', '');
  if (drawing) {
    drawButton.attribute('disabled', '');
    tempSlider.attribute('disabled', '');
  } else {
    drawButton.removeAttribute('disabled');
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  promptSelect.position(10, drawHeight + 10);
  resetButton.position(10 + promptSelect.elt.offsetWidth + 10, drawHeight + 8);
  orderSelect.position(10, drawHeight + 46);
  commitButton.position(10 + orderSelect.elt.offsetWidth + 8, drawHeight + 44);
  drawButton.position(10, drawHeight + 44);
  tempSlider.position(sliderLeftMargin, drawHeight + 88);
  tempSlider.size(canvasWidth - sliderLeftMargin - 20);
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
