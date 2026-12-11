// Source Trail Ranker - p5.js MicroSim
// CANVAS_HEIGHT: 605
// Learning objective: assess twelve sources across three scenarios by placing each in
// one of three bins (settles it, confirm first, lead only).

let canvasWidth = 400;
let drawHeight = 525;
let controlHeight = 80;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const QUESTION = 'How far can each source take you on this claim?';
const MASTERY = 10;
const TOTAL = 12;

// The three bins and what each lets you do with a source
const BINS = ['Settles it', 'Confirm first', 'Lead only'];
const BIN_MEANING = {
  'Settles it': "you may use the source's value for this claim.",
  'Confirm first': 'use it after checking it against a primary source or a measurement.',
  'Lead only': 'use it to find where to look, not as evidence.'
};

// Three scenarios of four illustrative sources each, with the key bin and the reason
const SCENARIOS = [
  { claim: "The maximum supply voltage of the lab's SV-9 servo (illustrative part)",
    note: '',
    cards: [
      { text: "The manufacturer's SV-9 data sheet, current revision, absolute maximum table",
        brief: "The maker's SV-9 data sheet, current revision",
        bin: 'Settles it', why: "The maker's own document states the limit with its conditions." },
      { text: "A distributor's listing that copies the voltage range and names the data sheet revision",
        brief: "A distributor's listing naming the revision",
        bin: 'Confirm first', why: 'It is a copy with a trail, so match it to the data sheet.' },
      { text: 'A video comment: "I ran mine at 8 V for a week"',
        brief: 'A video comment: "8 V for a week"',
        bin: 'Lead only', why: 'An anecdote on an unnamed unit says nothing about the rating.' },
      { text: 'An assistant reply giving 7.2 V with no document named',
        brief: 'An assistant reply: 7.2 V, no document',
        bin: 'Lead only', why: 'The value may be right, but nothing lets you trace it.' }
    ] },
  { claim: 'The tip deflection formula for a cantilever with an end load',
    note: '',
    cards: [
      { text: "A mechanical engineering handbook's beam table, current edition, with the loading diagram",
        brief: 'A handbook beam table, current edition',
        bin: 'Settles it', why: 'An edited reference shows the case, and the formula is established mechanics.' },
      { text: 'Lecture slides with the formula, no author named, no diagram',
        brief: 'Lecture slides, no author, no diagram',
        bin: 'Confirm first', why: 'Likely right but unaccountable, so match it to a handbook.' },
      { text: 'A forum answer that gives a formula without naming its loading case',
        brief: 'A forum answer with no loading case',
        bin: 'Lead only', why: 'The case is missing, and the same letters could mean a different beam.' },
      { text: 'An assistant reply giving a formula with no source',
        brief: 'An assistant reply with no source',
        bin: 'Lead only', why: 'It may be the formula for a different loading case.' }
    ] },
  { claim: "The voltage on the echo pin of the lab's HC-SR04 module when it is powered at 5 V",
    note: 'Lab rule, whatever the bins say: a 5 V signal never goes to a Pico pin without the divider.',
    cards: [
      { text: 'Your own multimeter reading of the echo pin with the Pico disconnected',
        brief: 'Your own multimeter reading',
        bin: 'Settles it', why: 'It is a measurement on your own module.' },
      { text: 'A seller\'s data sheet copy that does not name the maker of the module',
        brief: "A seller's data sheet copy, maker unnamed",
        bin: 'Confirm first', why: 'Modules sold under one name can differ, so match it to a measurement.' },
      { text: "The Learning MicroPython book's section on 3.3 V and 5 V logic",
        brief: 'The Learning MicroPython logic-level section',
        bin: 'Confirm first', why: 'A trustworthy secondary source, not a measurement of your module.' },
      { text: 'An assistant reply saying "about 5 V"',
        brief: 'An assistant reply: "about 5 V"',
        bin: 'Lead only', why: 'It is a guess about a generic module.' }
    ] }
];

let index = 0;          // which scenario is showing
let placed = [];        // per scenario: array of 4 bin names ('' = not placed)
let checked = [];       // per scenario: true once Check was pressed (locks it)
let finished = false;
let resetScroll = false;

let binSelects = [];
let checkButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (let k = 0; k < 4; k++) {
    const sel = createSelect();
    sel.parent(document.querySelector('main'));
    sel.style('font-size', '15px');
    sel.style('height', '30px');
    sel.attribute('aria-label', 'Bin for source ' + (k + 1));
    sel.changed(() => place(k, sel.value()));
    binSelects.push(sel);
  }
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
  describe('A source-ranking exercise in three scenarios. Each scenario states an engineering claim and ' +
    'shows four sources. Place each source in a bin, Settles it, Confirm first, or Lead only, then press ' +
    'Check to see the key and the reason for each source.', LABEL);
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

