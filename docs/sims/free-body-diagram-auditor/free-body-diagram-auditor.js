// Free-Body Diagram Auditor - p5.js MicroSim
// CANVAS_HEIGHT: 625
// Learning objective: judge nine assistant-written descriptions of free-body diagrams as correct or
// in error, and name the kind of error in each faulty one (mastery: 7 of 9 on the single attempt).

let canvasWidth = 400;
let drawHeight = 540;
let controlHeight = 85;
let canvasHeight = drawHeight + controlHeight;
let margin = 16;
let contentBottom = 0;   // lowest y drawn in the drawing region (for layout checks)

const MASTERY = 7;       // of 9 items right on the single attempt
const QUESTION = 'Is this free-body diagram right? If not, what kind of error is it?';
const KINDS = ['Missing force', 'Extra force', 'Wrong direction', 'Wrong magnitude', 'Force on the wrong body'];
const NO_KIND = 'Choose the error kind';
const VERDICTS = ['Correct', 'Has an error'];

// ---------- the two scenarios, computed from the chapter's values ----------

const G = 9.81;                       // m/s²
// Scenario S: 0.50 kg sled pulled by 2.0 N at 30° above +x, mu = 0.30, sliding toward +x
const S_W = 0.50 * G;                 // 4.905 N
const S_T = 2.0;                      // N
const S_TH = 30;                      // degrees above +x
const S_N = S_W - S_T * Math.sin(S_TH * Math.PI / 180);   // 3.905 N
const S_F = 0.30 * S_N;               // 1.1715 N, kinetic friction toward -x
const S_TX = S_T * Math.cos(S_TH * Math.PI / 180);        // 1.732 N, the pull's x part
// Scenario A: one-link arm held still and horizontal; body = link + pod
const A_WL = 0.025 * G;               // 0.245 N at 0.075 m
const A_WP = 0.050 * G;               // 0.4905 N at 0.150 m
const A_R = A_WL + A_WP;              // 0.736 N up at the shoulder
const A_TAU = A_WL * 0.075 + A_WP * 0.150;   // 0.0920 N·m counterclockwise

const SCEN_TEXT = {
  S: 'Scenario S: a 0.50 kg sled (weight 4.905 N), μ = 0.30, pulled by a string with 2.0 N at 30° above +x ' +
    'and sliding toward +x. Axes: x to the right, z up.',
  A: 'Scenario A: the one-link arm, held still and horizontal. Link 0.025 kg, 0.150 m long; pod 0.050 kg at ' +
    '0.150 m from the shoulder. The body is link plus pod. Counterclockwise is positive.'
};

// Force sets. dir: 'up', 'down', 'left', 'right', or an angle in degrees above +x.
// at: where the tail sits (sled: 'center', 'front', 'bottomBack', 'bottomFront', 'frontLow', 'bench';
// arm: 'shoulder', 'mid', 'end'). Labels: lines for wide panels, short for narrow panels.
function sledCorrect() {
  return [
    { id: 'W', mag: S_W, dir: 'down', at: 'center', col: 'firebrick', lines: ['W = 4.905 N'], short: 'W 4.905 N' },
    { id: 'N', mag: S_N, dir: 'up', at: 'center', col: 'royalblue', lines: ['N = 3.905 N'], short: 'N 3.905 N' },
    { id: 'T', mag: S_T, dir: S_TH, at: 'front', col: 'darkorange', lines: ['T = 2.0 N'], short: 'T 2.0 N' },
    { id: 'f', mag: S_F, dir: 'left', at: 'bottomBack', col: 'seagreen', lines: ['f = 1.17 N'], short: 'f 1.17 N' }
  ];
}

