// Prompt Revision Stepper - p5.js MicroSim
// CANVAS_HEIGHT: 585
// Learning objective: classify the defect in each of 4 replies in a prompt
// revision log by comparing the reply with a hand estimate of 0.0736 N·m.

let canvasWidth = 400;
let drawHeight = 500;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const ESTIMATE_TEXT = 'Hand estimate: 0.0736 N·m. Acceptable: within 5%, from 0.0699 to 0.0773 N·m.';

const DEFECTS = ['No checkable number', 'Number with no unit', 'Changed problem', 'Wrong step',
  'Matches the estimate'];
const DEFECT_PROMPT = 'Choose a defect';

// The defect table from the chapter section "Iterative Refinement"
const DEFECT_TABLE = [
  ['No checkable number', 'The reply is general advice', 'Add a goal and givens'],
  ['Number with no unit', 'A bare number, such as 73.6', 'Add a Units line'],
  ['Changed problem', 'The number differs from your estimate, and the steps use a value you never gave',
    'State that value or assumption in the prompt'],
  ['Wrong step', 'One step has an arithmetic or formula error', 'Ask a follow-up question about that step'],
  ['Matches the estimate', 'The number is within tolerance and the assumptions are yours',
    'Stop revising and measure']
];

const CELL = 'border:1px solid silver;padding:3px 6px;text-align:left;vertical-align:top';

// Prompt lines, as [label, text]; label null means a one-line prompt with no label
const LINES = {
  first: [null, 'Will my servo lift my arm with a sensor on it?'],
  goal: ['Goal', 'Calculate the torque the shoulder servo must supply to hold a sensor pod with the arm ' +
    'horizontal, and say whether it meets my requirement.'],
  givens: ['Givens', 'pod mass 50 g; link length 150 mm, with the pod at the end; servo stall torque ' +
    '0.18 N·m (from the data sheet, which I will confirm).'],
  requirement: ['Requirement', 'the required torque must be at most half the stall torque.'],
  units: ['Units', 'Use SI units. Give the torque in N·m.'],
  assumptions: ['Assumptions', 'the link has no mass; the arm is held still; the weight of the pod acts ' +
    'at the end of the link.']
};

// The revision log. "lines" lists the prompt; "fresh" lists the lines new in this version.
const VERSIONS = [
  { lines: ['first'], fresh: ['first'],
    reply: 'Probably. Most hobby servos can lift a small sensor on a short arm.',
    defect: 'No checkable number',
    why: 'The reply gives no torque, so there is nothing to compare with 0.0736 N·m. The prompt has no ' +
      'goal or givens.',
    check: 'No number to compare',
    change: 'None. This is the first draft.',
    next: 'Change made for version 2: the prompt was rebuilt from the problem card with Goal, Givens, and ' +
      'Requirement lines. A vague first draft has nothing worth keeping, so this is the one revision ' +
      'that changes more than one line.' },
  { lines: ['goal', 'givens', 'requirement'], fresh: ['goal', 'givens', 'requirement'],
    reply: 'Torque: 73.6. The requirement is not met.',
    defect: 'Number with no unit',
    why: '73.6 has no unit. As N·m it is 1,000 times the estimate. As N·mm it equals 0.0736 N·m, which ' +
      'would meet the requirement, so the verdict cannot be trusted either.',
    check: '73.6 has no unit. As N·m it is 1,000 times the estimate',
    change: 'Rebuilt from the problem card: Goal, Givens, and Requirement lines',
    next: 'Change made for version 3: added one line, "Units: Use SI units. Give the torque in N·m."' },
  { lines: ['goal', 'givens', 'requirement', 'units'], fresh: ['units'],
    reply: 'Pod torque 0.0736 N·m. Link torque, for an assumed link mass of 25 g at 0.075 m, 0.0184 N·m. ' +
      'Total 0.092 N·m. The requirement is not met.',
    defect: 'Changed problem',
    why: 'The arithmetic is right, but the 25 g link mass was never given. The total is 25% above the ' +
      'estimate, so the reply solved a different problem.',
    check: '0.092 is 25% above the estimate. The steps use a link mass the prompt never gave',
    change: 'Added the line "Units: Use SI units. Give the torque in N·m."',
    next: 'Change made for version 4: added one line, "Assumptions: the link has no mass; the arm is held ' +
      'still; the weight of the pod acts at the end of the link."' },
  { lines: ['goal', 'givens', 'requirement', 'units', 'assumptions'], fresh: ['assumptions'],
    reply: 'Pod torque 0.0736 N·m. The link has no mass, so this is the total. It is below the 0.09 N·m ' +
      'limit, so the requirement is met.',
    defect: 'Matches the estimate',
    why: '0.0736 is inside the tolerance band and uses only the assumptions in the prompt. Stop revising ' +
      'and measure.',
    check: '0.0736 is inside 0.0699 to 0.0773',
    change: 'Added the line "Assumptions: the link has no mass; the arm is held still; the weight of the ' +
      'pod acts at the end of the link."',
    next: 'Next action: the stop rule is met, so measure the real arm instead of revising again.' }
];
const MASTERY = 3;

