// Next Move Chooser - p5.js MicroSim
// CANVAS_HEIGHT: 500
// Learning objective: recommend the best next move for each of 10
// prompt-revision situations from the sensor-pod arm project.

let canvasWidth = 400;
let drawHeight = 415;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const VALUES_TEXT = 'Sensor pod 50 g at the end of a 150 mm link. Hand estimate 0.0736 N·m. ' +
  'Acceptable: within 5%, from 0.0699 to 0.0773 N·m.';

// The seven moves, named exactly as in the chapter table "Choosing the Next Move"
const MOVES = [
  ['Add the missing given or constraint',
    'The reply gives no number, or its number differs because it used a value you never gave'],
  ['Ask a follow-up question about one step', 'The prompt was complete and one step of the reply is wrong'],
  ['Rewrite the question neutrally', 'Your question states the answer you hope for'],
  ['Start a fresh conversation with a short summary',
    'The chat is long, an instruction seems forgotten, or a fix will not stick'],
  ['Ask the assistant to ask you questions first', 'You cannot say which facts are missing'],
  ['Run a prompt comparison',
    'You changed one line and cannot tell whether the line or chance changed the reply'],
  ['Stop revising and verify by measurement',
    'The reply is within tolerance of your estimate and uses only stated assumptions']
];
const MOVE_PROMPT = 'Choose a move';
const CELL = 'border:1px solid silver;padding:3px 6px;text-align:left;vertical-align:top';

// The key, in fixed order. All situations and replies are illustrative.
const SITUATIONS = [
  { text: 'Your prompt: "Will my servo lift my arm with a sensor on it?" Reply: "Probably. Most hobby ' +
      'servos can lift a small sensor."',
    move: 'Add the missing given or constraint',
    why: 'The prompt has no values, so the reply has no number to check. Add the goal and the givens.' },
  { text: 'Your prompt had every given. Reply: "Result: 0.069 N·m, PASS." Step 3 of the reply uses ' +
      'g = 9.18 m/s².',
    move: 'Ask a follow-up question about one step',
    why: 'The prompt was complete and the error sits in one step: 0.050 × 9.18 × 0.150 = 0.069 N·m, which ' +
      'is about 6% below the estimate. Ask which value of g that step used and where it comes from.' },
  { text: 'Your prompt: "I\'m sure a 0.18 N·m servo is plenty for a 50 g pod at 150 mm, right?" Reply: ' +
      '"Yes, that is plenty." The reply shows no calculation.',
    move: 'Rewrite the question neutrally',
    why: 'The question states the answer you hope for, and the reply agrees without calculating. Remove ' +
      'the verdict and ask for the calculation.' },
  { text: 'The chat is at exchange 14, each exchange about 600 tokens, window 8,000 tokens. Message 1 said ' +
      '"Use SI units. Board: Raspberry Pi Pico 2 W." The latest reply gives a torque in lbf·in.',
    move: 'Start a fresh conversation with a short summary',
    why: '14 × 600 = 8,400 tokens is more than the window, so message 1 has dropped out. Start fresh with ' +
      'a short summary that restates the units and the board.' },
  { text: 'You are about to ask what power supply a two-joint servo arm needs. You have not studied the ' +
      'topic and cannot say which facts are missing.',
    move: 'Ask the assistant to ask you questions first',
    why: 'You cannot list the missing givens yourself. Asking for questions first shows what the ' +
      'assistant would otherwise guess.' },
  { text: 'You added the line "Audience: an experienced engineer." The reply got shorter. You cannot tell ' +
      'whether the line or chance caused it.',
    move: 'Run a prompt comparison',
    why: 'One reply per version cannot separate the line from random variation. Run each version three ' +
      'times in fresh conversations and compare.' },
  { text: 'Reply: "The torque is 0.074 N·m. It is below the 0.09 N·m limit, so the requirement is met." ' +
      'It uses only the assumptions in your prompt.',
    move: 'Stop revising and verify by measurement',
    why: '0.074 is inside the tolerance band and the assumptions are yours. The stop rule is met, so ' +
      'measure the real arm.' },
  { text: 'Your prompt never gave the pod mass. Reply: "Result: 0.147 N·m, FAIL." The steps use a pod ' +
      'mass of 100 g.',
    move: 'Add the missing given or constraint',
    why: 'The reply used a value you never gave: 0.100 × 9.81 × 0.150 = 0.147 N·m. State the 50 g pod ' +
      'mass in the prompt.' },
  { text: 'Your prompt said "pod mass 50 g." Reply step 1: "Convert the pod mass: 50 g = 0.50 kg." ' +
      'Result: 0.736 N·m.',
    move: 'Ask a follow-up question about one step',
    why: 'The given was in the prompt and one step converted it wrongly, since 50 g is 0.050 kg. The ' +
      'result is ten times the estimate. Ask about step 1.' },
  { text: 'Reply: "Result: 0.0736 N·m, PASS." The assumptions it lists are the ones you gave. A classmate ' +
      'suggests asking again for "a more careful answer" to be safe.',
    move: 'Stop revising and verify by measurement',
    why: 'The reply meets the stop rule, and asking again adds no evidence. The evidence now comes from ' +
      'the bench.' }
];
const MASTERY = 8;