function armCorrect() {
  return [
    { id: 'WL', mag: A_WL, dir: 'down', at: 'mid', col: 'firebrick', lines: ['link', '0.245 N'], short: '0.245 N' },
    { id: 'WP', mag: A_WP, dir: 'down', at: 'end', col: 'firebrick', lines: ['pod', '0.491 N'], short: '0.491 N' },
    { id: 'R', mag: A_R, dir: 'up', at: 'shoulder', col: 'royalblue', lines: ['pivot R', '0.736 N'], short: '0.736 N' },
    { id: 'tau', mag: A_TAU, dir: 'ccw', at: 'shoulder', col: 'darkorange',
      lines: ['servo τ = 0.092 N·m', 'counterclockwise'], short: ['0.092 N·m', 'CCW'] }
  ];
}

// Copy a force set and change one force
function edit(set, id, changes) {
  return set.map(f => f.id === id ? Object.assign({}, f, changes, { flag: true }) : Object.assign({}, f));
}

const SLED_LIST = 'Weight 4.905 N down; normal force 3.905 N up; pull 2.0 N at 30° above +x; friction 1.17 N toward −x';
const ARM_LIST = 'Link weight 0.245 N down at 0.075 m; pod weight 0.491 N down at 0.150 m; pivot force 0.736 N up ' +
  'at the shoulder; servo torque 0.092 N·m';

// The nine items in fixed order. "described" is the force set the assistant's description gives.
const ITEMS = [
  { scen: 'S', answer: 'Correct', kind: null,
    text: SLED_LIST + '.',
    described: sledCorrect(),
    why: 'The four forces on the sled all have agents, and the vertical forces sum to zero: 3.905 + 1.000 − 4.905 = 0.' },
  { scen: 'S', answer: 'Has an error', kind: 'Wrong magnitude',
    text: 'Weight 4.905 N down; normal force 4.905 N up; pull 2.0 N at 30° above +x; friction 1.47 N toward −x.',
    described: edit(edit(sledCorrect(), 'N', { mag: S_W, lines: ['N = 4.905 N'], short: 'N 4.905 N' }),
      'f', { mag: 0.30 * S_W, lines: ['f = 1.47 N'], short: 'f 1.47 N' }),
    why: 'The pull has an upward part of 1.000 N, so the normal force is 3.905 N and friction is 1.17 N.' },
  { scen: 'S', answer: 'Has an error', kind: 'Extra force',
    text: SLED_LIST + '; and a “force of motion” of 1.73 N toward +x.',
    described: sledCorrect().concat([{ id: 'M', mag: S_TX, dir: 'right', at: 'frontLow', col: 'purple', flag: true,
      lines: ['“force of motion”', '1.73 N'], short: ['motion', '1.73 N'] }]),
    why: 'Nothing exerts a force of motion. The 1.73 N is the pull\'s x component and is already counted.' },
  { scen: 'S', answer: 'Has an error', kind: 'Wrong direction',
    text: 'Weight 4.905 N down; normal force 3.905 N up; pull 2.0 N at 30° above +x; friction 1.17 N toward +x.',
    described: edit(sledCorrect(), 'f', { dir: 'right', at: 'bottomFront' }),
    why: 'Kinetic friction opposes the sliding, so it points toward −x.' },
  { scen: 'S', answer: 'Has an error', kind: 'Missing force',
    text: 'Weight 4.905 N down; pull 2.0 N at 30° above +x; friction 1.17 N toward −x.',
    described: edit(sledCorrect(), 'N', { ghost: true, lines: ['missing: N', '3.905 N'], short: 'missing N' }),
    why: 'The bench pushes up on the sled, so the normal force is missing. Without it the vertical forces do not balance.' },
  { scen: 'A', answer: 'Correct', kind: null,
    text: ARM_LIST + ' counterclockwise.',
    described: armCorrect(),
    why: 'The vertical forces sum to zero, and the moments about the shoulder sum to zero within rounding: ' +
      '0.092 − 0.245 × 0.075 − 0.491 × 0.150 is about 0 (it is −0.000025 N·m).' },
  { scen: 'A', answer: 'Has an error', kind: 'Wrong magnitude',
    text: 'Link weight 0.245 N down at 0.075 m; pod weight 0.491 N down at 0.150 m; pivot force 0.491 N up at the ' +
      'shoulder; servo torque 0.092 N·m counterclockwise.',
    described: edit(armCorrect(), 'R', { mag: A_WP, lines: ['pivot R', '0.491 N'], short: '0.491 N' }),
    why: 'The pivot force must support both weights: 0.245 + 0.491 = 0.736 N.' },
  { scen: 'A', answer: 'Has an error', kind: 'Wrong direction',
    text: ARM_LIST + ' clockwise.',
    described: edit(armCorrect(), 'tau', { dir: 'cw', lines: ['servo τ = 0.092 N·m', 'clockwise'],
      short: ['0.092 N·m', 'CW'] }),
    why: 'The weights turn the arm clockwise, so the servo must turn it counterclockwise to hold it still.' },
  { scen: 'S', answer: 'Has an error', kind: 'Force on the wrong body',
    text: SLED_LIST + '; and a force of 3.905 N down at the bench, labeled “reaction of the sled on the bench”.',
    described: sledCorrect().concat([{ id: 'B', mag: S_N, dir: 'down', at: 'bench', col: 'purple', flag: true,
      lines: ['sled on bench', '3.905 N'], short: '3.905 N' }]),
    why: 'That force acts on the bench, not on the sled. It belongs on the bench\'s diagram, so it does not appear ' +
      'on the sled\'s.' }
];

