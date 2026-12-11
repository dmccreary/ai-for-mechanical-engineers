// AI Log Gap Finder - p5.js MicroSim
// CANVAS_HEIGHT: 625
// Learning objective: distinguish, for each of 8 AI use log entries, whether the entry is
// complete or which one of its six required parts is missing or too vague to count.

let canvasWidth = 400;
let drawHeight = 580;
let controlHeight = 45;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const QUESTION = 'Could a classmate repeat what this student did?';
const MASTERY = 7;

// The six parts of a log entry, as the chapter section "AI Use Disclosure" lists them
const PARTS = ['Date', 'Assistant and version', 'Request', 'Use', 'Check', 'Decision'];
const PART_MEANING = {
  'Date': 'when the assistant was used.',
  'Assistant and version': 'as exactly as the tool shows it.',
  'Request': 'what you asked, in specific terms, naming the board for hardware questions.',
  'Use': 'which part of the reply you used in your work.',
  'Check': 'what you did to test it.',
  'Decision': 'what you kept, changed, or rejected.'
};
const OPTIONS = ['Complete'].concat(PARTS);

// Eight illustrative entries. "Assistant A, version 4.2" is a placeholder, not a real product.
const ENTRIES = [
  { fields: [['Date', 'Oct 14'], ['Assistant', 'A, version 4.2'],
    ['Request', "explain why a uniform link's weight acts at its midpoint"],
    ['Use', 'the midpoint idea, not its wording'],
    ['Check', 'recomputed 0.025 × 9.81 × 0.075 = 0.0184 N·m by hand'],
    ['Decision', 'kept my own wording']],
  answer: 'Complete', why: 'All six parts are present and specific.' },
  { fields: [['Assistant', 'A, version 4.2'], ['Request', 'quiz me on the verification checklist'],
    ['Use', 'its ten questions'], ['Check', 'scored my answers against Chapter 5'],
    ['Decision', 'restudy the three I missed']],
  answer: 'Date', why: 'There is no date, so the entry cannot be placed in time.' },
  { fields: [['Date', 'Oct 15'], ['Assistant', 'A, version 4.2'],
    ['Request', 'suggest a unit check for my servo torque calculation'],
    ['Use', 'its suggestion to carry units through'], ['Check', 'looked right to me'],
    ['Decision', 'kept the calculation']],
  answer: 'Check', why: '"Looked right to me" names no test that could have failed.' },
  { fields: [['Date', 'Oct 16'], ['Assistant', 'the chat assistant'], ['Request', 'explain a torque analogy'],
    ['Use', 'the wrench analogy'],
    ['Check', 'asked where the analogy fails and compared the answer with Chapter 1'],
    ['Decision', 'used the wrench analogy in my notes']],
  answer: 'Assistant and version', why: '"The chat assistant" does not say which assistant or which version.' },
  { fields: [['Date', 'Oct 17'], ['Assistant', 'A, version 4.2'],
    ['Request', 'find the first wrong step in my arm torque solution'],
    ['Check', 'redid the step by hand and got 0.0392 N·m'], ['Decision', 'corrected step 2']],
  answer: 'Use', why: 'The entry does not say which part of the reply was used in the work.' },
  { fields: [['Date', 'Oct 18'], ['Assistant', 'A, version 4.2'],
    ['Request', 'draft five practice problems with no answers'], ['Use', 'problems 1, 2, and 4'],
    ['Check', 'solved each by hand, then compared with the key and found the key for problem 3 was ' +
      'ten times too large']],
  answer: 'Decision', why: 'There is no statement of what was kept, changed, or rejected.' },
  { fields: [['Date', 'Oct 19'], ['Assistant', 'A, version 4.2'], ['Request', 'help with the lab'],
    ['Use', 'its outline'], ['Check', 'compared the outline with the lab handout'],
    ['Decision', 'rewrote the outline in my own words']],
  answer: 'Request', why: '"Help with the lab" is too vague to say what was asked.' },
  { fields: [['Date', 'Oct 21'], ['Assistant', 'A, version 4.2'],
    ['Request', 'explain why my servo on a Pico 2 W jitters when it moves'],
    ['Use', 'its advice to power the servo from a separate supply with a shared ground'],
    ['Check', 'wired the separate supply with a shared ground and watched the servo for 60 seconds'],
    ['Decision', 'kept the separate supply and rejected its advice to change the signal pin']],
  answer: 'Complete', why: 'All six parts are present, specific, and the board is named.' }
];

