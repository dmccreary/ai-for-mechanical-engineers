// Token Splitter and Estimator - p5.js MicroSim
// CANVAS_HEIGHT: 580
// Learning objective: estimate the token count of a text from its word
// count and content type, within 25% for at least 4 of 5 passages.

let canvasWidth = 400;
let drawHeight = 525;
let controlHeight = 55;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

const TOLERANCE = 0.25;
const MASTERY = 4;

// Each passage is stored as its illustrative token split, with | between tokens.
// The text is the tokens joined together, so the count always matches the chips.
const PASSAGES = [
  { type: 'Plain English prose', short: 'Prose',
    split: 'Before| you| start| a| lab|,| read| the| whole| procedure| once| without| touching| any| parts|.| Notice| which| steps| need| a| partner|,| which| tools| you| must| borrow|,| and| where| the| safety| checks| appear|.| Then| gather| everything| on| the| bench| in| the| order| you| will| use| it|.| This| small| habit| prevents| most| of| the| simple| mistakes| that| students| make| in| their| first| week|.' },
  { type: 'Part numbers and units', short: 'Part numbers',
    split: 'Order| two| MG|996|R| servos|,| one| SG|90|,| and| a| 5| V|,| 3| A| supply|.| Use| M|3| x| 8| mm| screws| for| the| brackets| and| 22| AW|G| wire| for| the| leads|.| The| 606|1|-T|6| link| is| 120| mm| long|,| 20| mm| wide|,| and| 3|.|2| mm| thick|,| so| it| weighs| about| 21| g|.| Label| each| part| with| its| bin|,| such| as| B|-|041|7| or| C|-|112|0|.' },
  { type: 'MicroPython code', short: 'Code',
    split: 'from| machine| import| Pin|,| PWM|\n|import| time|\n|servo| =| PWM|(|Pin|(|15|))|\n|servo|.f|req|(|50|)|\n|servo|.d|uty|_u|16|(|491|5|)| | #| 1|.|5| ms| pulse|:| center|\n|time|.sleep|(|1|)' },
  { type: 'Equations and a calculation', short: 'Equations',
    split: 'Torque| to| hold| the| marker|,| arm| level|:\n|τ| =| m| g| r|\n|τ| =| (|0|.|020| kg|)(|9|.|81| m|/s|²|)(|0|.|150| m|)\n|The| shoulder| ser|vo| needs| 0|.|029|4| N|·|m|.' },
  { type: 'Spanish prose', short: 'Spanish',
    split: 'Antes| de| empezar| el| labor|atorio|,| lee| todo| el| proced|imiento| una| vez| sin| tocar| ninguna| pieza|.| F|í|jate| en| qué| pasos| neces|itan| un| comp|añ|ero|,| qué| herr|amient|as| debes| pedir| prest|adas| y| d|ónde| aparecen| las| revision|es| de| seguridad|.| Después| re|ú|ne| todo| en| la| mesa| en| el| orden| en| que| lo| us|ar|ás|.| Este| peque|ño| h|á|bito| evita| la| mayor|ía| de| los| errores| de| la| primera| semana|.' }
];

for (const p of PASSAGES) {
  p.tokens = p.split.split('|');
  p.text = p.tokens.join('');
  p.words = p.text.trim().split(/\s+/).length;
  p.count = p.tokens.length;
  p.ratio = p.count / p.words;
}

const CHIP_COLORS = ['lightblue', 'moccasin', 'palegreen', 'pink', 'lavender'];

let index = 0;
let estimates = [];       // committed estimate per passage
let finished = false;
let message = '';

