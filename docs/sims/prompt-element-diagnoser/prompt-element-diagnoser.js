// Prompt Element Diagnoser - p5.js MicroSim
// CANVAS_HEIGHT: 565
// Learning objective: differentiate the ten parts of a prompt by naming which
// part is weakened or missing in each of 8 altered prompts.

let canvasWidth = 400;
let drawHeight = 480;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;

// The base prompt from the chapter section "Assembling the Prompt" (values are illustrative)
const BASE = [
  ['Role', 'Act as a patient mechanical engineering tutor.'],
  ['Audience', 'I am a first-year engineering student who has not taken statics. Define any term you use.'],
  ['Goal', 'Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm ' +
    'horizontal, and say whether it meets my requirement.'],
  ['Givens', 'pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque 0.18 N·m ' +
    '(from the data sheet, which I will confirm).'],
  ['Assumptions', 'the link has no mass; the arm is held still; the weight of the pod acts at the end of the link.'],
  ['Requirement', 'the required torque must be at most half the stall torque.'],
  ['Constraint', 'I cannot change the servo.'],
  ['Units', 'Use SI units. Convert grams to kilograms and millimeters to meters, and show the unit in every step.'],
  ['Method', 'Work step by step. Name the formula before you use it.'],
  ['Example', 'For a different case, a 20 g marker at 150 mm needs 0.020 kg × 9.81 m/s² × 0.150 m = 0.029 N·m.'],
  ['Format', 'A table of the givens in SI units, then the numbered steps, then one last line that reads ' +
    '"Result: <value> N·m, PASS or FAIL".']
];

const PARTS = ['Role Prompting', 'Audience and Level Setting', 'Prompt Goal Statement', 'Givens in a Prompt',
  'Assumptions in a Prompt', 'Constraints in a Prompt', 'Units in a Prompt', 'Step-by-Step Request',
  'Worked Example in a Prompt', 'Output Format Request'];
const PART_PROMPT = 'Choose a prompt part';

// Each altered prompt changes one line (text) or removes it (text: null)
const ITEMS = [
  { label: 'Givens', text: 'a small pod on a short link; the servo is fairly strong.', part: 'Givens in a Prompt',
    guess: 'It must invent a mass, a length, and a stall torque, so its answer solves a different problem.' },
  { label: 'Units', text: 'whatever is convenient.', part: 'Units in a Prompt',
    guess: 'It may answer in N·mm or lbf·in, or read 50 as kilograms, which gives 73.6 N·m instead of 0.074 N·m.' },
  { label: 'Goal', text: 'tell me about torque on a robot arm.', part: 'Prompt Goal Statement',
    guess: 'It must choose a deliverable, so it may write an essay and give no number to check.' },
  { label: 'Assumptions', text: null, part: 'Assumptions in a Prompt',
    guess: 'It may add a link mass or a motion without saying so, which changes the answer from 0.074 N·m.' },
  { label: 'Constraint', text: null, part: 'Constraints in a Prompt',
    guess: 'It may solve a failure by recommending a bigger servo, which the equipment does not allow.' },
  { label: 'Format', text: 'answer however you like.', part: 'Output Format Request',
    guess: 'It may write a long paragraph with the number buried in it, which is slow to check.' },
  { label: 'Audience', text: 'an experienced engineer; skip the basics.', part: 'Audience and Level Setting',
    guess: 'It may use terms like "moment arm" with no definition, so a first-year reader cannot check them.' },
  { label: 'Method', text: 'give only the final answer.', part: 'Step-by-Step Request',
    guess: 'It shows no working, so a wrong step cannot be found and only the last number can be checked.' }
];
const MASTERY = 7;

let started = false;     // false: the base prompt is showing before item 1
let index = 0;
let answers = [];        // first (and only) committed part per item
let finished = false;
let showingBase = false; // the base prompt panel is open during the quiz
let message = '';

let partSelect, commitButton, nextButton, beginButton, baseButton, retryButton, panel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  partSelect = createSelect();
  partSelect.parent(document.querySelector('main'));
  partSelect.option(PART_PROMPT);
  for (const p of PARTS) partSelect.option(p);
  partSelect.attribute('aria-label', 'Prompt part that was weakened or removed');
  partSelect.style('font-size', '15px');
  partSelect.style('height', '30px');
  partSelect.changed(() => { message = ''; redraw(); });

  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next prompt', nextItem);
  beginButton = makeButton('Begin with altered prompt 1', begin);
  baseButton = makeButton('Show base prompt', toggleBase);
  retryButton = makeButton('Try again', restart);

  panel = createDiv('');
  panel.parent(document.querySelector('main'));
  panel.style('box-sizing', 'border-box');
  panel.style('overflow-y', 'auto');
  panel.style('padding', '0 16px 12px 16px');
  panel.style('line-height', '1.35');
  panel.style('background', 'aliceblue');
  panel.elt.addEventListener('scroll', () => redraw());

  noLoop();
  restart();
  describe('A prompt-reading exercise. The eleven-line torque prompt from the chapter is shown, then ' +
    'eight altered versions, each with one line changed or removed and highlighted. Name the prompt ' +
    'part that was weakened, then read what the assistant would have to guess.', LABEL);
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
  text('Prompt Element Diagnoser', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (panelVisible()) {
    drawScrollHint();
    return;   // the panel covers the drawing region
  }
  drawItem();
}

