// Privacy Check Sorter - p5.js MicroSim
// CANVAS_HEIGHT: 520
// Learning objective: judge which of the three privacy-check outcomes applies
// to each of 12 items a student might paste into an assistant.

let canvasWidth = 400;
let drawHeight = 400;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const OUTCOMES = ['Send as it is', 'Send after removing or replacing the private part', 'Do not send'];

// "When it applies", from the table in the chapter section "A One-Minute Privacy Check"
const WHEN = {
  'Send as it is': 'nothing private, confidential, or restricted.',
  'Send after removing or replacing the private part': 'the task still works without that part.',
  'Do not send': 'the item itself is the secret, or you lack permission.'
};

const QUESTION = 'Would you send this to an assistant as it is, after a change, or not at all?';

// The key, in fixed order. All people, passwords, and documents are invented.
const ITEMS = [
  { text: "Pod mass 50 g, link length 150 mm, and the stall torque 0.18 N·m from the kit servo's data sheet",
    outcome: 'Send as it is',
    why: 'These are ordinary measurements about equipment, with nothing personal, secret, or restricted.' },
  { text: 'A Pico 2 W script whose Wi-Fi line holds your home network name and password',
    outcome: 'Send after removing or replacing the private part',
    why: 'The password is a secret and the name identifies your home. The servo question does not need ' +
      'them, so replace them with the placeholders YOUR_SSID and YOUR_PASSWORD.' },
  { text: "The long access token string for your team's cloud data logger, pasted so the assistant can fix a login error",
    outcome: 'Do not send',
    why: "The token's value is the secret. Describe the error without it. If it was sent, treat the token " +
      'as exposed and replace it.' },
  { text: 'Twelve torque readings you took on the lab bench, with units and no names',
    outcome: 'Send as it is',
    why: 'Your own measurements carry nothing personal or confidential.' },
  { text: "A project table that lists each teammate's full name, personal email address, and phone number",
    outcome: 'Send after removing or replacing the private part',
    why: 'The task needs the roles, not the contact details. Replace each person with a label, ' +
      'Teammate A, Teammate B, and so on.' },
  { text: 'A closed-book exam question your instructor told the class not to share',
    outcome: 'Do not send',
    why: 'Course rules forbid sharing it. Chapter 6 covers learning with AI inside those rules.' },
  { text: 'A MicroPython error message with the five lines of your own servo code around it, and those ' +
      'lines contain no password or name',
    outcome: 'Send as it is',
    why: 'It holds nothing private, so the assistant gets exactly what it needs to read the error.' },
  { text: 'Three full pages copied from a textbook chapter so the assistant can summarize them',
    outcome: 'Send after removing or replacing the private part',
    why: "Copying whole pages of someone else's work may break its license or the service's terms. " +
      'Paste your own notes or the few lines you need and name the source.' },
  { text: 'A drawing from your internship marked Confidential, with a customer name and part numbers',
    outcome: 'Do not send',
    why: 'You lack permission to share it outside the company. Ask your supervisor whether an approved ' +
      'tool exists.' },
  { text: 'A made-up practice problem with the same structure as the internship drawing, using invented ' +
      'dimensions and no part numbers',
    outcome: 'Send as it is',
    why: 'Invented numbers carry none of the confidential content, so the structure can be discussed freely.' },
  { text: "A photo of your lab notebook page that also shows a teammate's name and a password written in the margin",
    outcome: 'Send after removing or replacing the private part',
    why: 'The question needs only the calculation. Crop the photo or retype the calculation as text.' },
  { text: "Your instructor's unpublished answer key for the next lab",
    outcome: 'Do not send',
    why: 'It is not yours to share, and using it would defeat the purpose of the lab. Chapter 6 covers ' +
      'the course rules.' }
];

const MASTERY = 10;

let index = 0;          // which item is showing
let answers = [];       // the learner's first (and only) outcome per item
let finished = false;
let resetScroll = false; // scroll a newly filled summary to the top once it is visible

let outcomeButtons = [];
let nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const name of OUTCOMES) outcomeButtons.push(makeButton(name, () => choose(name)));
  nextButton = makeButton('Next item', nextItem);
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
  describe('A privacy-check sorting exercise. Twelve items a student might paste into an AI assistant ' +
    'are shown one at a time. For each, choose Send as it is, Send after removing or replacing the ' +
    'private part, or Do not send, then read why.', LABEL);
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
  text('Privacy Check Sorter', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = ITEMS[index];
  const choice = answers[index];
  const narrow = canvasWidth < 520;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Item ' + (index + 1) + ' of ' + ITEMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + ITEMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  textSize(small);
  fill('dimgray');
  y = wrapText('A student wants to paste this (illustrative; all names and secrets are invented, ' +
    'and this is not legal advice):', margin, y, w, lead) + 2;

  textSize(narrow ? 16 : 17);
  y = drawBox(item.text, margin, y, w, 'white', 'steelblue', narrow ? 21 : 23) + 10;

  textSize(small);
  if (choice === undefined) {
    textStyle(BOLD);
    fill('black');
    y = wrapText(QUESTION, margin, y, w, lead) + 6;
    textStyle(NORMAL);
  }

  // the three outcomes and when each applies
  for (const name of OUTCOMES) {
    y = drawOutcomeRow(name, margin, y, w, lead) + 3;
  }

  if (choice !== undefined) {
    const right = choice === item.outcome;
    const message = (right ? '✓ Correct: ' : '✗ Not quite: ') + item.outcome + '. ' + item.why;
    textSize(narrow ? 14 : 16);
    y = drawBox(message, margin, y + 6, w, right ? 'honeydew' : 'seashell',
      right ? 'seagreen' : 'chocolate', narrow ? 19 : 21);
  }
  contentBottom = y;
}