// ---------- state ----------

let pos = 0;
let answers = [];        // per item: { verdict, kind }, the single attempt
let pending = { verdict: null, kind: null };
let finished = false;
let message = '';
let resetScroll = false;

let verdictButtons = [];
let kindSelect, commitButton, nextButton, retryButton, summaryPanel;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const v of VERDICTS) verdictButtons.push(makeButton(v, () => chooseVerdict(v)));
  kindSelect = createSelect();
  kindSelect.parent(document.querySelector('main'));
  kindSelect.attribute('aria-label', 'Kind of error');
  kindSelect.style('font-size', '15px');
  kindSelect.style('height', '30px');
  kindSelect.option(NO_KIND);
  for (const k of KINDS) kindSelect.option(k);
  kindSelect.changed(() => {
    pending.kind = kindSelect.value() === NO_KIND ? null : kindSelect.value();
    message = '';
    redraw();
  });
  commitButton = makeButton('Commit', commit);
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
  describe('An assistant\'s description of a free-body diagram, for a sled pulled by a string or for a ' +
    'one-link arm held still, drawn to scale. Choose Correct or Has an error, and for an error choose one ' +
    'of five kinds: missing force, extra force, wrong direction, wrong magnitude, or force on the wrong ' +
    'body. Press Commit to see the correct diagram beside the described one and the reason. Nine items.', LABEL);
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
  text('Free-Body Diagram Auditor', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished) {
    drawScrollHint();
    return;   // the summary panel covers the drawing region
  }

  const w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  const size = narrow ? 14 : 15;
  const small = narrow ? 13 : 15;
  const item = ITEMS[pos];
  const answer = answers[pos];

  let y = drawHeader('Item ' + (pos + 1) + ' of ' + ITEMS.length, 'Right: ' + countRight() + ' of ' + ITEMS.length, 42);
  y = drawClaimBox(item, margin, y, w, size, small) + 6;

  // the two diagram panels, side by side
  const gap = narrow ? 6 : 10;
  const pw = (w - gap) / 2;
  const ph = narrow ? 152 : 206;
  drawPanel(item, item.described, narrow ? 'Described' : 'As described', margin, y, pw, ph, !!answer);
  if (answer) {
    drawPanel(item, item.scen === 'S' ? sledCorrect() : armCorrect(), narrow ? 'Correct' : 'Correct diagram',
      margin + pw + gap, y, pw, ph, false);
  } else {
    drawHiddenPanel(margin + pw + gap, y, pw, ph, narrow);
  }
  y += ph + 6;

  // feedback or instructions
  textSize(small);
  const lead = small + 4;
  let paras;
  if (answer) {
    const ok = isRight(pos);
    const chose = 'You chose: ' + answer.verdict + (answer.kind ? ' (' + answer.kind + ')' : '') + '. Answer: ' +
      item.answer + (item.kind ? ' (' + item.kind + ')' : '') + '.';
    const partial = !ok && answer.verdict === 'Has an error' && item.answer === 'Has an error' ?
      ' Your verdict was right, but the kind of error was not.' : '';
    // narrow: the chosen buttons stay highlighted below, so only the answer is restated
    const first = narrow ? 'Answer: ' + item.answer + (item.kind ? ' (' + item.kind + ')' : '') + '.' : chose;
    paras = [{ t: first + partial, color: 'black' },
      { t: (ok ? 'Correct: ' : 'Not quite: ') + item.why, color: ok ? 'seagreen' : 'chocolate', bold: true }];
  } else {
    paras = [];
    if (message) paras.push({ t: message, color: 'firebrick', bold: true });
    paras.push({ t: 'Name an agent for every arrow, then check that the forces (and, for the arm, the moments) ' +
      'balance. Choose a verdict below and press Commit. One attempt per item.', color: 'black' });
  }
  y = drawParas(paras, margin, y, w, lead);
  contentBottom = y;
}