let index = 0;
let answers = [];        // first (and only) committed move per situation
let finished = false;
let showingTable = false;
let message = '';
let resetScroll = false; // scroll a newly filled panel to the top once it is visible

let moveSelect, commitButton, nextButton, tableButton, retryButton, panel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  moveSelect = createSelect();
  moveSelect.parent(document.querySelector('main'));
  moveSelect.option(MOVE_PROMPT);
  for (const [m] of MOVES) moveSelect.option(m);
  moveSelect.attribute('aria-label', 'Best next move');
  moveSelect.style('font-size', '15px');
  moveSelect.style('height', '30px');
  moveSelect.style('max-width', (canvasWidth - 20) + 'px');
  moveSelect.changed(() => { message = ''; redraw(); });

  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next situation', nextSituation);
  tableButton = makeButton('Show moves table', toggleTable);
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
  describe('A next-move exercise for prompt revision. Ten illustrative situations from the sensor-pod arm ' +
    'project are shown one at a time with the hand estimate of 0.0736 newton-meters. Choose the best of ' +
    'seven moves for each, commit, then read why.', LABEL);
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
  text('Next Move Chooser', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (panelVisible()) {
    drawScrollHint();
    return;   // the panel covers the drawing region
  }
  drawSituation();
}

function panelVisible() {
  return finished || showingTable;
}

// ---------- one situation ----------

function drawSituation() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const s = SITUATIONS[index];
  const answer = answers[index];

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Situation ' + (index + 1) + ' of ' + SITUATIONS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + SITUATIONS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  // the project values and tolerance, always visible
  textSize(small);
  y = drawBox(VALUES_TEXT, margin, y, w, 'white', 'seagreen', lead) + 8;

  fill('dimgray');
  noStroke();
  text('Situation (illustrative, not from any assistant):', margin, y);
  y += lead;
  textSize(narrow ? 16 : 17);
  y = drawBox(s.text, margin, y, w, 'white', 'steelblue', narrow ? 21 : 23) + 10;

  textSize(small);
  if (answer !== undefined) {
    const right = answer === s.move;
    if (!right) {
      fill('black');
      noStroke();
      y = wrapText('You chose: ' + answer + '.', margin, y, w, lead) + 4;
    }
    const t = (right ? '✓ Correct: ' : '✗ Not quite: ') + s.move + '. ' + s.why;
    y = drawBox(t, margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead);
  } else if (message) {
    y = drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  } else {
    fill('black');
    textStyle(BOLD);
    y = wrapText('What is the best next move?', margin, y, w, lead);
    textStyle(NORMAL);
    y = wrapText('Choose one of the seven moves from the list, then press Commit. You get one try per ' +
      'situation.', margin, y + 2, w, lead);
  }
  contentBottom = y;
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

function countCorrect() {
  return SITUATIONS.filter((s, i) => answers[i] === s.move).length;
}

function movesTableHtml() {
  return '<table style="border-collapse:collapse;font-size:14px;background:white">' +
    '<tr><th style="' + CELL + '">Situation</th><th style="' + CELL + '">Next move</th></tr>' +
    MOVES.map(([m, when]) => '<tr><td style="' + CELL + '">' + when + '</td><td style="' + CELL + '"><b>' +
      m + '</b></td></tr>').join('') + '</table>';
}