let estimateInput, commitButton, nextButton, retryButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  estimateInput = createInput('');
  estimateInput.parent(document.querySelector('main'));
  estimateInput.attribute('aria-label', 'Your token estimate');
  estimateInput.attribute('inputmode', 'numeric');
  estimateInput.size(70);
  estimateInput.style('font-size', '15px');
  estimateInput.style('height', '24px');
  estimateInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); });

  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next passage', nextPassage);
  retryButton = makeButton('Try again', restart);

  noLoop();
  restart();
  describe('A token estimation exercise. Five passages appear one at a time with their word counts. ' +
    'Type an estimate of the token count, commit it, then see the passage split into colored token chips.', LABEL);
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
  text('Token Splitter and Estimator', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawSummary();
    return;
  }

  const p = PASSAGES[index];
  const estimate = estimates[index];
  const committed = estimate !== undefined;
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;

  textSize(16);
  textStyle(BOLD);
  text('Passage ' + (index + 1) + ' of ' + PASSAGES.length + ': ' + p.type, margin, 44);
  textStyle(NORMAL);
  textSize(15);
  let y = 68;
  text('Words: ' + p.words, margin, y);
  textAlign(RIGHT, TOP);
  text('Within 25%: ' + countCorrect() + ' of ' + PASSAGES.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 24;

  if (committed) {
    y = drawChips(p, margin, y, w) + 3;
    noStroke();
    fill('dimgray');
    textSize(13);
    textAlign(RIGHT, TOP);
    text('Illustrative splits; real tokenizers differ.', canvasWidth - margin, y);
    textAlign(LEFT, TOP);
    fill('black');
    y += 20;
    textSize(15);
    drawResult(p, estimate, margin, y, w);
  } else {
    y = drawPassage(p, margin, y, w) + 10;
    textSize(15);
    fill('black');
    const hint = 'Rule of thumb: one token is about 0.75 words. Code, equations, and ' +
      'non-English text usually need more tokens per word.';
    y = wrapText(hint, margin, y, w, 20) + 6;
    if (message) drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', 20);
  }

  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  if (!committed) text(narrow ? 'Your estimate:' : 'Your token estimate:', 10, drawHeight + 27);
  textAlign(LEFT, TOP);
}

// The passage as plain text in a white box, keeping its line breaks
function drawPassage(p, x, y, w) {
  textSize(16);
  const lineHeight = 22;
  let lines = [];
  for (const para of p.text.split('\n')) lines = lines.concat(splitLines(para, w - 24));
  const h = lines.length * lineHeight + 16;
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  lines.forEach((line, n) => text(line, x + 12, y + 9 + n * lineHeight));
  return y + h;
}

// The passage as colored chips, one per token. A token that begins with a
// space starts a little apart; pieces of one word touch.
function drawChips(p, x, y, w) {
  textSize(15);
  const chipH = 22;
  const rowStep = 26;
  const left = x + 10;
  const right = x + w - 10;
  // lay out first so the box can be drawn behind the chips
  const placed = [];
  let cx = left;
  let cy = y + 10;
  p.tokens.forEach((tok, n) => {
    const leadingSpace = tok.startsWith(' ') && tok.trim() !== '';
    const breaks = tok.endsWith('\n');
    let label = tok.replace(/\n/g, '↵');
    if (leadingSpace) label = label.slice(1);
    if (label.trim() === '') label = '␣';
    const chipW = textWidth(label) + 8;
    const gap = leadingSpace ? 7 : 2;
    if (cx > left && cx + gap + chipW > right) {
      cx = left;
      cy += rowStep;
    } else if (cx > left) {
      cx += gap;
    }
    placed.push({ x: cx, y: cy, w: chipW, label: label, color: CHIP_COLORS[n % CHIP_COLORS.length] });
    cx += chipW;
    if (breaks) {
      cx = left;
      cy += rowStep;
    }
  });
  const bottom = (cx === left ? cy : cy + rowStep) + 6;
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, y, w, bottom - y, 8);
  strokeWeight(1);
  for (const c of placed) {
    fill(c.color);
    stroke('gray');
    rect(c.x, c.y, c.w, chipH, 4);
    noStroke();
    fill('black');
    text(c.label, c.x + 4, c.y + 3);
  }
  return bottom;
}

function drawResult(p, estimate, x, y, w) {
  const off = Math.abs(estimate - p.count) / p.count;
  const good = off <= TOLERANCE;
  textStyle(BOLD);
  y = wrapText('Tokens: ' + p.count + '    Tokens per word: ' + p.ratio.toFixed(2) +
    '    Your estimate: ' + estimate, x, y, w, 20) + 6;
  textStyle(NORMAL);
  drawBox(feedbackText(p, estimate), x, y, w, good ? 'honeydew' : 'seashell',
    good ? 'seagreen' : 'chocolate', 20);
}