// ---------- diagram panels ----------

function drawHiddenPanel(x, y, w, h, narrow) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(narrow ? 13 : 14);
  text(narrow ? 'Correct' : 'Correct diagram', x + 8, y + 7);
  textStyle(NORMAL);
  fill('dimgray');
  textSize(narrow ? 13 : 15);
  textAlign(CENTER, CENTER);
  const lines = splitLines('Shown after you commit.', w - 20);
  lines.forEach((ln, k) => text(ln, x + w / 2, y + h / 2 + (k - (lines.length - 1) / 2) * 18));
  textAlign(LEFT, TOP);
}

function drawPanel(item, forces, caption, x, y, w, h, revealed) {
  const narrow = w < 260;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 6);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(narrow ? 13 : 14);
  text(caption, x + 8, y + 7);
  textStyle(NORMAL);
  const ctx = { x: x, y: y, w: w, h: h, narrow: narrow, revealed: revealed };
  if (item.scen === 'S') drawSled(forces, ctx, caption);
  else drawArm(forces, ctx, caption);
}

// Sled free-body diagram. All arrows share one scale (pixels per newton).
function drawSled(forces, c, caption) {
  const s = (c.h - 44) / (2 * S_W);           // room for the largest up and down arrows
  const boxW = c.narrow ? 34 : 44, boxH = c.narrow ? 18 : 22;
  const cx = c.x + c.w * (c.narrow ? 0.42 : 0.40);
  const cy = c.y + 30 + S_W * s;
  scaleBar(c, s, 1, '1 N', caption);

  // item 9's extra force sits on the bench, which is not part of the sled
  const bench = forces.find(f => f.at === 'bench');
  if (bench) {
    noFill();
    stroke('gray');
    strokeWeight(1);
    drawingContext.setLineDash([4, 3]);
    rect(c.x + 8, cy + boxH / 2, c.w - 16, 8);
    drawingContext.setLineDash([]);
    noStroke();
    fill('dimgray');
    textSize(12);
    textAlign(RIGHT, TOP);
    text('bench', c.x + c.w - 10, cy + boxH / 2 + 10);
    textAlign(LEFT, TOP);
  }

  fill('lightsteelblue');
  stroke('steelblue');
  strokeWeight(1.5);
  rect(cx - boxW / 2, cy - boxH / 2, boxW, boxH, 3);

  for (const f of forces) {
    const tail = {
      center: [cx, cy], front: [cx + boxW / 2, cy], bottomBack: [cx - boxW / 2, cy + boxH / 2 - 3],
      bottomFront: [cx + boxW / 2, cy + boxH / 2 - 3], frontLow: [cx + boxW / 2, cy + boxH / 2 - 4],
      bench: [cx + boxW / 2 - 4, cy + boxH / 2 + 1]
    }[f.at];
    const [dx, dy] = unit(f.dir);
    const tip = [tail[0] + dx * f.mag * s, tail[1] + dy * f.mag * s];
    if (f.ghost) {
      if (!c.revealed) continue;     // a missing force is only marked after the commit
      dashedArrow(tail[0], tail[1], tip[0], tip[1], 'gray');
    } else {
      arrow(tail[0], tail[1], tip[0], tip[1], f.col);
    }
    // label placement for each force
    let lx, ly, align;
    if (f.id === 'W') { lx = tip[0] - 6; ly = tip[1] - 8; align = RIGHT; }
    else if (f.id === 'N') { lx = tip[0] - 6; ly = tip[1] + 2; align = RIGHT; }
    else if (f.id === 'T') { lx = tip[0] + 4; ly = tip[1] - 6; align = LEFT; }
    else if (f.id === 'f') {
      if (f.dir === 'left' && c.narrow) { lx = cx - boxW / 2 - 2; ly = cy + boxH / 2 + 12; align = RIGHT; }
      else if (f.dir === 'left') { lx = tip[0] - 4; ly = tip[1] - 8; align = RIGHT; }
      else { lx = tip[0] + 4; ly = tip[1] + 2; align = LEFT; }
    } else if (f.id === 'M') { lx = tip[0] + 4; ly = tip[1] + 2; align = LEFT; }
    else { lx = tip[0] + 5; ly = tip[1] - 22; align = LEFT; }   // bench force
    forceLabel(f, lx, ly, align, c);
  }
}

