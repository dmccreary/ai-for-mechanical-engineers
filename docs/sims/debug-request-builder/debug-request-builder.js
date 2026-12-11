// Debug Request Builder - p5.js MicroSim
// CANVAS_HEIGHT: 500
// Learning objective: judge whether each of 10 candidate pieces of
// information belongs in a request to an assistant for help with a failing
// program, including the privacy exclusions.

let canvasWidth = 400;
let drawHeight = 450;
let controlHeight = 50;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 9;
const QUESTION = 'Does this belong in the request?';
const CHOICES = ['Include', 'Leave out'];
const SCENARIO = 'A program that should add the torques of several small parts about a joint prints ' +
  '0.02943\u00a0N·m for two identical parts of 20\u00a0g at 150\u00a0mm. The expected total is 0.05886\u00a0N·m. You are ' +
  'building a request to an assistant for help with the bug.';

const CANDIDATES = [
  { text: 'The exact text of the output or error message, copied from the Shell', key: 'Include',
    why: 'Exact text lets the assistant see what you see, and a paraphrase can drop the clue.' },
  { text: 'The six-line minimal failing example that still prints 0.02943', key: 'Include',
    why: 'A short program is easier to read and keeps the bug in view.' },
  { text: 'What you expected (0.05886 N·m, twice 0.02943 N·m) and how you worked it out, next to what ' +
      'you got', key: 'Include',
    why: 'The assistant cannot know what is right without an expected value.' },
  { text: 'The Python version and where it runs (Python 3.11, Thonny, a laptop and not a Pico)',
    key: 'Include', why: 'Messages and available functions differ by version and by board.' },
  { text: 'What you already checked (one part alone gives the right torque)', key: 'Include',
    why: 'It narrows the search and stops the assistant from suggesting what you have ruled out.' },
  { text: 'A request for the cause of the bug and for a test to rerun after the fix', key: 'Include',
    why: 'A cause lets you judge the fix, and a test lets you check it.' },
  { text: 'Your memory of the message: "something about the total being wrong"', key: 'Leave out',
    why: 'A paraphrase loses the exact words that identify the problem.' },
  { text: 'The whole 300-line lab file, with the bug somewhere inside it', key: 'Leave out',
    why: 'It hides the bug among unrelated code and sends more of your work than needed.' },
  { text: "Your lab's settings file, which contains an account password and an access key", key: 'Leave out',
    why: 'Passwords and keys never go into a chat, as Chapter 4 explained.' },
  { text: 'The instruction "make the error go away, any way you can"', key: 'Leave out',
    why: 'It invites a fix that silences the symptom, as in the warning in the chapter.' }
];

// The minimal failing example; Python 3.11 prints 0.02943 for it.
const PROGRAM = ['def total_torque_nm(payloads):', '    for mass_g, reach_mm in payloads:',
  '        total_nm = 0', '        total_nm = total_nm + (mass_g / 1000) * 9.81 * (reach_mm / 1000)',
  '    return total_nm', '', 'print(total_torque_nm([(20, 150), (20, 150)]))'];

let index = 0;
let answers = [];        // first commit only, one per candidate
let pending = null;      // the choice made but not yet committed
let finished = false;
let message = '';
let resetScroll = false; // scroll a newly filled summary to the top once it is visible

let choiceButtons = [];
let commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const c of CHOICES) choiceButtons.push(makeButton(c, () => choose(c)));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next candidate', nextCandidate);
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
  describe('A debugging scenario and one candidate piece of a request to an AI assistant. Choose ' +
    'Include or Leave out and press Commit to see why. After ten candidates, the summary shows the ' +
    'request built from the pieces that belong.', LABEL);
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
  text('Debug Request Builder', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }
  drawCandidate();
}

// ---------- one candidate ----------

function drawCandidate() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const c = CANDIDATES[index];
  const answer = answers[index];

  let y = 42;
  textSize(16);
  textStyle(BOLD);
  fill('black');
  text('Candidate ' + (index + 1) + ' of ' + CANDIDATES.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + CANDIDATES.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  textSize(small);
  y = drawCaptionBox('The scenario', SCENARIO, margin, y, w, 'white', 'lightsteelblue', small, lead) + 8;
  y = drawCaptionBox('Candidate piece of the request', c.text, margin, y, w, 'white', 'steelblue',
    small + 1, lead + 1, true) + 8;

  if (answer) {
    const ok = answer === c.key;
    const msg = (ok ? 'Correct: ' : 'Not quite: ') + c.key + '. ' + c.why;
    textSize(small);
    y = drawBox(['You chose: ' + answer + '.', msg], margin, y, w, ok ? 'honeydew' : 'seashell',
      ok ? 'seagreen' : 'chocolate', lead);
  } else {
    textSize(small);
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead + 1);
    textStyle(NORMAL);
    if (message) {
      y = drawBox([message], margin, y + 2, w, 'lightyellow', 'goldenrod', lead);
    } else {
      y = wrapText('Ask two things: will the assistant need it to find the cause, and is it safe to share? ' +
        'Choose Include or Leave out, then press Commit. One try per candidate.', margin, y, w, lead);
    }
  }
  contentBottom = y;
}