// The options of a select name the source, so each select labels itself
function fillSelect(k) {
  const sel = binSelects[k];
  const n = index * 4 + k + 1;
  sel.elt.innerHTML = '';
  sel.option(n + ': choose a bin', '');
  for (const b of BINS) sel.option(n + ': ' + b, b);
  sel.selected(placed[index][k]);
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
  text('Source Trail Ranker', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const sc = SCENARIOS[index];
  const done = checked[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Scenario ' + (index + 1) + ' of ' + SCENARIOS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + TOTAL, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  // the claim
  textSize(narrow ? 15 : 16);
  y = drawBox('Claim: ' + sc.claim + '.', margin, y, w, 'white', 'steelblue', narrow ? 19 : 21) + 4;
  if (sc.note) {
    textSize(small);
    textStyle(BOLD);
    fill('darkgoldenrod');
    y = wrapText(sc.note, margin, y, w, lead);
    textStyle(NORMAL);
  }
  y += 4;

  if (!done) {
    // the question and the three bins
    textSize(small);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead);
    textStyle(NORMAL);
    for (const b of BINS) y = wrapLead(b + ':', BIN_MEANING[b], margin + 8, y, w - 8, lead);
    y += 6;
  }

  // the four source cards
  const size = narrow ? 14 : 15;
  textSize(size);
  for (let k = 0; k < 4; k++) y = drawCard(sc, k, y, w, size + 4, narrow) + 6;

  if (!done) {
    textSize(small);
    fill('dimgray');
    const left = placed[index].filter(b => !b).length;
    y = wrapText(left ? 'Place each source with its select below, then press Check. ' + left +
      ' of 4 not placed yet.' : 'All four placed. You can still change them. Press Check to lock this scenario.',
    margin, y, w, lead);
  }
  contentBottom = y;
}

// One source card: number and bin tag, the source text, and after the check the key and reason
function drawCard(sc, k, y, w, lead, narrow) {
  const card = sc.cards[k];
  const n = index * 4 + k + 1;
  const mine = placed[index][k];
  const done = checked[index];
  const right = done && mine === card.bin;
  const tag = mine ? '[' + mine + ']' : '[not placed]';
  const body = (done && narrow) ? card.brief : card.text;
  const head = n + '. ' + tag;
  const inner = w - 20;

  // measure: the bold head runs into the body on the first line
  const words = headAndBody(head, body);
  const bodyLines = layoutWords(words, inner);
  let fb = '';
  if (done) {
    fb = right ? '✓ Correct: ' + card.bin + '. ' + card.why
      : '✗ Not quite: this belongs under ' + card.bin + '. ' + card.why;
  }
  const fbLines = done ? splitLines(fb, inner) : [];
  const h = (bodyLines.length + fbLines.length) * lead + 10;

  let border = 'silver';
  let bg = 'white';
  if (done) {
    border = right ? 'seagreen' : 'chocolate';
    bg = right ? 'honeydew' : 'seashell';
  } else if (mine) {
    border = 'steelblue';
  }
  fill(bg);
  stroke(border);
  strokeWeight(done || mine ? 2 : 1);
  rect(margin, y, w, h, 6);
  strokeWeight(1);
  noStroke();

  let yy = y + 5;
  for (const lineWords of bodyLines) {
    let x = margin + 10;
    for (const it of lineWords) {
      textStyle(it.bold ? BOLD : NORMAL);
      if (it.bold) fill(tagColor(mine, done, right));
      else fill('black');
      text(it.word, x, yy);
      x += advance(it.word) + advance(' ');
    }
    yy += lead;
  }
  textStyle(NORMAL);
  fill(right ? 'darkgreen' : 'firebrick');
  for (const ln of fbLines) {
    text(ln, margin + 10, yy);
    yy += lead;
  }
  return y + h;
}

function tagColor(mine, done, right) {
  if (done) return right ? 'darkgreen' : 'firebrick';
  return mine ? 'steelblue' : 'gray';
}

function headAndBody(head, body) {
  const words = [];
  for (const word of head.split(' ')) words.push({ word, bold: true });
  for (const word of body.split(' ')) words.push({ word, bold: false });
  return words;
}

// Wrap styled words into lines that fit width w (measured in the style each word is drawn in)
function layoutWords(words, w) {
  const lines = [];
  let line = [];
  let x = 0;
  for (const it of words) {
    textStyle(it.bold ? BOLD : NORMAL);
    const ww = advance(it.word);
    if (line.length && x + ww > w) {
      lines.push(line);
      line = [];
      x = 0;
    }
    line.push(it);
    x += ww + advance(' ');
  }
  if (line.length) lines.push(line);
  textStyle(NORMAL);
  return lines;
}

// A bold lead-in followed by normal text in one wrapped paragraph; returns the y below it
function wrapLead(head, body, x, y, w, lead) {
  const lines = layoutWords(headAndBody(head, body), w);
  noStroke();
  for (const lineWords of lines) {
    let cx = x;
    for (const it of lineWords) {
      textStyle(it.bold ? BOLD : NORMAL);
      fill(it.bold ? 'black' : 'dimgray');
      text(it.word, cx, y);
      cx += advance(it.word) + advance(' ');
    }
    y += lead;
  }
  textStyle(NORMAL);
  return y;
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

// ---------- interaction ----------

function place(k, bin) {
  if (checked[index]) return;
  placed[index][k] = bin;
  refresh();
}

function check() {
  if (checked[index] || placed[index].some(b => !b)) return;
  checked[index] = true;
  refresh();
}

function nextScenario() {
  if (index < SCENARIOS.length - 1) {
    index++;
    for (let k = 0; k < 4; k++) fillSelect(k);
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  placed = SCENARIOS.map(() => ['', '', '', '']);
  checked = SCENARIOS.map(() => false);
  finished = false;
  for (let k = 0; k < 4; k++) fillSelect(k);
  refresh();
}

// correct placements in the scenarios already checked
function countCorrect() {
  let n = 0;
  SCENARIOS.forEach((sc, i) => {
    if (checked[i]) sc.cards.forEach((c, k) => { if (placed[i][k] === c.bin) n++; });
  });
  return n;
}

function showSummary() {
  const score = countCorrect();
  const byBin = BINS.map(b => {
    let total = 0;
    let right = 0;
    SCENARIOS.forEach((sc, i) => sc.cards.forEach((c, k) => {
      if (c.bin === b) { total++; if (placed[i][k] === b) right++; }
    }));
    return '<li>' + b + ': ' + right + ' of ' + total + '</li>';
  }).join('');
  let missed = '';
  SCENARIOS.forEach((sc, i) => sc.cards.forEach((c, k) => {
    if (placed[i][k] !== c.bin) {
      missed += '<li><b>Source ' + (i * 4 + k + 1) + ':</b> ' + c.text + '<br>You placed it under ' +
        placed[i][k] + '.<br><b>Key: ' + c.bin + '.</b> ' + c.why + '</li>';
    }
  }));

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + TOTAL + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the four questions and try again.</b> Mastery is ' + MASTERY + ' of ' + TOTAL +
      '. For each source ask: who stands behind it (accountability), did they measure or make the thing ' +
      '(closeness), does it give conditions and a version, and can you trace it to a primary source?</p>';
  }
  content += '<p><b>Correct for each bin</b> (the key has 3, 4, and 5)</p><ul>' + byBin + '</ul>';
  if (missed) content += '<p><b>Sources you misplaced</b></p><ul>' + missed + '</ul>';
  content += '<p>Whatever the bins say, the lab rule holds: a 5 V signal never goes to a Pico pin ' +
    'without the divider.</p>';
  content += '<p style="color:dimgray">All sources are illustrative, and the SV-9 is not a real product.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const done = checked[index];
  const show = (element, visible) => visible ? element.show() : element.hide();
  // after the check the cards show the placements, so the selects make way for Next
  binSelects.forEach(sel => show(sel, !finished && !done));
  show(checkButton, !finished && !done);
  if (placed[index].every(b => b)) checkButton.removeAttribute('disabled');
  else checkButton.attribute('disabled', '');
  show(nextButton, !finished && done);
  nextButton.html(index < SCENARIOS.length - 1 ? 'Next scenario' : 'Show summary');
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
  } else if (checked[index]) {
    nextButton.position(10, y1);
  } else {
    // the four selects flow left to right; Check follows the last one
    const end = flowControls(binSelects, 10, y1);
    const bw = checkButton.elt.offsetWidth;
    if (end.x + 10 + bw <= canvasWidth - 6) checkButton.position(end.x + 10, end.y);
    else checkButton.position(10, end.y + 36);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place controls left to right, wrapping when needed; return where the last one ends
function flowControls(controls, x, y) {
  let cx = x;
  for (const c of controls) {
    const w = c.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 36;
    }
    c.position(cx, y);
    cx += w + 6;
  }
  return { x: cx - 6, y };
}

// ---------- text helpers ----------

// advance width of a string in the current font (p5 2 textWidth measures the tight ink box)
function advance(str) {
  return drawingContext.measureText(str).width;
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