let index = 0;
let answers = [];        // first (and only) committed defect per version
let finished = false;
let panelMode = null;    // null, 'prompt', or 'table' while a reference panel is open
let message = '';
let resetScroll = false; // scroll a newly filled panel to the top once it is visible

let defectSelect, commitButton, nextButton, promptButton, tableButton, retryButton, panel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  defectSelect = createSelect();
  defectSelect.parent(document.querySelector('main'));
  defectSelect.option(DEFECT_PROMPT);
  for (const d of DEFECTS) defectSelect.option(d);
  defectSelect.attribute('aria-label', 'Defect in this reply');
  defectSelect.style('font-size', '15px');
  defectSelect.style('height', '30px');
  defectSelect.changed(() => { message = ''; redraw(); });

  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next version', nextVersion);
  promptButton = makeButton('Show full prompt', () => togglePanel('prompt'));
  tableButton = makeButton('Show defect table', () => togglePanel('table'));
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
  describe('A prompt revision log for the sensor-pod torque calculation, stepped one version at a time. ' +
    'Each version shows the prompt, an illustrative reply, and the hand estimate of 0.0736 newton-meters. ' +
    'Classify the defect in each reply, then read why and see the one change made for the next version.',
    LABEL);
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
  text('Prompt Revision Stepper', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (panelVisible()) {
    drawScrollHint();
    return;   // the panel covers the drawing region
  }
  drawVersion();
}

function panelVisible() {
  return finished || panelMode !== null;
}

// ---------- one version ----------