// One-link arm free-body diagram: shoulder at the left, arm pointing +x.
function drawArm(forces, c, caption) {
  const s = (c.h - 50) / (A_R + A_WP);        // pixels per newton, room for pivot up and pod weight down
  const sx = c.x + (c.narrow ? 26 : 30);
  const sy = c.y + 34 + A_R * s;
  const L = Math.min(c.w - (sx - c.x) - (c.narrow ? 52 : 64), 240);   // pixels for 0.150 m
  const mx = sx + L / 2, px = sx + L;
  scaleBar(c, s, c.narrow ? 0.25 : 0.5, c.narrow ? '0.25 N' : '0.5 N', caption);

  // dimension line: 0.075 m and 0.150 m from the shoulder
  const dy = sy - (c.narrow ? 24 : 30);
  stroke('gray');
  strokeWeight(1);
  line(sx, dy, px, dy);
  for (const xx of [sx, mx, px]) line(xx, dy - 4, xx, dy + 4);
  noStroke();
  fill('dimgray');
  textSize(12);
  // each tick is labeled with its distance from the shoulder
  textAlign(LEFT, BOTTOM);
  for (const [xx, str] of [[mx, '0.075 m'], [px, '0.150 m']]) {
    const tw = textWidth(str);
    text(str, Math.min(xx - tw / 2, c.x + c.w - 4 - tw), dy - 5);
  }
  textAlign(LEFT, TOP);

  // link, pod, and shoulder
  stroke('steelblue');
  strokeWeight(6);
  line(sx, sy, px, sy);
  fill('lightsteelblue');
  stroke('steelblue');
  strokeWeight(1.5);
  rect(px - 8, sy - 8, 16, 16, 3);
  fill('white');
  circle(sx, sy, 12);
  noStroke();
  fill('steelblue');
  circle(sx, sy, 4);

  for (const f of forces) {
    if (f.id === 'tau') {
      torqueArc(sx, sy, c.narrow ? 16 : 20, f.dir === 'ccw', f.col);
      forceLabel(f, c.x + 6, sy + (c.narrow ? 20 : 24), LEFT, c);
      continue;
    }
    const x0 = f.at === 'shoulder' ? sx : f.at === 'mid' ? mx : px;
    const [ux, uy] = unit(f.dir);
    const tip = [x0 + ux * f.mag * s, sy + uy * f.mag * s];
    arrow(x0, sy, tip[0], tip[1], f.col);
    // the pivot label stays at the top, clear of the dimension line, even when the arrow is short
    if (f.id === 'R') forceLabel(f, x0 + 6, sy - A_R * s - 2, LEFT, c);
    else forceLabel(f, x0 + 6, tip[1] - (c.narrow ? 10 : 16), LEFT, c);
  }
}

