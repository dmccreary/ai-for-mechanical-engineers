// Datasheet Claim Reader - p5.js MicroSim
// CANVAS_HEIGHT: 650
// Learning objective: use an illustrative servo data sheet to answer six questions by
// selecting the row that applies to the stated condition and then choosing the verdict.

let canvasWidth = 400;
let drawHeight = 570;
let controlHeight = 80;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 5;
const SHEET_TITLE = 'SV-9 servo data sheet (illustrative, not a real product)';

// The illustrative SV-9 data sheet from the chapter section "Datasheet"
const HEADS = ['Row', 'Parameter', 'Condition', 'Min', 'Typical', 'Max', 'Unit'];
const SHEET = [
  ['1', 'Operating supply voltage', 'Recommended', '4.8', '', '6.0', 'V'],
  ['2', 'Absolute maximum supply voltage', 'Do not exceed', '', '', '7.2', 'V'],
  ['3', 'Stall torque', 'At 4.8 V', '', '0.15', '', 'N·m'],
  ['4', 'Stall torque', 'At 6.0 V', '', '0.18', '', 'N·m'],
  ['5', 'No-load speed', 'At 6.0 V', '', '0.11', '', 's per 60°'],
  ['6', 'Operating temperature', 'Ambient', '0', '', '50', '°C']
];

// Six questions in fixed order; row and answer are the key
const QUESTIONS = [
  { q: 'The lab supply is 5.0 V. Is it a suitable supply?',
    answers: ['Yes, it is inside the recommended range.', 'No, it is below the recommended range.',
      'No, it is above the absolute maximum.'],
    answer: 0, row: 1,
    why: '4.8 V ≤ 5.0 V ≤ 6.0 V, so the supply is inside the recommended range.' },
  { q: 'A student proposes a 9 V battery. What does the data sheet say?',
    answers: ['Acceptable, since a servo is rugged.', 'Acceptable if the servo is not stalled.',
      'Not acceptable, because 9 V exceeds the 7.2 V absolute maximum.'],
    answer: 2, row: 2,
    why: '9 V is above 7.2 V, which is the level at which damage is possible. For design, stay inside ' +
      '4.8 to 6.0 V.' },
  { q: 'Which stall torque do you design with at the 5.0 V lab supply?',
    answers: ['0.18 N·m, the largest value.', '0.15 N·m, the row at 4.8 V.', '0.165 N·m, the average of the rows.'],
    answer: 1, row: 3,
    why: 'The 4.8 V row is the published point at or below the supply, and the 0.18 N·m value belongs to 6.0 V.' },
  { q: 'Is the 0.15 N·m a guaranteed minimum?',
    answers: ['Yes, it is in the table.', 'No, it is a typical value, and the table gives no minimum.',
      'Yes, because it is at 4.8 V.'],
    answer: 1, row: 3,
    why: 'The value is in the Typical column, and a typical value is not a guarantee.' },
  { q: 'How long does a 60° move take at 6.0 V with the arm carrying the pod?',
    answers: ['0.11 s.', 'Longer than 0.11 s, because the value is for no load.',
      '0.11 s, because speed does not depend on load.'],
    answer: 1, row: 5,
    why: 'The speed is a no-load value, and a load slows the servo.' },
  { q: 'The servo sits in an enclosure that reaches 55 °C. Is that inside the specification?',
    answers: ['Yes.', 'Yes, if the servo is not moving.', 'No, the ambient maximum is 50 °C.'],
    answer: 2, row: 6,
    why: '55 °C is above the 50 °C maximum, and the table gives no exception for a stationary servo.' }
];
const LETTERS = ['a', 'b', 'c'];

let index = 0;          // which question is showing
let pendingRow = 0;     // row selected but not checked (0 = none)
let pendingAnswer = -1; // answer selected but not checked
let results = [];       // per question: {row, answer} as checked (one attempt)
let finished = false;
let resetScroll = false;

let rowButtons = [];
let answerButtons = [];
let checkButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (let r = 1; r <= SHEET.length; r++) rowButtons.push(makeButton(String(r), () => chooseRow(r)));
  for (let k = 0; k < 3; k++) answerButtons.push(makeButton('(' + LETTERS[k] + ')', () => chooseAnswer(k)));
  rowButtons.forEach((b, i) => b.attribute('aria-label', 'Row ' + (i + 1)));
  answerButtons.forEach((b, k) => b.attribute('aria-label', 'Answer ' + LETTERS[k]));
  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next question', nextQuestion);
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
  describe('A data sheet reading exercise. An illustrative servo data sheet with six numbered rows is ' +
    'shown with one of six questions. Select the row that answers the question and one of three answers, ' +
    'then press Check to see whether the row and the answer were right and why.', LABEL);
}