function drawVersion() {
  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;
  const v = VERSIONS[index];
  const answer = answers[index];

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Version ' + (index + 1) + ' of ' + VERSIONS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + VERSIONS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  // the estimate and tolerance, always visible
  textSize(small);
  y = drawBox(ESTIMATE_TEXT, margin, y, w, 'white', 'seagreen', lead) + 8;

  // the prompt: new lines in full and highlighted, carried-over lines cut to one line
  fill('dimgray');
  noStroke();
  text('Prompt, version ' + (index + 1) + (index > 0 ? ' (highlighted lines are new):' : ':'), margin, y);
  y += lead;
  const lineH = narrow ? 18 : 19;
  textSize(narrow ? 13 : 14);
  const innerW = w - 20;
  // on narrow screens the carried-over lines share one line; the full prompt is a button away
  // and once the reply is classified, every line shrinks to one line to make room for the feedback
  const compact = narrow && answer !== undefined;
  const kept = v.lines.filter(key => !v.fresh.includes(key));
  const rows = compact ? v.lines.map(key => ({ key, short: true }))
    : narrow && kept.length > 1
    ? [{ kept }].concat(v.fresh.map(key => ({ key })))
    : v.lines.map(key => ({ key }));
  let h = 8;
  for (const r of rows) {
    h += r.key && !r.short && v.fresh.includes(r.key) ? freshHeight(r.key, innerW, lineH) + 6 : lineH;
  }
  fill('white');
  stroke('lightsteelblue');
  rect(margin, y, w, h + 4, 6);
  let ly = y + 8;
  for (const r of rows) {
    if (r.kept) {
      noStroke();
      fill('dimgray');
      textStyle(ITALIC);
      text(r.kept.map(key => LINES[key][0]).join(', ') + ' lines as before', margin + 10, ly);
      textStyle(NORMAL);
      ly += lineH;
    } else if (r.short) {
      if (v.fresh.includes(r.key)) {
        noStroke();
        fill('lightyellow');
        rect(margin + 4, ly - 2, w - 8, lineH, 3);
      }
      drawPlainLine(r.key, margin + 10, ly, innerW);
      ly += lineH;
    } else if (v.fresh.includes(r.key)) {
      ly = drawFreshLine(r.key, margin + 6, ly, innerW + 8, lineH) + 6;
    } else {
      drawPlainLine(r.key, margin + 10, ly, innerW);
      ly += lineH;
    }
  }
  y += h + 4 + 8;

  // the reply
  textSize(small);
  fill('dimgray');
  noStroke();
  text('Reply (illustrative):', margin, y);
  y += lead;
  textSize(narrow ? 15 : 16);
  y = drawBox(v.reply, margin, y, w, 'white', 'steelblue', narrow ? 20 : 21) + 10;

  textSize(small);
  if (answer !== undefined) {
    const right = answer === v.defect;
    const t = (right ? '✓ Correct: ' : '✗ Not quite: ') + v.defect + '. ' + v.why;
    y = drawBox(t, margin, y, w, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 6;
    fill('black');
    textStyle(BOLD);
    y = wrapText(v.next, margin, y, w, lead);
    textStyle(NORMAL);
  } else if (message) {
    y = drawBox(message, margin, y, w, 'lightyellow', 'goldenrod', lead);
  } else {
    fill('black');
    textStyle(BOLD);
    y = wrapText('What is wrong with this reply?', margin, y, w, lead);
    textStyle(NORMAL);
    y = wrapText('Compare the reply with the estimate, choose a defect from the list, then press Commit. ' +
      'You get one try per version.', margin, y + 2, w, lead);
  }
  contentBottom = y;
}

function lineText(key) {
  const [label, body] = LINES[key];
  return label ? label + ': ' + body : body;
}

// A carried-over line, cut to a single line with an ellipsis
function drawPlainLine(key, x, y, w) {
  const [label, body0] = LINES[key];
  noStroke();
  textStyle(BOLD);
  fill('dimgray');
  const head = label ? label + ':' : '';
  text(head, x, y);
  const hw = label ? textWidth(head) + 5 : 0;
  textStyle(NORMAL);
  if (!label) fill('black');
  let body = body0;
  if (textWidth(body) > w - hw) {
    while (body.length > 0 && textWidth(body + '…') > w - hw) body = body.slice(0, -1);
    body = body.trimEnd() + '…';
  }
  text(body, x + hw, y);
}

// Room kept free on the right for the "new" tag (none on narrow screens)
function tagRoom() {
  return canvasWidth < 520 ? 8 : 52;
}

function freshHeight(key, w, lineH) {
  textStyle(NORMAL);
  return splitLines(lineText(key), w - tagRoom()).length * lineH + 10;
}

// A line that is new in this version: highlighted, tagged "new", wrapped in full
function drawFreshLine(key, x, y, w, lineH) {
  const h = freshHeight(key, w - 8, lineH);
  fill('lightyellow');
  stroke('goldenrod');
  strokeWeight(2);
  rect(x, y - 3, w - 4, h, 5);
  strokeWeight(1);
  noStroke();
  if (tagRoom() > 8 && index > 0) {   // the first draft has nothing to compare with
    fill('darkgoldenrod');
    textStyle(BOLD);
    textAlign(RIGHT, TOP);
    text('new', x + w - 12, y + 2);
    textAlign(LEFT, TOP);
  }
  fill('black');
  textStyle(NORMAL);
  const label = LINES[key][0];
  const lines = splitLines(lineText(key), w - 8 - tagRoom());
  let ty = y + 2;
  lines.forEach((line, k) => {
    if (k === 0 && label) {
      const head = label + ':';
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

function countCorrect() {
  return VERSIONS.filter((v, i) => answers[i] === v.defect).length;
}

function defectTableHtml() {
  return '<table style="border-collapse:collapse;font-size:14px;background:white">' +
    '<tr><th style="' + CELL + '">Defect</th><th style="' + CELL + '">What you see when you compare</th>' +
    '<th style="' + CELL + '">Usual fix</th></tr>' +
    DEFECT_TABLE.map(r => '<tr>' + r.map((c, k) => '<td style="' + CELL + '">' + (k === 0 ? '<b>' + c + '</b>' : c) +
      '</td>').join('') + '</tr>').join('') + '</table>';
}

function showPromptPanel() {
  const v = VERSIONS[index];
  panel.html('<p><b>The full prompt, version ' + (index + 1) + '</b></p>' +
    '<div style="background:white;border:1px solid lightsteelblue;border-radius:6px;padding:6px 10px;' +
    'font-size:15px">' + v.lines.map(k => '<div style="margin:3px 0">' +
      (LINES[k][0] ? '<b>' + LINES[k][0] + ':</b> ' : '') + LINES[k][1] + '</div>').join('') + '</div>' +
    '<p>' + ESTIMATE_TEXT + '</p>');
  resetScroll = true;
}

function showTablePanel() {
  panel.html('<p><b>The five defects</b>, from the chapter section "Iterative Refinement"</p>' +
    defectTableHtml() + '<p>' + ESTIMATE_TEXT + '</p>');
  resetScroll = true;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + VERSIONS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the five defects and try again.</b> Mastery is ' + MASTERY + ' of ' +
      VERSIONS.length + '.</p>' + defectTableHtml();
  }
  content += '<p><b>The revision log</b> (replies are illustrative; check against 0.0736 N·m)</p>' +
    '<table style="border-collapse:collapse;font-size:14px;background:white">' +
    '<tr><th style="' + CELL + '">Version</th><th style="' + CELL + '">Change made</th>' +
    '<th style="' + CELL + '">Check against 0.0736 N·m</th><th style="' + CELL + '">Defect named</th></tr>' +
    VERSIONS.map((v, i) => '<tr><td style="' + CELL + '">' + (i + 1) + '</td><td style="' + CELL + '">' +
      v.change + '</td><td style="' + CELL + '">' + v.check + '</td><td style="' + CELL + '"><b>' + v.defect +
      '</b>' + (answers[i] === v.defect ? ' ✓' : '<br>You said: ' + answers[i]) + '</td></tr>').join('') +
    '</table>';
  content += '<p>After the first rebuild, every revision added exactly one line, so each change in the ' +
    'reply can be traced to that line. Each defect was visible only because the estimate existed. ' +
    'Version 4 meets the stop rule, so the next step is to measure the real arm.</p>';
  panel.html(content);
  resetScroll = true;
}

// ---------- interaction ----------

function togglePanel(mode) {
  panelMode = panelMode === mode ? null : mode;
  if (panelMode === 'prompt') showPromptPanel();
  if (panelMode === 'table') showTablePanel();
  refresh();
}

function commit() {
  if (answers[index] !== undefined) return;
  if (defectSelect.value() === DEFECT_PROMPT) {
    message = 'Choose a defect from the list first, then press Commit.';
    redraw();
    return;
  }
  answers[index] = defectSelect.value();
  message = '';
  refresh();
}

function nextVersion() {
  panelMode = null;
  if (index < VERSIONS.length - 1) {
    index++;
    defectSelect.selected(DEFECT_PROMPT);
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
  panelMode = null;
  message = '';
  defectSelect.selected(DEFECT_PROMPT);
  refresh();
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const quiz = !finished;
  const answered = quiz && answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(defectSelect, quiz && panelMode === null);
  if (answered) defectSelect.attribute('disabled', ''); else defectSelect.removeAttribute('disabled');
  show(commitButton, quiz && !answered && panelMode === null);
  show(nextButton, quiz && answered && panelMode === null);
  nextButton.html(index < VERSIONS.length - 1 ? 'Next version' : 'Show revision log');
  show(promptButton, quiz && panelMode !== 'table');
  promptButton.html(panelMode === 'prompt' ? 'Back to version ' + (index + 1) : 'Show full prompt');
  show(tableButton, quiz && panelMode !== 'prompt');
  tableButton.html(panelMode === 'table' ? 'Back to version ' + (index + 1) : 'Show defect table');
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
  retryButton.position(10, y1);
  defectSelect.position(10, y1);
  const bx = 10 + defectSelect.elt.offsetWidth + 8;
  commitButton.position(bx, y1);
  nextButton.position(bx, y1);
  if (panelMode !== null) {
    promptButton.position(10, y1);
    tableButton.position(10, y1);
  } else {
    promptButton.position(10, y2);
    tableButton.position(10 + promptButton.elt.offsetWidth + 8, y2);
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