function panelVisible() {
  return !started || finished || showingBase;
}

// ---------- one altered prompt ----------

function drawItem() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const item = ITEMS[index];
  const answer = answers[index];

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Altered prompt ' + (index + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  // the prompt: unchanged lines on one line each, the changed line in full and highlighted
  const boxTop = y;
  const lineH = narrow ? 18 : 19;
  const innerW = w - 20;
  textSize(narrow ? 13 : 14);
  const rows = BASE.map(([label, text]) => {
    if (label !== item.label) return { label, text, changed: false };
    return { label, text: item.text, changed: true };
  });
  // measure
  let h = 8;
  for (const r of rows) h += r.changed ? changedHeight(r, innerW, lineH) + 6 : lineH;
  fill('white');
  stroke('lightsteelblue');
  rect(margin, boxTop, w, h + 6, 6);
  y = boxTop + 8;
  for (const r of rows) {
    if (r.changed) {
      y = drawChangedLine(r, margin + 6, y, innerW + 8, lineH) + 6;
    } else {
      drawPlainLine(r, margin + 10, y, innerW);
      y += lineH;
    }
  }
  y = boxTop + h + 6 + 10;

  textSize(small);
  if (answer !== undefined) {
    const right = answer === item.part;
    textStyle(BOLD);
    fill('black');
    y = wrapText('Your choice: ' + answer + '.', margin, y, w, lead) + 4;
    textStyle(NORMAL);
    const t = (right ? '✓ Correct: ' : '✗ Not quite: this is ') + item.part + '. ' + item.guess;
    drawBox(t, margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead);
  } else if (message) {
    drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  } else {
    fill('black');
    textStyle(BOLD);
    y = wrapText('Which part of the prompt did the highlighted change weaken or remove?', margin, y, w, lead);
    textStyle(NORMAL);
    wrapText('Choose a part from the list, then press Commit. You get one try per prompt.', margin, y + 2, w, lead);
  }
}

// One unchanged line, cut to a single line with an ellipsis
function drawPlainLine(r, x, y, w) {
  noStroke();
  textStyle(BOLD);
  fill('dimgray');
  const head = r.label + ':';
  text(head, x, y);
  const hw = textWidth(head) + 5;
  textStyle(NORMAL);
  let body = r.text;
  if (textWidth(body) > w - hw) {
    while (body.length > 0 && textWidth(body + '…') > w - hw) body = body.slice(0, -1);
    body = body.trimEnd() + '…';
  }
  text(body, x + hw, y);
}

function changedText(r) {
  return r.text === null ? '(this line was removed)' : r.label + ': ' + r.text;
}

function changedHeight(r, w, lineH) {
  return splitLines(changedText(r), w - 74).length * lineH + 10;
}

// The changed line: highlighted, tagged "changed", wrapped in full
function drawChangedLine(r, x, y, w, lineH) {
  const h = changedHeight(r, w - 8, lineH);
  fill('lightyellow');
  stroke('goldenrod');
  strokeWeight(2);
  rect(x, y - 3, w - 4, h, 5);
  strokeWeight(1);
  noStroke();
  fill('darkgoldenrod');
  textStyle(BOLD);
  textAlign(RIGHT, TOP);
  text('changed', x + w - 12, y + 2);
  textAlign(LEFT, TOP);
  fill('black');
  if (r.text === null) {
    textStyle(ITALIC);
    wrapText(changedText(r), x + 6, y + 2, w - 82, lineH);
  } else {
    const lines = splitLines(changedText(r), w - 82);
    let ty = y + 2;
    lines.forEach((line, k) => {
      if (k === 0) {
        // bold label on the first line
        const head = r.label + ':';
        textStyle(BOLD);
        text(head, x + 6, ty);
        const hw = textWidth(head) + 5;
        textStyle(NORMAL);
        text(line.slice(head.length).trimStart(), x + 6 + hw, ty);
      } else {
        textStyle(NORMAL);
        text(line, x + 6, ty);
      }
      ty += lineH;
    });
  }
  textStyle(NORMAL);
  return y - 3 + h;
}

// macOS hides scrollbars, so say when the panel has more below
function drawScrollHint() {
  const el = panel.elt;
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(RIGHT, CENTER);
  text('Scroll for more.', canvasWidth - 10, drawHeight + 63);
  textAlign(LEFT, TOP);
}