// Curved arrow around the shoulder on its left side; ccw is counterclockwise as seen on screen
function torqueArc(cx, cy, r, ccw, col) {
  const a0 = 120, a1 = 240;               // math angles (degrees, counterclockwise, y up)
  const pts = [];
  for (let a = a0; a <= a1; a += 5) {
    const t = a * Math.PI / 180;
    pts.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]);
  }
  noFill();
  stroke(col);
  strokeWeight(3);
  beginShape();
  for (const p of pts) vertex(p[0], p[1]);
  endShape();
  // arrowhead at the end the rotation runs toward
  const end = ccw ? a1 : a0;
  const t = end * Math.PI / 180;
  const ex = cx + r * Math.cos(t), ey = cy - r * Math.sin(t);
  // tangent for increasing math angle is (-sin t, cos t) in y-up coordinates
  let tx = -Math.sin(t), ty = -Math.cos(t);  // converted to screen (y down)
  if (!ccw) { tx = -tx; ty = -ty; }
  const head = 9;
  noStroke();
  fill(col);
  triangle(ex + tx * head * 0.6, ey + ty * head * 0.6,
    ex - tx * head * 0.4 - ty * head * 0.5, ey - ty * head * 0.4 + tx * head * 0.5,
    ex - tx * head * 0.4 + ty * head * 0.5, ey - ty * head * 0.4 - tx * head * 0.5);
}

// Screen direction (y down) for a force direction
function unit(dir) {
  if (dir === 'up') return [0, -1];
  if (dir === 'down') return [0, 1];
  if (dir === 'left') return [-1, 0];
  if (dir === 'right') return [1, 0];
  const r = dir * Math.PI / 180;
  return [Math.cos(r), -Math.sin(r)];
}

// A short scale bar in the panel's caption row
function scaleBar(c, s, value, labelText, caption) {
  const len = value * s;
  textStyle(BOLD);
  textSize(c.narrow ? 13 : 14);
  const capRight = c.x + 8 + textWidth(caption);
  textStyle(NORMAL);
  textSize(12);
  const tw = textWidth(labelText);
  const x1 = c.x + c.w - 8 - tw - 6 - len;
  if (x1 < capRight + 8) return;      // no room beside the caption
  const yy = c.y + 15;
  stroke('dimgray');
  strokeWeight(1.5);
  line(x1, yy, x1 + len, yy);
  line(x1, yy - 4, x1, yy + 4);
  line(x1 + len, yy - 4, x1 + len, yy + 4);
  noStroke();
  fill('dimgray');
  textAlign(LEFT, CENTER);
  text(labelText, x1 + len + 6, yy);
  textAlign(LEFT, TOP);
}

// Force label, clamped inside its panel. Flagged forces are marked after the commit.
function forceLabel(f, x, y, align, c) {
  let lines = c.narrow ? [].concat(f.short) : f.lines.slice();
  const flagged = c.revealed && f.flag;
  if (flagged) lines[0] = '✗ ' + lines[0];
  textSize(c.narrow ? 12 : 13);
  textStyle(flagged ? BOLD : NORMAL);
  const tw = Math.max(...lines.map(l => textWidth(l)));
  let left = align === RIGHT ? x - tw : x;
  left = Math.min(Math.max(left, c.x + 4), c.x + c.w - 4 - tw);
  const lh = c.narrow ? 14 : 15;
  let top = Math.min(Math.max(y, c.y + 24), c.y + c.h - 4 - lines.length * lh);
  noStroke();
  fill(flagged ? 'crimson' : (f.ghost ? 'gray' : f.col));
  lines.forEach((ln, k) => text(ln, left, top + k * lh));
  textStyle(NORMAL);
}