function showTablePanel() {
  panel.html('<p><b>The seven moves</b>, from the chapter section "Choosing the Next Move"</p>' +
    movesTableHtml() + '<p>' + VALUES_TEXT + '</p>');
  resetScroll = true;
}

function showSummary() {
  const score = countCorrect();
  const missed = SITUATIONS.map((s, i) => [s, i]).filter(([s, i]) => answers[i] !== s.move)
    .map(([s, i]) => '<li><b>Situation ' + (i + 1) + ':</b> ' + s.text + '<br>You chose: ' + answers[i] +
      '.<br><b>Key: ' + s.move + '.</b> ' + s.why + '</li>').join('');
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + SITUATIONS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the table and try again.</b> Mastery is ' + MASTERY + ' of ' +
      SITUATIONS.length + '.</p>' + movesTableHtml();
  }
  content += '<p>Situations 2 and 9 differ from situation 8 in one way: in 2 and 9 the prompt held the ' +
    'needed value and the reply mishandled it, so you ask about that step. In 8 the prompt lacked the ' +
    'value, so you add it. None of the ten moves is "Are you sure?", which points at nothing.</p>';
  if (missed) content += '<p><b>Situations you missed</b></p><ul>' + missed + '</ul>';
  panel.html(content);
  resetScroll = true;
}

// ---------- interaction ----------

function toggleTable() {
  showingTable = !showingTable;
  if (showingTable) showTablePanel();
  refresh();
}

function commit() {
  if (answers[index] !== undefined) return;
  if (moveSelect.value() === MOVE_PROMPT) {
    message = 'Choose a move from the list first, then press Commit.';
    redraw();
    return;
  }
  answers[index] = moveSelect.value();
  message = '';
  refresh();
}

function nextSituation() {
  showingTable = false;
  if (index < SITUATIONS.length - 1) {
    index++;
    moveSelect.selected(MOVE_PROMPT);
  } else {
    finished = true;
    showSummary();
  }
  refresh();
}

function restart() {
  index = 0;
  answers = [];
  finished = false;
  showingTable = false;
  message = '';
  moveSelect.selected(MOVE_PROMPT);
  refresh();
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const quiz = !finished;
  const answered = quiz && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(moveSelect, quiz && !showingTable);
  if (answered) moveSelect.attribute('disabled', ''); else moveSelect.removeAttribute('disabled');
  show(commitButton, quiz && !answered && !showingTable);
  show(nextButton, quiz && answered && !showingTable);
  nextButton.html(index < SITUATIONS.length - 1 ? 'Next situation' : 'Show summary');
  show(tableButton, quiz);
  tableButton.html(showingTable ? 'Back to situation ' + (index + 1) : 'Show moves table');
  show(retryButton, finished);
  show(panel, panelVisible());
  if (resetScroll && panelVisible()) {
    panel.elt.scrollTop = 0;
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y1 = drawHeight + 10;
  const y2 = drawHeight + 48;
  moveSelect.style('max-width', (canvasWidth - 20) + 'px');
  retryButton.position(10, y1);
  if (showingTable) {
    tableButton.position(10, y1);
  } else {
    // the select, then the action button, then the table button, wrapping to a second row as needed
    const action = answers[index] !== undefined ? nextButton : commitButton;
    flow([moveSelect, action, tableButton], y1, y2);
    commitButton.position(action.elt.offsetLeft, action.elt.offsetTop);
    nextButton.position(action.elt.offsetLeft, action.elt.offsetTop);
  }
  // keep the title visible above the panel
  panel.position(1, 40);
  panel.size(canvasWidth - 2, drawHeight - 41);
  panel.style('margin', '0');
  if (panel.elt.firstElementChild) panel.elt.firstElementChild.style.marginTop = '4px';
}

// Place elements left to right on row y1, moving to row y2 when the next one does not fit
function flow(elements, y1, y2) {
  let x = 10;
  let y = y1;
  for (const e of elements) {
    const w = Math.max(e.elt.offsetWidth, e === elements[1] ? Math.max(commitButton.elt.offsetWidth,
      nextButton.elt.offsetWidth) : 0);
    if (x + w > canvasWidth - 8 && x > 10 && y === y1) {
      x = 10;
      y = y2;
    }
    e.position(x, y);
    x += w + 8;
  }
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