// Bold outcome name followed by "when it applies", wrapped as one paragraph
function drawOutcomeRow(name, x, y, w, lead) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  const head = name + ':';
  const hw = textWidth(head) + 6;
  textStyle(NORMAL);
  // the first line starts after the bold name; later lines start at x
  const words = WHEN[name].split(' ');
  let line = '';
  let lineW = w - hw;
  let rows = [];
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (textWidth(trial) > lineW && line) {
      rows.push(line);
      line = word;
      lineW = w;
    } else {
      line = trial;
    }
  }
  if (line) rows.push(line);
  if (hw > w * 0.75) {
    // the name alone nearly fills the line, so put the description below it
    textStyle(BOLD);
    text(head, x, y);
    textStyle(NORMAL);
    return wrapText(WHEN[name], x, y + lead, w, lead);
  }
  textStyle(BOLD);
  text(head, x, y);
  textStyle(NORMAL);
  rows.forEach((r, k) => {
    text(r, k === 0 ? x + hw : x, y);
    y += lead;
  });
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

function choose(name) {
  if (answers[index] !== undefined) return;   // one attempt each
  answers[index] = name;
  refresh();
}

function nextItem() {
  if (index < ITEMS.length - 1) {
    index++;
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
  refresh();
}

function countCorrect() {
  return ITEMS.filter((it, i) => answers[i] === it.outcome).length;
}

function showSummary() {
  const score = countCorrect();
  const outcomes = OUTCOMES.map(o => '<li><b>' + o + ':</b> ' + WHEN[o] + '</li>').join('');
  const byOutcome = OUTCOMES.map(o => {
    const total = ITEMS.filter(it => it.outcome === o).length;
    const right = ITEMS.filter((it, i) => it.outcome === o && answers[i] === o).length;
    return '<li>' + o + ': ' + right + ' of ' + total + '</li>';
  }).join('');
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => answers[i] !== it.outcome)
    .map(([it, i]) => '<li><b>Item ' + (i + 1) + ':</b> ' + it.text + '<br>You said: ' + answers[i] +
      '.<br><b>Key: ' + it.outcome + '.</b> ' + it.why + '</li>').join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + ITEMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the permission test and try again.</b> Mastery is ' + MASTERY + ' of ' +
      ITEMS.length + '.</p><ul>' + outcomes + '</ul>' +
      '<p><b>The permission test:</b> if you would need permission to email it to a stranger, you need ' +
      'the same permission to paste it into an assistant. <b>The task test:</b> if the answer does not ' +
      'depend on a private part, remove it or replace it with a placeholder.</p>';
  }
  content += '<p><b>Correct for each outcome</b> (the key has 4 of each)</p><ul>' + byOutcome + '</ul>';
  if (missed) content += '<p><b>Items you missed</b></p><ul>' + missed + '</ul>';
  content += '<p style="color:dimgray">All items are illustrative and invented. This is not legal advice; ' +
    'follow your course and employer policy.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  outcomeButtons.forEach((button, i) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const chosen = answered && answers[index] === OUTCOMES[i];
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
  });
  show(nextButton, !finished && answered);
  nextButton.html(index < ITEMS.length - 1 ? 'Next item' : 'Show summary');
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
  let y = drawHeight + 8;
  if (finished) {
    retryButton.position(10, y);
  } else {
    y = flowButtons(outcomeButtons, 10, y);
    // Next shares the last row on narrow screens, where the outcome buttons wrap
    const last = outcomeButtons[outcomeButtons.length - 1];
    const nx = last.elt.offsetLeft + last.elt.offsetWidth + 16;
    if (y > drawHeight + 8 + 36 && nx + nextButton.elt.offsetWidth <= canvasWidth - 6) {
      nextButton.position(nx, y - 36);
    } else {
      nextButton.position(10, y);
    }
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place buttons left to right, wrapping to a new row when needed; return the y of the next row
function flowButtons(buttons, x, y) {
  let cx = x;
  for (const button of buttons) {
    const w = button.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 36;
    }
    button.position(cx, y);
    cx += w + 6;
  }
  return y + 36;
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