function arrow(x1, y1, x2, y2, col) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return;
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const head = Math.min(9, len * 0.6);
  stroke(col);
  strokeWeight(3);
  line(x1, y1, x2 - ux * head * 0.7, y2 - uy * head * 0.7);
  noStroke();
  fill(col);
  triangle(x2, y2, x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5,
    x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5);
}

function dashedArrow(x1, y1, x2, y2, col) {
  drawingContext.setLineDash([5, 4]);
  stroke(col);
  strokeWeight(2);
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  line(x1, y1, x2 - ux * 6, y2 - uy * 6);
  drawingContext.setLineDash([]);
  noFill();
  strokeWeight(2);
  const head = 9;
  triangle(x2, y2, x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5,
    x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5);
}

// ---------- the claim box ----------

function drawClaimBox(item, x, y, w, size, small) {
  const lead = size + 4;
  const inner = w - 24;
  const parts = [
    { t: SCEN_TEXT[item.scen], size: small, color: 'dimgray', bold: false },
    { t: 'The assistant\'s diagram: ' + item.text, size: size, color: 'black', bold: false },
    { t: QUESTION, size: size, color: 'black', bold: true }
  ];
  let h = 16;
  for (const p of parts) {
    textSize(p.size);
    textStyle(p.bold ? BOLD : NORMAL);
    h += splitLines(p.t, inner).length * (p.size + 4) + 3;
  }
  textStyle(NORMAL);
  fill('white');
  stroke('steelblue');
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  let ty = y + 8;
  for (const p of parts) {
    textSize(p.size);
    textStyle(p.bold ? BOLD : NORMAL);
    fill(p.color);
    ty = wrapText(p.t, x + 12, ty, inner, p.size + 4) + 3;
  }
  textStyle(NORMAL);
  return y + h;
}

// ---------- interaction ----------

function chooseVerdict(v) {
  if (finished || answers[pos]) return;
  pending.verdict = v;
  message = '';
  refresh();
}

function commit() {
  if (finished || answers[pos]) return;
  if (!pending.verdict) {
    message = 'Choose a verdict first: Correct or Has an error.';
  } else if (pending.verdict === 'Has an error' && !pending.kind) {
    message = 'Choose the kind of error, then press Commit.';
  } else {
    answers[pos] = { verdict: pending.verdict, kind: pending.verdict === 'Correct' ? null : pending.kind };
    message = '';
  }
  refresh();
}

function isRight(i) {
  const a = answers[i], it = ITEMS[i];
  if (!a || a.verdict !== it.answer) return false;
  return it.answer === 'Correct' || a.kind === it.kind;
}

function countRight() {
  let n = 0;
  for (let i = 0; i < ITEMS.length; i++) if (isRight(i)) n++;
  return n;
}

function nextItem() {
  if (pos < ITEMS.length - 1) {
    pos++;
    pending = { verdict: null, kind: null };
    kindSelect.selected(NO_KIND);
  } else {
    finished = true;
    showSummary();
  }
  message = '';
  refresh();
}

function restart() {
  pos = 0;
  answers = [];
  pending = { verdict: null, kind: null };
  kindSelect.selected(NO_KIND);
  finished = false;
  message = '';
  refresh();
}