// ---------- logic ----------

function isCorrect(i) {
  return answers[i] !== undefined && answers[i] === ITEMS[i].part;
}

function countCorrect() {
  return ITEMS.filter((it, i) => isCorrect(i)).length;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function basePromptHtml() {
  return '<div style="background:white;border:1px solid lightsteelblue;border-radius:6px;padding:6px 10px;' +
    'font-size:15px">' + BASE.map(([l, t]) => '<div style="margin:3px 0"><b>' + l + ':</b> ' +
    escapeHtml(t) + '</div>').join('') + '</div>';
}

function showIntro() {
  panel.html('<p><b>The base prompt</b> (from the chapter; all values are illustrative). Read it first. ' +
    'Each of the 8 altered prompts changes or removes exactly one of these eleven lines.</p>' +
    basePromptHtml() +
    '<p>The ten parts: ' + PARTS.join(', ') + '. The Requirement and Constraint lines are two lines of ' +
    'one part, Constraints in a Prompt.</p>');
  panel.elt.scrollTop = 0;
}

function showBase() {
  panel.html('<p><b>The base prompt</b>, for comparison with altered prompt ' + (index + 1) + '.</p>' +
    basePromptHtml());
  panel.elt.scrollTop = 0;
}

function showSummary() {
  const score = countCorrect();
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => !isCorrect(i))
    .map(([it, i]) => '<li><b>Prompt ' + (i + 1) + ':</b> ' +
      (it.text === null ? 'the ' + it.label + ' line removed' : '"' + it.label + ': ' + escapeHtml(it.text) + '"') +
      '<br>You said: ' + answers[i] + '.<br><b>Key: ' + it.part + '.</b> ' + escapeHtml(it.guess) + '</li>')
    .join('');
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + ITEMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review these and try again.</b> The ten parts of a prompt:</p><ol>' +
      PARTS.map(p => '<li>' + p + '</li>').join('') + '</ol>' +
      '<p>The Requirement and Constraint lines both belong to Constraints in a Prompt.</p>';
  }
  content += '<p>Each change left a prompt that still reads well, yet forced the assistant to guess. ' +
    'The Role and Example lines were never altered, so they were only wrong choices.</p>';
  if (missed) content += '<p><b>Prompts you missed</b></p><ul>' + missed + '</ul>';
  panel.html(content);
  panel.elt.scrollTop = 0;
}

// ---------- interaction ----------

function begin() {
  started = true;
  showingBase = false;
  refresh();
}

function toggleBase() {
  showingBase = !showingBase;
  if (showingBase) showBase();
  refresh();
}

function commit() {
  if (answers[index] !== undefined) return;
  if (partSelect.value() === PART_PROMPT) {
    message = 'Choose a prompt part from the list first, then press Commit.';
    redraw();
    return;
  }
  answers[index] = partSelect.value();
  message = '';
  refresh();
}

function nextItem() {
  showingBase = false;
  if (index < ITEMS.length - 1) {
    index++;
    partSelect.selected(PART_PROMPT);
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  started = false;
  index = 0;
  answers = [];
  finished = false;
  showingBase = false;
  message = '';
  partSelect.selected(PART_PROMPT);
  showIntro();
  refresh();
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const quiz = started && !finished;
  const answered = quiz && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(beginButton, !started);
  show(partSelect, quiz && !showingBase);
  if (answered) partSelect.attribute('disabled', ''); else partSelect.removeAttribute('disabled');
  show(commitButton, quiz && !answered && !showingBase);
  show(nextButton, quiz && answered && !showingBase);
  nextButton.html(index < ITEMS.length - 1 ? 'Next prompt' : 'Show summary');
  show(baseButton, quiz);
  baseButton.html(showingBase ? 'Back to altered prompt' : 'Show base prompt');
  show(retryButton, finished);
  show(panel, panelVisible());
  layoutControls();
  redraw();
}

function layoutControls() {
  const y1 = drawHeight + 10;
  const y2 = drawHeight + 48;
  beginButton.position(10, y1);
  retryButton.position(10, y1);
  partSelect.position(10, y1);
  const bx = 10 + partSelect.elt.offsetWidth + 8;
  commitButton.position(bx, y1);
  nextButton.position(bx, y1);
  if (showingBase) {
    baseButton.position(10, y1);
  } else {
    const after = bx + Math.max(commitButton.elt.offsetWidth, nextButton.elt.offsetWidth) + 10;
    if (after + baseButton.elt.offsetWidth <= canvasWidth - 10) baseButton.position(after, y1);
    else baseButton.position(10, y2);
  }
  // keep the title visible above the panel
  panel.position(1, 40);
  panel.size(canvasWidth - 2, drawHeight - 41);
  panel.style('margin', '0');
  if (panel.elt.firstElementChild) panel.elt.firstElementChild.style.marginTop = '4px';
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