function feedbackText(p, estimate) {
  const off = Math.abs(estimate - p.count) / p.count;
  const percent = Math.round(off * 100);
  const rule = Math.round(p.words / 0.75);
  const ruleNote = ' The rule of thumb gives ' + p.words + ' / 0.75 = ' + rule + ' tokens.';
  if (off <= TOLERANCE) return '✓ Within 25%: good estimate (off by ' + percent + '%).' + ruleNote;
  if (estimate > p.count) {
    return '✗ Off by ' + percent + '%: your estimate was high. This text used ' +
      p.ratio.toFixed(2) + ' tokens per word.' + ruleNote;
  }
  if (p.short === 'Prose') {
    return '✗ Off by ' + percent + '%: plain English prose uses about 4 tokens for every 3 words.' + ruleNote;
  }
  return '✗ Off by ' + percent + '%: this kind of text uses more tokens per word than prose.' + ruleNote;
}

function drawSummary() {
  const score = countCorrect();
  const w = canvasWidth - 2 * margin;
  textSize(16);
  textStyle(BOLD);
  let y = wrapText('Within 25%: ' + score + ' of ' + PASSAGES.length + '.  ' +
    (score >= MASTERY ? '✓ Mastery reached' : 'Try again to reach ' + MASTERY + '.'), margin, 46, w, 21) + 10;

  // table: content type, words, tokens, tokens per word, your estimate
  const narrow = canvasWidth < 520;
  textSize(narrow ? 14 : 15);
  const cols = [0, 0.33, 0.48, 0.64, 0.82].map(f => margin + f * w);
  const heads = ['Content', 'Words', 'Tokens', 'Per word', 'Yours'];
  heads.forEach((h, i) => text(h, cols[i], y));
  textStyle(NORMAL);
  y += 22;
  stroke('silver');
  line(margin, y - 3, margin + w, y - 3);
  noStroke();
  PASSAGES.forEach((p, i) => {
    const good = Math.abs(estimates[i] - p.count) / p.count <= TOLERANCE;
    fill('black');
    text(p.short, cols[0], y);
    text(p.words, cols[1], y);
    text(p.count, cols[2], y);
    text(p.ratio.toFixed(2), cols[3], y);
    fill(good ? 'seagreen' : 'firebrick');
    text(estimates[i] + (good ? ' ✓' : ' ✗'), cols[4], y);
    y += 22;
  });
  y += 10;

  // which content types used the most tokens per word
  const ranked = PASSAGES.slice().sort((a, b) => b.ratio - a.ratio);
  fill('black');
  textSize(15);
  textStyle(BOLD);
  y = wrapText('Most tokens per word, highest first:', margin, y, w, 20);
  textStyle(NORMAL);
  y = wrapText(ranked.map(p => p.short + ' (' + p.ratio.toFixed(2) + ')').join(', ') + '.',
    margin, y, w, 20) + 10;
  drawBox('Code and equations cost the most per word, so the 0.75-words rule ' +
    'underestimates them. Add at least 20% for equations and much more for code. Token counts ' +
    'also decide what fits in the context window, not only the cost.', margin, y, w, 'white', 'steelblue', 20);
}

// ---------- logic ----------

function countCorrect() {
  return PASSAGES.filter((p, i) =>
    estimates[i] !== undefined && Math.abs(estimates[i] - p.count) / p.count <= TOLERANCE).length;
}

function commit() {
  if (estimates[index] !== undefined || finished) return;
  const value = Math.round(Number(String(estimateInput.value()).replace(/,/g, '').trim()));
  if (!isFinite(value) || value <= 0 || String(estimateInput.value()).trim() === '') {
    message = 'Type a whole number of tokens, then press Commit.';
    redraw();
    return;
  }
  estimates[index] = value;
  message = '';
  refresh();
}

function nextPassage() {
  if (index < PASSAGES.length - 1) {
    index++;
    estimateInput.value('');
  } else {
    finished = true;
  }
  refresh();
}

function restart() {
  index = 0;
  estimates = [];
  finished = false;
  message = '';
  estimateInput.value('');
  refresh();
}

function refresh() {
  const committed = estimates[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(estimateInput, !finished && !committed);
  show(commitButton, !finished && !committed);
  show(nextButton, !finished && committed);
  show(retryButton, finished);
  nextButton.html(index < PASSAGES.length - 1 ? 'Next passage' : 'Show summary');
  layoutControls();
  redraw();
}

function layoutControls() {
  textSize(15);
  const label = canvasWidth < 520 ? 'Your estimate:' : 'Your token estimate:';
  const inputX = 10 + textWidth(label) + 8;
  estimateInput.position(inputX, drawHeight + 14);
  commitButton.position(inputX + estimateInput.elt.offsetWidth + 8, drawHeight + 12);
  nextButton.position(10, drawHeight + 12);
  retryButton.position(10, drawHeight + 12);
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