let index = 0;          // which entry is showing
let pending = '';       // option chosen in the select, not yet answered
let answers = [];       // committed option per entry (one attempt)
let finished = false;
let resetScroll = false;

let optionSelect, answerButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  optionSelect = createSelect();
  optionSelect.parent(document.querySelector('main'));
  optionSelect.option('Choose: Complete or a part', '');
  for (const o of OPTIONS) optionSelect.option(o === 'Complete' ? 'Complete' : 'Missing or vague: ' + o, o);
  optionSelect.attribute('aria-label', 'Complete, or the missing or vague part');
  optionSelect.style('font-size', '15px');
  optionSelect.style('height', '30px');
  optionSelect.changed(() => choose(optionSelect.value()));
  answerButton = makeButton('Answer', commit);
  nextButton = makeButton('Next entry', nextEntry);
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
  describe('An AI use log exercise. Eight illustrative log entries are shown one at a time beside the ' +
    'six required parts: date, assistant and version, request, use, check, and decision. For each entry, ' +
    'choose Complete or the one part that is missing or too vague, press Answer, and read why.', LABEL);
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
  text('AI Log Gap Finder', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const entry = ENTRIES[index];
  const answer = answers[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Entry ' + (index + 1) + ' of ' + ENTRIES.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ENTRIES.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  y += 24;
  textSize(small);
  y = wrapText(QUESTION, margin, y, w, lead) + 4;
  textStyle(NORMAL);

  // the log entry, one field per line, as the student wrote it
  y = drawEntry(entry, y, w, narrow ? 15 : 16) + 8;

  // the six parts, for reference
  y = drawParts(y, w, small) + 8;

  textSize(small);
  if (answer !== undefined) {
    const right = answer === entry.answer;
    const msg = (right ? '✓ Correct: ' + entry.answer + '. '
      : '✗ Not quite. You chose ' + answer + '. The answer is ' + entry.answer + '. ') + entry.why;
    y = drawBox(msg, margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead);
  } else {
    fill('dimgray');
    y = wrapText(pending ? 'You chose ' + pending + '. Press Answer to commit it. You get one try.'
      : 'Choose Complete, or the one part that is missing or too vague, then press Answer.',
      margin, y, w, lead);
  }
  contentBottom = y;
}

// The entry as a white card, with each field's label in bold
function drawEntry(entry, y, w, size) {
  const lead = size + 5;
  textSize(size);
  const tw = w - 24;
  const rows = entry.fields.map(([label, value]) => {
    const head = label + ':';
    return { head: head, lines: flowRows(head, value + '.', tw) };
  });
  const titleH = lead;
  const h = titleH + rows.reduce((s, r) => s + r.lines.length * lead, 0) + 14;
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(margin, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('dimgray');
  textStyle(ITALIC);
  text('AI use log, entry ' + (index + 1) + ' (illustrative)', margin + 12, y + 8);
  textStyle(NORMAL);
  fill('black');
  let ty = y + 8 + titleH;
  for (const r of rows) {
    r.lines.forEach((line, j) => {
      let x = margin + 12;
      if (j === 0) {
        textStyle(BOLD);
        text(r.head, x, ty);
        x += headWidth(r.head);
        textStyle(NORMAL);
      }
      text(line, x, ty);
      ty += lead;
    });
  }
  return y + h;
}

// The six required parts in a light reference box
function drawParts(y, w, size) {
  const lead = size + 3;
  textSize(size);
  const tw = w - 24;
  const rows = PARTS.map((p, k) => {
    const head = (k + 1) + '. ' + p + ':';
    return { head: head, lines: flowRows(head, PART_MEANING[p], tw) };
  });
  const h = lead + rows.reduce((s, r) => s + r.lines.length * lead, 0) + 12;
  fill('whitesmoke');
  stroke('silver');
  rect(margin, y, w, h, 6);
  noStroke();
  fill('black');
  textStyle(BOLD);
  text('The six parts (a vague part counts as missing)', margin + 12, y + 6);
  textStyle(NORMAL);
  let ty = y + 6 + lead;
  for (const r of rows) {
    r.lines.forEach((line, j) => {
      let x = margin + 12;
      if (j === 0) {
        textStyle(BOLD);
        text(r.head, x, ty);
        x += headWidth(r.head);
        textStyle(NORMAL);
      }
      text(line, x, ty);
      ty += lead;
    });
  }
  return y + h;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary to see more.', canvasWidth - 10, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function choose(option) {
  if (answers[index] !== undefined) return;
  pending = option;
  refresh();
}

function commit() {
  if (answers[index] !== undefined || !pending) return;
  answers[index] = pending;
  refresh();
}

function nextEntry() {
  if (index < ENTRIES.length - 1) {
    index++;
    pending = '';
    optionSelect.selected('');
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  pending = '';
  answers = [];
  finished = false;
  optionSelect.selected('');
  refresh();
}

function countCorrect() {
  return ENTRIES.filter((e, i) => answers[i] === e.answer).length;
}

function showSummary() {
  const score = countCorrect();
  const missed = ENTRIES.map((e, i) => [e, i]).filter(([e, i]) => answers[i] !== e.answer)
    .map(([e, i]) => '<li><b>Entry ' + (i + 1) + ':</b> you chose ' + answers[i] + '. <b>Answer: ' +
      e.answer + '.</b> ' + e.why + '</li>').join('');
  let content = '<p style="font-size:19px"><b>' + score + ' of 8 correct</b></p>';
  content += '<p>Mastery needs 7 of 8.</p>';
  content += score >= MASTERY ? '<p><b>✓ Mastery reached</b></p>'
    : '<p><b>Review the six parts and try again.</b> For each field, ask whether a classmate could ' +
      'repeat it from the words alone.</p>';
  if (missed) content += '<p><b>Entries you answered incorrectly</b></p><ul>' + missed + '</ul>';
  else content += '<p>You answered every entry correctly.</p>';
  content += '<p>Entries 3, 4, and 7 have text in every field and still fail, because "looked right ' +
    'to me", "the chat assistant", and "help with the lab" are too vague to repeat. Entries 1 and 8 ' +
    'pass because every field is specific, and entry 8 names the board in its hardware question.</p>';
  content += '<p style="color:dimgray">All entries are illustrative. "Assistant A, version 4.2" is a ' +
    'placeholder, not a real product.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(optionSelect, !finished && !answered);
  show(answerButton, !finished && !answered);
  if (pending) answerButton.removeAttribute('disabled'); else answerButton.attribute('disabled', '');
  show(nextButton, !finished && answered);
  nextButton.html(index < ENTRIES.length - 1 ? 'Next entry' : 'Show summary');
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
  } else if (answers[index] !== undefined) {
    nextButton.position(10, y1);
  } else {
    optionSelect.position(10, y1);
    answerButton.position(10 + optionSelect.elt.offsetWidth + 10, y1);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- text helpers ----------

// Width of a bold head plus the gap before its text (textWidth ignores a trailing space)
function headWidth(head) {
  textStyle(BOLD);
  const hw = textWidth(head) + 6;
  textStyle(NORMAL);
  return hw;
}

// Wrap body text whose first line starts after a bold head; returns the body's lines
function flowRows(head, body, w) {
  const hw = headWidth(head);
  const rows = [];
  let line = '';
  let lineW = w - hw;
  for (const word of body.split(' ')) {
    const trial = line ? line + ' ' + word : word;
    if (textWidth(trial) > lineW && (line || rows.length === 0)) {
      rows.push(line);
      line = word;
      lineW = w;
    } else {
      line = trial;
    }
  }
  if (line) rows.push(line);
  return rows;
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