function makeButton(label, action) {
  const button = createButton(label);
  button.parent(document.querySelector('main'));
  button.style('font-size', '15px');
  button.style('height', '30px');
  button.style('padding', '0 8px');
  button.style('min-width', '34px');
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
  text('Datasheet Claim Reader', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  drawControlLabels();
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = QUESTIONS[index];
  const result = results[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Question ' + (index + 1) + ' of ' + QUESTIONS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + QUESTIONS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 24;

  textSize(small);
  fill('dimgray');
  y = wrapText(SHEET_TITLE, margin, y, w, lead) + 2;
  y = drawSheet(result, y, w, narrow) + 10;

  // the question and its three answers
  textSize(narrow ? 15 : 16);
  textStyle(BOLD);
  fill('black');
  y = wrapText(item.q, margin, y, w, narrow ? 19 : 21) + 4;
  textStyle(NORMAL);
  textSize(small);
  for (let k = 0; k < 3; k++) y = drawAnswer(item, result, k, y, w, lead) + 2;
  y += 6;

  if (result) {
    const right = isCorrect(index);
    textSize(small);
    y = drawBox(feedback(index), margin, y, w, right ? 'honeydew' : 'seashell',
      right ? 'seagreen' : 'chocolate', lead);
  } else {
    textSize(small);
    fill('dimgray');
    const rowText = pendingRow ? 'row ' + pendingRow : 'no row';
    const ansText = pendingAnswer >= 0 ? 'answer (' + LETTERS[pendingAnswer] + ')' : 'no answer';
    y = wrapText('Pick the row that answers it and an answer, then press Check (one try). Selected: ' +
      rowText + ', ' + ansText + '.', margin, y, w, lead);
  }
  contentBottom = y;
}

// Labels for the two rows of buttons in the control region
function drawControlLabels() {
  if (finished) return;
  noStroke();
  fill('black');
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text('Row:', 10, drawHeight + 23);
  text('Answer:', 10, drawHeight + 59);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
}

// One answer line: letter, text, and after the check a mark
function drawAnswer(item, result, k, y, w, lead) {
  let prefix = '(' + LETTERS[k] + ') ';
  let color = 'black';
  let bg = null;
  if (result) {
    if (k === item.answer) { prefix = '✓ ' + prefix; color = 'darkgreen'; }
    else if (k === result.answer) { prefix = '✗ ' + prefix; color = 'firebrick'; }
  } else if (k === pendingAnswer) {
    bg = 'lightyellow';
  }
  const str = prefix + item.answers[k];
  const lines = splitLines(str, w - 12);
  if (bg) {
    fill(bg);
    stroke('goldenrod');
    rect(margin, y - 2, w, lines.length * lead + 3, 4);
  }
  noStroke();
  fill(color);
  const chosen = (result && k === result.answer) || (!result && k === pendingAnswer);
  textStyle(chosen ? BOLD : NORMAL);
  const yy = wrapText(str, margin + 6, y, w - 12, lead);
  textStyle(NORMAL);
  return yy;
}

// ---------- the data sheet table ----------

let widthCache = {};

// The table as drawn: on narrow screens the row number moves into the Parameter cell
function sheetModel(narrow, result) {
  const heads = narrow ? HEADS.slice(1) : HEADS.slice();
  if (narrow) heads[0] = 'Row and parameter';
  const rows = SHEET.map((r, i) => {
    const row = i + 1;
    let mark = '';
    if (result) {
      if (row === QUESTIONS[index].row) mark = ' ✓';
      else if (row === result.row) mark = ' ✗';
    }
    if (narrow) return [r[0] + '.' + mark + ' ' + r[1]].concat(r.slice(2));
    const cells = r.slice();
    cells[0] = r[0] + mark;
    return cells;
  });
  return { heads, rows };
}

// Number, value, and unit columns take their natural width; Parameter and Condition share the
// rest, split so that the table is as short as possible.
function sheetColumns(avail, pad, narrow) {
  // measure with the marks shown, so the columns do not move after the check
  const model = sheetModel(narrow, { row: 0 });
  model.rows = model.rows.map((r, i) => {
    const c = r.slice();
    c[0] = narrow ? (i + 1) + '. ✓ ' + SHEET[i][1] : (i + 1) + ' ✓';
    return c;
  });
  const P = narrow ? 0 : 1;          // Parameter column
  const C = P + 1;                   // Condition column
  const U = model.heads.length - 1;  // Unit column
  const key = narrow + '|' + Math.round(avail) + '|' + textSize();
  if (widthCache[key]) return widthCache[key];
  const widest = c => {
    textStyle(BOLD);
    let m = textWidth(model.heads[c]);
    textStyle(NORMAL);
    for (const r of model.rows) m = Math.max(m, textWidth(r[c]));
    return m + 2 * pad + 2;
  };
  const longestWord = c => {
    textStyle(BOLD);
    let m = Math.max(...model.heads[c].split(' ').map(x => textWidth(x)));
    textStyle(NORMAL);
    for (const r of model.rows) m = Math.max(m, ...r[c].split(' ').map(x => textWidth(x)));
    return m + 2 * pad + 2;
  };
  const cols = model.heads.map((h, c) => (c === P || c === C) ? 0 : widest(c));
  // the unit column may wrap ("s per 60°") when space is short
  if (narrow) cols[U] = Math.max(longestWord(U), textWidth('s per') + 2 * pad + 2);
  const rest = avail - cols.reduce((a, b) => a + b, 0);
  const minP = longestWord(P);
  const minC = longestWord(C);
  let best = null;
  for (let wp = minP; wp <= rest - minC; wp += 4) {
    const wc = rest - wp;
    let h = 0;
    for (const r of model.rows) {
      h += Math.max(splitLines(r[P], wp - 2 * pad).length, splitLines(r[C], wc - 2 * pad).length,
        splitLines(r[U], cols[U] - 2 * pad).length);
    }
    if (!best || h < best.h) best = { h, wp, wc };
  }
  if (best) {
    cols[P] = best.wp;
    cols[C] = best.wc;
  } else {
    cols[P] = minP;
    cols[C] = Math.max(minC, rest - minP);
  }
  widthCache[key] = cols;
  return cols;
}

function drawSheet(result, y, w, narrow) {
  const size = narrow ? 13 : 14;
  const lead = size + 4;
  const pad = 5;
  textSize(size);
  const cols = sheetColumns(w, pad, narrow);
  const model = sheetModel(narrow, result);
  const top = y;

  // header
  textStyle(BOLD);
  const headLines = model.heads.map((h, c) => splitLines(h, cols[c] - 2 * pad));
  const headH = Math.max(...headLines.map(l => l.length)) * lead + 6;
  fill('lavender');
  stroke('silver');
  rect(margin, y, w, headH);
  noStroke();
  fill('black');
  let x = margin;
  headLines.forEach((lines, c) => {
    lines.forEach((ln, k) => text(ln, x + pad, y + 4 + k * lead));
    x += cols[c];
  });
  textStyle(NORMAL);
  y += headH;

  model.rows.forEach((cells, i) => {
    const row = i + 1;
    let bg = 'white';
    if (result) {
      if (row === QUESTIONS[index].row) bg = 'honeydew';
      else if (row === result.row) bg = 'seashell';
    } else if (row === pendingRow) {
      bg = 'lightyellow';
    }
    const lines = cells.map((str, c) => splitLines(str, cols[c] - 2 * pad));
    const h = Math.max(...lines.map(l => l.length)) * lead + 8;
    fill(bg);
    stroke('silver');
    rect(margin, y, w, h);
    noStroke();
    x = margin;
    lines.forEach((ls, c) => {
      let color = 'black';
      if (c === 0 && result && row === QUESTIONS[index].row) color = 'darkgreen';
      else if (c === 0 && result && row === result.row) color = 'firebrick';
      fill(color);
      ls.forEach((ln, k) => {
        // the row number is bold; in the narrow table it starts the Parameter cell
        if (c === 0 && k === 0) {
          const num = narrow ? ln.split(' ')[0] + (ln.includes('✓') || ln.includes('✗') ? ' ' + ln.split(' ')[1] : '') : ln;
          textStyle(BOLD);
          text(num, x + pad, y + 5);
          const nw = advance(num);
          textStyle(NORMAL);
          text(ln.slice(num.length), x + pad + nw, y + 5);
        } else {
          text(ln, x + pad, y + 5 + k * lead);
        }
      });
      x += cols[c];
    });
    textStyle(NORMAL);
    y += h;
  });
  // column rules
  stroke('silver');
  x = margin;
  for (let c = 0; c < cols.length - 1; c++) {
    x += cols[c];
    line(x, top, x, y);
  }
  // outline the pending row on top of the rules
  if (!result && pendingRow) {
    let ry = top + headH;
    for (let i = 0; i < pendingRow - 1; i++) ry += rowHeight(model.rows[i], cols, pad, lead);
    noFill();
    stroke('goldenrod');
    strokeWeight(2);
    rect(margin, ry, w, rowHeight(model.rows[pendingRow - 1], cols, pad, lead));
    strokeWeight(1);
  }
  noStroke();
  return y;
}

function rowHeight(r, cols, pad, lead) {
  return Math.max(...r.map((str, c) => splitLines(str, cols[c] - 2 * pad).length)) * lead + 8;
}

// ---------- feedback ----------

function isCorrect(i) {
  const res = results[i];
  return res && res.row === QUESTIONS[i].row && res.answer === QUESTIONS[i].answer;
}

function feedback(i) {
  const item = QUESTIONS[i];
  const res = results[i];
  // the key row and answer are marked ✓ in the table and the answer list
  if (isCorrect(i)) return '✓ Correct: row ' + item.row + ' answers this. ' + item.why;
  if (res.row === item.row) return '✗ The right row, but check the condition: ' + item.why;
  return '✗ Look again at the condition in the question. ' + item.why;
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

function chooseRow(r) {
  if (results[index]) return;
  pendingRow = r;
  refresh();
}

function chooseAnswer(k) {
  if (results[index]) return;
  pendingAnswer = k;
  refresh();
}

function check() {
  if (results[index] || !pendingRow || pendingAnswer < 0) return;
  results[index] = { row: pendingRow, answer: pendingAnswer };
  refresh();
}

function nextQuestion() {
  if (index < QUESTIONS.length - 1) {
    index++;
    pendingRow = 0;
    pendingAnswer = -1;
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  pendingRow = 0;
  pendingAnswer = -1;
  results = [];
  finished = false;
  refresh();
}

function countCorrect() {
  return QUESTIONS.filter((q, i) => isCorrect(i)).length;
}

function showSummary() {
  const score = countCorrect();
  const rows = QUESTIONS.map((item, i) => {
    const res = results[i];
    const right = isCorrect(i);
    const rowMark = res.row === item.row ? '✓' : '✗';
    const ansMark = res.answer === item.answer ? '✓' : '✗';
    let li = '<li><b>Q' + (i + 1) + (right ? ' ✓' : ' ✗') + ':</b> ' + item.q + '<br>Your row: ' + res.row +
      ' ' + rowMark + ' (key: row ' + item.row + '). Your answer: (' + LETTERS[res.answer] + ') ' + ansMark +
      ' (key: (' + LETTERS[item.answer] + ')).';
    if (!right) li += '<br>' + item.why;
    return li + '</li>';
  }).join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + QUESTIONS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the conditions and try again.</b> Mastery is ' + MASTERY + ' of ' +
      QUESTIONS.length + ', and a question counts only when both the row and the answer are right.</p>';
  }
  content += '<ul>' + rows + '</ul>';
  content += '<p><b>Reading a data sheet:</b> find the row whose condition matches yours, not the ' +
    'largest number. Design inside the recommended range, never past the absolute maximum, and treat a ' +
    'typical value as an average, not a guarantee.</p>';
  content += '<p style="color:dimgray">The SV-9 is an illustrative part, not a real product. Read the ' +
    'data sheet for the exact model number on your own servo.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const checked = !!results[index];
  const show = (element, visible) => visible ? element.show() : element.hide();
  rowButtons.forEach((b, i) => {
    show(b, !finished);
    if (checked) b.attribute('disabled', ''); else b.removeAttribute('disabled');
    const chosen = checked ? results[index].row === i + 1 : pendingRow === i + 1;
    b.style('background', chosen ? 'lightsteelblue' : '');
    b.style('font-weight', chosen ? 'bold' : 'normal');
  });
  answerButtons.forEach((b, k) => {
    show(b, !finished);
    if (checked) b.attribute('disabled', ''); else b.removeAttribute('disabled');
    const chosen = checked ? results[index].answer === k : pendingAnswer === k;
    b.style('background', chosen ? 'lightsteelblue' : '');
    b.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(checkButton, !finished && !checked);
  if (pendingRow && pendingAnswer >= 0) checkButton.removeAttribute('disabled');
  else checkButton.attribute('disabled', '');
  show(nextButton, !finished && checked);
  nextButton.html(index < QUESTIONS.length - 1 ? 'Next question' : 'Show summary');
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
  const y2 = drawHeight + 44;
  if (finished) {
    retryButton.position(10, y1);
  } else {
    // the labels "Row:" and "Answer:" sit at the left of each row
    textSize(15);
    textStyle(BOLD);
    const x0 = 10 + textWidth('Answer:') + 10;
    textStyle(NORMAL);
    placeRow(rowButtons, x0, y1);
    const x = placeRow(answerButtons, x0, y2) + 10;
    checkButton.position(x, y2);
    nextButton.position(x, y2);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place buttons left to right on one row; return the x after the last one
function placeRow(buttons, x, y) {
  for (const button of buttons) {
    button.position(x, y);
    x += button.elt.offsetWidth + 6;
  }
  return x - 6;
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
