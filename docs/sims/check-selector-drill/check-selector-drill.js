// Check Selector Drill - p5.js MicroSim
// CANVAS_HEIGHT: 530
// Learning objective: recommend the single check most likely to expose the error in each
// of ten assistant claims, choosing from ten named checks.

let canvasWidth = 400;
let drawHeight = 485;
let controlHeight = 45;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const QUESTION = 'Which check would catch this?';
const INTRO = '"Ask the assistant again" is not on the list: asking again can repeat the same error.';
const MASTERY = 8;

// The ten checks, in the chapter's fixed order
const CHECKS = ['Unit check', 'Magnitude check', 'Sign and direction check', 'Limiting case check',
  'Special value check', 'Conservation law check', 'Self-consistency check', 'Independent method check',
  'Assumption list', 'Source lookup'];

// Ten constructed claims, each wrong in a different way (not quotations from any assistant)
const CLAIMS = [
  { claim: 'Output power is torque times speed: 0.050 N·m × 60 rpm = 3.0 W.',
    check: 'Unit check',
    why: 'rpm is not rad/s. Converting gives 0.314 W, so the claim is about 9.5 times too large.' },
  { claim: 'A solid printed link, 150 mm by 20 mm by 5 mm, has a mass of 187 g.',
    check: 'Magnitude check',
    why: 'The volume is 15 cm³, so 187 g implies 12.5 g/cm³, denser than lead.' },
  { claim: 'Tilting the arm to 30° above horizontal raises the shoulder torque from 0.092 N·m to 0.106 N·m.',
    check: 'Sign and direction check',
    why: 'Raising the arm shortens the lever arm, so the torque falls, to 0.0797 N·m.' },
  { claim: 'For the echo divider, V_out = V_in × R1 / (R1 + R2).',
    check: 'Limiting case check', also: 'Special value check',
    why: 'With R2 = 0 it gives 5 V where 0 V is required. The resistors are swapped.',
    note: 'R2 = 0 pushes one resistor to an extreme, which is what a limiting case does.' },
  { claim: 'The shoulder torque is 0.092 sin θ N·m, with θ above horizontal.',
    check: 'Special value check', also: 'Limiting case check',
    why: 'At θ = 0° it gives 0, where the horizontal torque is 0.092 N·m.',
    note: 'θ = 0° is a point where the answer is known exactly; it is also the end of the range, ' +
      'so a limiting case finds it too.' },
  { claim: 'At that load the servo draws about 0.04 A from its 5.0 V supply while delivering 0.314 W to the arm.',
    check: 'Conservation law check',
    why: 'The input is 0.2 W and the output 0.314 W, an efficiency of 157%.' },
  { claim: 'The total torque is 0.1104 N·m, which is under the 0.09 N·m limit, so the requirement is met.',
    check: 'Self-consistency check',
    why: 'The verdict contradicts the numbers in the same sentence.' },
  { claim: 'The hand of the arm (links 100 mm and 80 mm, shoulder 30°, elbow 45° from the first link) ' +
      'is 178.5 mm from the shoulder.',
    check: 'Independent method check',
    why: 'The law of cosines gives 166.5 mm, and the 12 mm gap exposes an angle-convention error.' },
  { claim: 'An echo time of 5.83 ms means the object is 1.000 m away.',
    context: 'The sensor is in a 5 °C garage.',
    check: 'Assumption list',
    why: 'The result used 343 m/s, the speed of sound at 20 °C. At 5 °C the distance is 0.975 m.' },
  { claim: 'The SV-9 servo can run from a 9 V battery.',
    check: 'Source lookup',
    why: 'The data sheet gives an absolute maximum of 7.2 V.' }
];

let index = 0;          // which claim is showing
let pending = '';       // check chosen in the select, not committed
let answers = [];       // committed check per claim (one attempt)
let finished = false;
let resetScroll = false;