function showSummary() {
  const n = countRight();
  let content = '<p style="font-size:19px"><b>Right: ' + n + ' of ' + ITEMS.length + '</b></p>';
  if (n >= MASTERY) {
    content += '<p><b>✓ Mastery reached</b> (7 or more of 9 right on the single attempt).</p>';
  } else {
    content += '<p><b>Redraw the diagram step by step and try again.</b> Mastery is 7 of 9. For each item, ' +
      'choose the body, find every contact, name an agent for each arrow, and check that the forces and ' +
      'moments balance. Press <b>Try again</b> to restart at item 1.</p>';
  }
  const missed = ITEMS.map((it, i) => [it, i]).filter(([it, i]) => !isRight(i));
  if (missed.length) {
    content += '<p><b>Items you missed</b></p><ul>' + missed.map(([it, i]) => {
      const a = answers[i];
      return '<li><b>Item ' + (i + 1) + ' (' + (it.scen === 'S' ? 'sled' : 'arm') + '):</b> you chose ' + a.verdict +
        (a.kind ? ' (' + a.kind + ')' : '') + '. It is <b>' + it.answer + (it.kind ? ' (' + it.kind + ')' : '') +
        '</b>. ' + it.why + '</li>';
    }).join('') + '</ul>';
  } else {
    content += '<p>Every item was right.</p>';
  }
  content += '<p style="color:dimgray">The key: 2 Correct, and one each of the five error kinds plus a second ' +
    'Wrong magnitude and a second Wrong direction. The descriptions were written for this book from the ' +
    'chapter\'s sled and arm values; they are not quotations from any assistant.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const answered = !finished && answers[pos] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  verdictButtons.forEach((button, k) => {
    show(button, !finished);
    if (answered) button.attribute('disabled', ''); else button.removeAttribute('disabled');
    const v = VERDICTS[k];
    const chosen = answered ? answers[pos].verdict === v : pending.verdict === v;
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    button.style('color', chosen ? 'black' : '');
  });
  show(kindSelect, !finished);
  const kindOff = answered || pending.verdict !== 'Has an error';
  if (kindOff) kindSelect.attribute('disabled', ''); else kindSelect.removeAttribute('disabled');
  if (pending.verdict === 'Correct' && !answered) {
    kindSelect.selected(NO_KIND);
    pending.kind = null;
  }
  show(commitButton, !finished && !answered);
  show(nextButton, !finished && answered);
  nextButton.html(pos < ITEMS.length - 1 ? 'Next item' : 'Show summary');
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
  const y = drawHeight + 8;
  if (finished) {
    retryButton.position(10, y);
  } else {
    flowElements(verdictButtons.concat([kindSelect, answers[pos] ? nextButton : commitButton]), 10, y);
  }
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// Place controls left to right, wrapping to a new row when needed
function flowElements(elements, x, y) {
  let cx = x;
  for (const el of elements) {
    const w = el.elt.offsetWidth;
    if (cx + w > canvasWidth - 6 && cx > x) {
      cx = x;
      y += 38;
    }
    el.position(cx, y);
    cx += w + 8;
  }
  return y + 38;
}

// ---------- shared drawing ----------

function drawHeader(left, right, y) {
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(canvasWidth < 520 ? 14 : 16);
  text(left, margin, y);
  textAlign(RIGHT, TOP);
  text(right, canvasWidth - margin, y);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  return y + 24;
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  text('Scroll the summary to see more.', 10, drawHeight + 60);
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

function wrapText(str, x, y, w, lineHeight) {
  noStroke();
  for (const line of splitLines(str, w)) {
    text(line, x, y);
    y += lineHeight;
  }
  return y;
}

function measureParas(paras, w, lead) {
  let h = 0;
  for (const p of paras) {
    textStyle(p.bold ? BOLD : NORMAL);
    h += splitLines(p.t, w).length * lead + 4;
  }
  textStyle(NORMAL);
  return h - 4;
}

function drawParas(paras, x, y, w, lead) {
  const h = measureParas(paras, w - 24, lead) + 14;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 8);
  let ty = y + 8;
  for (const p of paras) {
    textStyle(p.bold ? BOLD : NORMAL);
    fill(p.color);
    ty = wrapText(p.t, x + 12, ty, w - 24, lead) + 4;
  }
  textStyle(NORMAL);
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