// A rounded box with a small gray caption above wrapped body text
function drawCaptionBox(caption, body, x, y, w, background, border, size, lead, bold) {
  textSize(size);
  if (bold) textStyle(BOLD);
  const rows = splitLines(body, w - 24);
  textStyle(NORMAL);
  const h = 8 + 17 + rows.length * lead + 8;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('dimgray');
  textSize(13);
  text(caption, x + 12, y + 7);
  fill('black');
  textSize(size);
  if (bold) textStyle(BOLD);
  let ty = y + 25;
  for (const r of rows) {
    text(r, x + 12, ty);
    ty += lead;
  }
  textStyle(NORMAL);
  return y + h;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  const x = retryButton.elt.offsetLeft + retryButton.elt.offsetWidth + 14;
  text('Scroll the summary to see more.', x, drawHeight + 25);
  textAlign(LEFT, TOP);
}

// ---------- interaction ----------

function countCorrect() {
  return CANDIDATES.filter((c, i) => answers[i] === c.key).length;
}

function choose(choice) {
  if (finished || answers[index]) return;
  pending = choice;
  message = '';
  refresh();
}

function commit() {
  if (finished || answers[index]) return;
  if (!pending) {
    message = 'Choose Include or Leave out first.';
  } else {
    answers[index] = pending;
    message = '';
  }
  refresh();
}

function nextCandidate() {
  if (index < CANDIDATES.length - 1) {
    index++;
    pending = null;
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  pending = null;
  finished = false;
  message = '';
  refresh();
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + CANDIDATES.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> You kept what the assistant needs and left out what it ' +
      'does not need or must not see.</p>';
  } else {
    content += '<p><b>Re-read the section on AI-assisted debugging and try again.</b> Mastery is ' +
      MASTERY + ' of ' + CANDIDATES.length + '. Send a minimal example, send what you expected and what ' +
      'you got with units, ask for the cause, and never send a password or key.</p>';
  }
  const missed = CANDIDATES.map((c, i) => [c, i]).filter(([c, i]) => answers[i] !== c.key)
    .map(([c, i]) => '<li><b>Candidate ' + (i + 1) + ':</b> ' + escapeHtml(c.text) + '.<br>You chose ' +
      answers[i] + '. <b>' + c.key + '</b>: ' + escapeHtml(c.why) + '</li>').join('');
  if (missed) content += '<p><b>Candidates you missed</b></p><ul>' + missed + '</ul>';
  content += '<p><b>The request, built from the six pieces that belong</b></p>' +
    '<div style="background:white;border:2px solid steelblue;border-radius:8px;padding:4px 12px">' +
    '<p>I am running Python 3.11 in Thonny on my laptop, not on a Pico. This program should add the ' +
    'torque of several parts about a joint, but for two identical parts of 20 g at 150 mm it prints ' +
    '0.02943 (N*m). I expected 0.05886 N*m, which is twice the 0.02943 N*m of one part.</p>' +
    '<div style="font-family:monospace;font-size:13px;line-height:1.4;background:whitesmoke;padding:6px 8px">' +
    PROGRAM.map(codeLine).join('') + '</div>' +
    '<p>I already checked that one part alone gives 0.02943 N*m. What is the cause, what is your fix, ' +
    'and what test should I rerun?</p></div>' +
    '<p style="color:dimgray">The program is the six-line minimal failing example from the chapter; ' +
    'Python 3.11 prints 0.02943 for it. When the assistant answers, rerun all your test cases before ' +
    'you accept the fix.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// One program line that wraps inside the panel; continuation rows hang four spaces in
function codeLine(s) {
  const indent = s.match(/^ */)[0].length;
  return '<div style="white-space:pre-wrap;padding-left:' + (indent + 4) + 'ch;text-indent:-4ch;' +
    'min-height:1.4em">' + escapeHtml(s.trim()) + '</div>';
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  choiceButtons.forEach((button, k) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered ? answers[index] === CHOICES[k] : pending === CHOICES[k];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    button.style('color', chosen ? 'black' : '');
  });
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(index < CANDIDATES.length - 1 ? 'Next candidate' : 'Show summary');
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
  if (finished) {
    retryButton.position(10, y);
  } else {
    flowElements(choiceButtons.concat([answers[index] ? nextButton : commitButton]), 10, y);
  }
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place controls left to right, wrapping to a new row when needed; return the y of the next row
function flowElements(elements, x, y) {
  let cx = x;
  for (const el of elements) {
    const w = el.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 38;
    }
    el.position(cx, y);
    cx += w + (el === elements[elements.length - 2] ? 18 : 8);
  }
  return y + 38;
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

// Draw a list of paragraphs, wrapped, in a rounded box, and return the y position below it
function drawBox(paragraphs, x, y, w, background, border, lineHeight) {
  const count = paragraphs.reduce((n, p) => n + splitLines(p, w - 24).length, 0);
  const h = count * lineHeight + 14;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  fill('black');
  let ty = y + 9;
  for (const p of paragraphs) ty = wrapText(p, x + 12, ty, w - 24, lineHeight);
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