let checkSelect, commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  checkSelect = createSelect();
  checkSelect.parent(document.querySelector('main'));
  checkSelect.option('Choose a check', '');
  for (const c of CHECKS) checkSelect.option(c, c);
  checkSelect.attribute('aria-label', 'Check to recommend');
  checkSelect.style('font-size', '15px');
  checkSelect.style('height', '30px');
  checkSelect.changed(() => choose(checkSelect.value()));
  commitButton = makeButton('Commit', commit);
  nextButton = makeButton('Next claim', nextClaim);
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
  describe('A verification drill. Ten confident assistant claims, each wrong in a different way, are ' +
    'shown one at a time with a list of ten checks. Choose the check most likely to expose the error ' +
    'and commit, then read whether it was right and why.', LABEL);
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
  text('Check Selector Drill', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const item = CLAIMS[index];
  const answer = answers[index];
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 4;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  let y = 42;
  text('Claim ' + (index + 1) + ' of ' + CLAIMS.length, margin, y);
  textAlign(RIGHT, TOP);
  text('Correct: ' + countCorrect() + ' of ' + CLAIMS.length, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  y += 24;

  textSize(small);
  fill('dimgray');
  y = wrapText(INTRO, margin, y, w, lead) + 4;

  // the claim, in the assistant's plain, confident voice
  textSize(narrow ? 16 : 17);
  y = drawBox('Assistant: "' + item.claim + '"', margin, y, w, 'white', 'steelblue', narrow ? 21 : 23) + 4;
  if (item.context) {
    textSize(small);
    textStyle(BOLD);
    fill('darkgoldenrod');
    y = wrapText('Situation: ' + item.context, margin, y, w, lead);
    textStyle(NORMAL);
  }
  y += 4;

  textSize(small);
  textStyle(BOLD);
  fill('black');
  y = wrapText(QUESTION, margin, y, w, lead) + 2;
  textStyle(NORMAL);

  y = drawChecks(item, answer, y, w, narrow) + 8;

  textSize(small);
  if (answer !== undefined) {
    const res = result(index);
    y = drawBox(feedback(index), margin, y, w, res === 'wrong' ? 'seashell' : 'honeydew',
      res === 'wrong' ? 'chocolate' : 'seagreen', lead);
  } else {
    fill('dimgray');
    y = wrapText(pending ? 'You chose ' + pending + '. Press Commit to check it. You get one try.'
      : 'Choose a check in the list below, then press Commit.', margin, y, w, lead);
  }
  contentBottom = y;
}

// The ten checks in two columns; the pending choice, the key, and a wrong choice are marked
function drawChecks(item, answer, y, w, narrow) {
  const size = narrow ? 14 : 15;
  const lead = size + 4;
  textSize(size);
  const cols = 2;
  const colW = (w - 8) / cols;
  const rows = Math.ceil(CHECKS.length / cols);
  for (let r = 0; r < rows; r++) {
    // fill down each column: 1-5 on the left, 6-10 on the right
    const cells = [];
    for (let c = 0; c < cols; c++) {
      const i = c * rows + r;
      if (i < CHECKS.length) cells.push({ i, c });
    }
    const labelOf = i => {
      const name = CHECKS[i];
      let mark = '';
      if (answer !== undefined) {
        if (name === item.check) mark = '✓ ';
        else if (name === item.also && name === answer) mark = '✓ ';
        else if (name === answer) mark = '✗ ';
      }
      return mark + (i + 1) + '. ' + name;
    };
    const h = Math.max(...cells.map(cl => splitLines(labelOf(cl.i), colW - 12).length)) * lead + 6;
    for (const cl of cells) {
      const name = CHECKS[cl.i];
      const x = margin + cl.c * (colW + 8);
      let bg = 'white';
      let color = 'black';
      let border = 'silver';
      if (answer !== undefined) {
        if (name === item.check || (name === item.also && name === answer)) {
          bg = 'honeydew'; color = 'darkgreen'; border = 'seagreen';
        } else if (name === answer) {
          bg = 'seashell'; color = 'firebrick'; border = 'chocolate';
        }
      } else if (name === pending) {
        bg = 'lightyellow'; border = 'goldenrod';
      }
      fill(bg);
      stroke(border);
      rect(x, y, colW, h, 4);
      noStroke();
      fill(color);
      const bold = name === pending || name === answer || (answer !== undefined && name === item.check);
      textStyle(bold ? BOLD : NORMAL);
      wrapText(labelOf(cl.i), x + 6, y + 3, colW - 12, lead);
      textStyle(NORMAL);
    }
    y += h + 3;
  }
  return y - 3;
}

// 'right', 'accepted', or 'wrong'
function result(i) {
  const item = CLAIMS[i];
  if (answers[i] === item.check) return 'right';
  if (item.also && answers[i] === item.also) return 'accepted';
  return 'wrong';
}

function feedback(i) {
  const item = CLAIMS[i];
  const note = item.note ? ' ' + item.note : '';
  const res = result(i);
  if (res === 'right') return '✓ Correct: ' + item.check + '. ' + item.why + note;
  if (res === 'accepted') {
    return '✓ Accepted. ' + item.check + ' is the more direct test here. ' + item.why + note;
  }
  return '✗ Not quite. The check that exposes this is ' + item.check + '. ' + item.why + note;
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

function choose(name) {
  if (answers[index] !== undefined) return;
  pending = name;
  refresh();
}

function commit() {
  if (answers[index] !== undefined || !pending) return;
  answers[index] = pending;
  refresh();
}

function nextClaim() {
  if (index < CLAIMS.length - 1) {
    index++;
    pending = '';
    checkSelect.selected('');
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
  checkSelect.selected('');
  refresh();
}

function countCorrect() {
  return CLAIMS.filter((c, i) => answers[i] !== undefined && result(i) !== 'wrong').length;
}

function showSummary() {
  const score = countCorrect();
  const rows = CLAIMS.map((item, i) => {
    const res = result(i);
    let li = '<li><b>Claim ' + (i + 1) + (res === 'wrong' ? ' ✗' : ' ✓') + ':</b> you chose ' + answers[i];
    if (res === 'accepted') li += ' (accepted; preferred: ' + item.check + ')';
    if (res === 'wrong') li += '. <b>Key: ' + item.check + '.</b> ' + item.why;
    else li += '.';
    return li + '</li>';
  }).join('');

  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + CLAIMS.length + '</b></p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b></p>';
  } else {
    content += '<p><b>Review the checks and try again.</b> Mastery is ' + MASTERY + ' of ' + CLAIMS.length +
      '. Ask what kind of failure the claim could hide: a unit, a size, a direction, a formula, energy, ' +
      'a contradiction, a route, a hidden value, or a fact that lives in a document.</p>';
  }
  content += '<ul>' + rows + '</ul>';
  content += '<p>Each check is the key for exactly one claim, so no single check catches every error. ' +
    'Asking the assistant again is not a check, because it can repeat the same error.</p>';
  content += '<p style="color:dimgray">All ten claims are constructed for this chapter, not quotations from ' +
    'any assistant. The SV-9 is an illustrative part.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = answers[index] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  show(checkSelect, !finished && !answered);
  show(commitButton, !finished && !answered);
  if (pending) commitButton.removeAttribute('disabled'); else commitButton.attribute('disabled', '');
  show(nextButton, !finished && answered);
  nextButton.html(index < CLAIMS.length - 1 ? 'Next claim' : 'Show summary');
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
    checkSelect.position(10, y1);
    commitButton.position(10 + checkSelect.elt.offsetWidth + 10, y1);
  }
  // keep the title visible above the summary panel
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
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
