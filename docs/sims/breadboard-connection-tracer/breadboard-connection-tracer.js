// Breadboard Connection Tracer - p5.js MicroSim
// CANVAS_HEIGHT: 650
// Learning objective: distinguish breadboard builds as lighting with a current limit, dark from an
// open circuit, a short circuit, or lighting with no current limit, by tracing which holes share a strip.

let canvasWidth = 400;
let drawHeight = 530;
let controlHeight = 120;
let canvasHeight = drawHeight + controlHeight;
let margin = 14;
let contentBottom = 0;   // lowest y drawn in the text area (for layout checks)

const MASTERY = 6;
const ROWS = 14;                     // rows 1 to 14 of the board are drawn
const LEFT_COLS = ['a', 'b', 'c', 'd', 'e'];
const RIGHT_COLS = ['f', 'g', 'h', 'i', 'j'];
const OUTCOMES = ['Lights with a current limit', 'Dark, open circuit', 'Short circuit', 'Lights with no current limit'];
const HINT = 'Not quite. Try again. Hint: find which strips each leg is in, and ask whether a chain joins GP15 to ground.';

// Build 1 placements. Each part end is a hole {row, col}; col '-' and '+' are the rail columns.
const BASE = {
  gp: { row: 5, col: 'a' },                                   // jumper from GP15 (pin 20)
  res: [{ row: 5, col: 'c' }, { row: 9, col: 'c' }],          // 330 ohm resistor, or null
  led: [{ row: 9, col: 'e' }, { row: 12, col: 'e' }],         // [anode, cathode], red LED
  gnd: [{ row: 12, col: 'a' }, { row: 12, col: '-' }],        // ground jumper to the - rail
  extra: null                                                  // extra jumper, or null
};

// The seven builds in fixed order: each changes one thing in build 1
const BUILDS = [
  { change: b => b, answer: 0,
    text: 'Build 1 is the base build: GP15 jumper to row 5, hole a; 330 Ω resistor from row 5, hole c to row 9, hole c; ' +
      'LED anode in row 9, hole e and cathode in row 12, hole e; ground jumper from row 12, hole a to the − rail.',
    why: 'The loop GP15, row 5, resistor, row 9, LED, row 12, ground is complete, and the resistor limits the current to about 3.9 mA.' },
  { change: b => { b.led[0] = { row: 9, col: 'g' }; return b; }, answer: 1,
    text: 'Change from build 1: the LED anode is in row 9, hole g.',
    why: 'Hole g is on the f to j side of the gap, which is not connected to the resistor leg in hole c.' },
  { change: b => { b.res = [{ row: 5, col: 'c' }, { row: 5, col: 'd' }]; return b; }, answer: 1,
    text: 'Change from build 1: both resistor legs are in row 5, holes c and d.',
    why: 'Both legs share one strip, so nothing connects GP15 to the LED in row 9.' },
  { change: b => { b.extra = [{ row: 5, col: 'b' }, { row: 12, col: 'b' }]; return b; }, answer: 2,
    text: 'Change from build 1: an extra jumper joins row 5, hole b to row 12, hole b.',
    why: 'The jumper connects GP15 directly to the ground path and bypasses the resistor and the LED.' },
  { change: b => { b.led = [{ row: 12, col: 'e' }, { row: 9, col: 'e' }]; return b; }, answer: 1,
    text: 'Change from build 1: the LED is turned around, with its cathode in row 9 and its anode in row 12.',
    why: 'An LED conducts in one direction, so a reversed LED blocks the current, and 3.3 V is normally harmless to it (check the LED data sheet).' },
  { change: b => { b.res = null; b.led[0] = { row: 5, col: 'e' }; return b; }, answer: 3,
    text: 'Change from build 1: the resistor is removed, and the LED anode moves to row 5, hole e.',
    why: 'Nothing but the pin limits the current, so the LED may light but the pin and the LED are at risk.' },
  { change: b => { b.gnd = [{ row: 13, col: 'a' }, { row: 13, col: '-' }]; return b; }, answer: 1,
    text: 'Change from build 1: the ground jumper is in row 13, hole a, not row 12.',
    why: 'Row 13 is a different strip from the LED cathode in row 12, so the loop is open.' }
];

const SHORT_BASE = 'Build 1 is the base build: GP15 to row 5, hole a; resistor 5c to 9c; LED anode 9e, cathode 12e; ' +
  'ground jumper 12a to the − rail.';

let bIndex = 0;
let attempts = [];     // outcome indices chosen for each build (at most two)
let outcomes = [];     // 'right' or 'missed' once a build is resolved
let choice = null;     // outcome selected, not yet checked
let message = '';
let finished = false;
let exploring = false;
let resetScroll = false;
let board = null;      // the placements being drawn
let lit = null;        // hole whose strip is highlighted, or null
let held = null;       // {part, end} picked up in exploration, or null

let checkButton, nextButton, exploreButton, retryButton, buildSelect, summaryPanel;
let outcomeButtons = [];

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  checkButton = makeButton('Check', check);
  nextButton = makeButton('Next build', nextBuild);
  exploreButton = makeButton('Explore', toggleExplore);
  retryButton = makeButton('Try again', restart);
  OUTCOMES.forEach((label, i) => {
    const button = makeButton(label, () => { choice = i; message = ''; refresh(); });
    button.style('white-space', 'normal');
    button.style('line-height', '1.1');
    outcomeButtons.push(button);
  });

  buildSelect = createSelect();
  buildSelect.parent(document.querySelector('main'));
  buildSelect.attribute('aria-label', 'Build to start from');
  buildSelect.style('font-size', '15px');
  BUILDS.forEach((b, i) => buildSelect.option('Build ' + (i + 1), String(i)));
  buildSelect.changed(() => { board = makeBoard(Number(buildSelect.value())); held = null; lit = null; redraw(); });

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
  describe('A breadboard with rows 1 to 14, holes a to e and f to j on either side of the center gap, ' +
    'and a minus and plus rail. A Pico GP15 jumper, a 330 ohm resistor, a red LED, and a ground jumper ' +
    'are placed in holes. For each of seven builds, choose whether the LED lights with a current limit, ' +
    'stays dark from an open circuit, forms a short circuit, or lights with no current limit. After your ' +
    'first answer you can click any hole to highlight its strip, and the part of the circuit GP15 can ' +
    'reach is shaded. After build 7 you can move part legs and jumper ends freely.', LABEL);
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

function makeBoard(i) {
  return BUILDS[i].change(JSON.parse(JSON.stringify(BASE)));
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
  text('Breadboard Connection Tracer', canvasWidth / 2, 10);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  if (finished && !exploring) drawScrollHint();
  else drawScene();
  drawControlLabels();
}

// ---------- connectivity model ----------

// The strip a hole belongs to: one strip per half-row, and one per rail
function stripOf(h) {
  if (h.col === '-') return 'rail-';
  if (h.col === '+') return 'rail+';
  return (LEFT_COLS.includes(h.col) ? 'L' : 'R') + h.row;
}

// Edges between strips. Wires and the resistor conduct both ways; the LED only from anode to cathode.
function edges(b) {
  const e = [];
  e.push({ a: 'GP15', b: stripOf(b.gp), kind: 'wire' });
  e.push({ a: 'GND', b: 'rail-', kind: 'wire' });           // the - rail is wired to GND (pin 18)
  e.push({ a: stripOf(b.gnd[0]), b: stripOf(b.gnd[1]), kind: 'wire' });
  if (b.extra) e.push({ a: stripOf(b.extra[0]), b: stripOf(b.extra[1]), kind: 'wire' });
  if (b.res) e.push({ a: stripOf(b.res[0]), b: stripOf(b.res[1]), kind: 'res' });
  e.push({ a: stripOf(b.led[0]), b: stripOf(b.led[1]), kind: 'led' });
  return e;
}

// Every strip reachable from start using the allowed kinds of edge
function reach(b, start, kinds) {
  const e = edges(b).filter(x => kinds.includes(x.kind));
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const n = queue.shift();
    for (const x of e) {
      const next = x.a === n ? x.b : (x.b === n && x.kind !== 'led' ? x.a : null);
      if (next !== null && !seen.has(next)) { seen.add(next); queue.push(next); }
    }
  }
  return seen;
}

// The outcome of a placement: an index into OUTCOMES, or 4 when only the resistor joins GP15 to ground
function evaluate(b) {
  const anode = stripOf(b.led[0]);
  const cathode = stripOf(b.led[1]);
  if (reach(b, 'GP15', ['wire']).has('GND')) return 2;                      // wires alone join GP15 to ground
  const toAnode = reach(b, 'GP15', ['wire', 'res']).has(anode);
  const toGround = reach(b, cathode, ['wire', 'res']).has('GND');
  if (anode !== cathode && toAnode && toGround) {
    const unlimited = reach(b, 'GP15', ['wire']).has(anode) && reach(b, cathode, ['wire']).has('GND');
    return unlimited ? 3 : 0;
  }
  if (reach(b, 'GP15', ['wire', 'res']).has('GND')) return 4;
  return 1;
}

// ---------- layout of the board ----------

function geometry() {
  const wide = canvasWidth >= 640;
  const picoW = wide ? 66 : 58;
  const avail = wide ? canvasWidth * 0.6 : canvasWidth - 2 * margin;
  const p = Math.floor(constrain((avail - picoW) / 15.4, 14, wide ? 24 : 17));
  const x0 = margin + picoW;
  const y0 = 86;
  const colX = {};
  colX['-'] = x0 + 0.5 * p;
  colX['+'] = x0 + 1.5 * p;
  LEFT_COLS.forEach((c, i) => { colX[c] = x0 + (3.6 + i) * p; });
  RIGHT_COLS.forEach((c, i) => { colX[c] = x0 + (9.8 + i) * p; });
  const right = x0 + 15.4 * p;
  return {
    wide: wide, p: p, x0: x0, y0: y0, colX: colX, right: right, picoX: margin,
    rowY: r => y0 + (r - 0.5) * p, bottom: y0 + ROWS * p,
    tx: wide ? right + 16 : margin, tw: wide ? canvasWidth - right - 16 - margin : canvasWidth - 2 * margin
  };
}

function holeXY(g, h) {
  return { x: g.colX[h.col], y: g.rowY(h.row) };
}

// ---------- drawing ----------

function drawScene() {
  const g = geometry();
  const narrow = canvasWidth < 560;
  const small = narrow ? 14 : 15;
  const lead = small + 5;
  const resolved = exploring || outcomes[bIndex] !== undefined;
  const canHighlight = exploring || attempts[bIndex].length > 0;

  textSize(16);
  textStyle(BOLD);
  fill('black');
  noStroke();
  text(exploring ? 'Explore: move parts and trace the strips' : 'Build ' + (bIndex + 1) + ' of ' + BUILDS.length, margin, 42);
  if (!exploring) {
    textAlign(RIGHT, TOP);
    text('Correct: ' + countCorrect() + ' of ' + BUILDS.length, canvasWidth - margin, 42);
    textAlign(LEFT, TOP);
  }
  textStyle(NORMAL);

  const reachSet = resolved ? reach(board, 'GP15', ['wire', 'res', 'led']) : null;
  drawBoard(g, reachSet, canHighlight ? lit : null);
  drawParts(g);

  // text area: right of the board when wide, under it when narrow
  let ty = g.wide ? 66 : g.bottom + 14;
  if (!g.wide && resolved && !exploring) {
    // a one-line key under the board stands in for the captions on a narrow screen
    textSize(13);
    noStroke();
    fill('chocolate');
    const key = 'Orange: reached from GP15.';
    text(key, margin, ty);
    if (lit && !exploring) {
      fill('navy');
      const st = stripOf(lit);
      text('Blue: ' + (st.startsWith('rail') ? 'the ' + st.slice(4) + ' rail.' : 'row ' + lit.row + ', ' +
        (st[0] === 'L' ? 'a to e.' : 'f to j.')), margin + textWidth(key) + 12, ty);
    }
    ty += 20;
  }
  const tx = g.tx;
  const tw = g.tw;
  textSize(small);
  fill('black');
  if (exploring) {
    ty = drawExploreText(tx, ty, tw, lead, reachSet);
  } else {
    textStyle(BOLD);
    textSize(narrow ? 15 : 16);
    ty = wrapText('What happens when GP15 goes HIGH?', tx, ty, tw, narrow ? 20 : 22);
    textStyle(NORMAL);
    textSize(small);
    const buildText = (!g.wide && bIndex === 0) ? SHORT_BASE : BUILDS[bIndex].text;
    ty = wrapText(keepUnits(buildText), tx, ty, tw, lead) + 6;
    const b = BUILDS[bIndex];
    if (outcomes[bIndex] !== undefined) {
      const right = outcomes[bIndex] === 'right';
      const firstRight = attempts[bIndex][0] === b.answer;
      let msg = (right ? '✓ Correct: ' : '✗ Not quite. The outcome is: ') + OUTCOMES[b.answer] + '. ' + b.why;
      if (right && !firstRight) msg += ' (Second try, so not scored.)';
      ty = drawBox(keepUnits(msg), tx, ty, tw, right ? 'honeydew' : 'seashell', right ? 'seagreen' : 'chocolate', lead) + 6;
      if (g.wide) ty = drawTraceCaption(tx, ty, tw, lead, reachSet);
    } else {
      if (attempts[bIndex].length === 1) {
        ty = drawBox('✗ ' + HINT, tx, ty, tw, 'lightyellow', 'goldenrod', lead) + 6;
      } else {
        ty = wrapText('Choose an outcome below, then press Check.', tx, ty, tw, lead) + 4;
      }
      if (message) ty = drawBox(message, tx, ty, tw, 'lightyellow', 'goldenrod', lead) + 6;
    }
    if (canHighlight && (g.wide || !resolved)) ty = drawHighlightCaption(tx, ty, tw, lead);
  }
  contentBottom = ty;
}

function drawTraceCaption(tx, ty, tw, lead, reachSet) {
  fill('chocolate');
  noStroke();
  const s = reachSet.has('GND') ? 'Orange: the strips GP15 can reach through wires and parts. Ground is one, so the loop is complete.'
    : 'Orange: the strips GP15 can reach through wires and parts. Ground is not one, so the loop is open.';
  ty = wrapText(s, tx, ty, tw, lead) + 4;
  fill('black');
  return ty;
}

function drawHighlightCaption(tx, ty, tw, lead) {
  noStroke();
  fill('navy');
  let s;
  if (lit) {
    const st = stripOf(lit);
    s = st.startsWith('rail') ? 'Blue: the ' + st.slice(4) + ' rail, joined along its whole length.'
      : 'Blue: row ' + lit.row + ', holes ' + (st[0] === 'L' ? 'a to e' : 'f to j') + ', one strip.';
  } else {
    if (!geometry().wide && !exploring) return ty;
    s = 'Click any hole to highlight its strip.';
  }
  ty = wrapText(s, tx, ty, tw, lead);
  fill('black');
  return ty;
}

function drawExploreText(tx, ty, tw, lead, reachSet) {
  const result = evaluate(board);
  const names = OUTCOMES.concat(['Dark: the resistor alone joins GP15 to ground (3.3 V / 330 Ω = 10 mA, above the 5 mA rule)']);
  noStroke();
  fill('black');
  ty = wrapText(held ? 'Now click an empty hole to put the ' + endName(held) + ' there (or click it again to cancel).'
    : 'Click a leg or jumper end to pick it up, then click an empty hole. Click any other hole to see its strip.',
    tx, ty, tw, lead) + 6;
  const good = result === 0;
  ty = drawBox('The sim computes: ' + names[result] + '.', tx, ty, tw, good ? 'honeydew' : 'seashell',
    good ? 'seagreen' : 'chocolate', lead) + 6;
  ty = drawTraceCaption(tx, ty, tw, lead, reachSet);
  ty = drawHighlightCaption(tx, ty, tw, lead);
  return ty;
}

function drawBoard(g, reachSet, litHole) {
  const p = g.p;
  // board body
  stroke('silver');
  fill('whitesmoke');
  rect(g.x0 - 0.2 * p, g.y0 - 0.9 * p, g.right - g.x0 + 0.2 * p, ROWS * p + 1.2 * p, 6);
  // center gap
  noStroke();
  fill('gainsboro');
  rect(g.colX.e + 0.55 * p, g.y0 - 0.9 * p, g.colX.f - g.colX.e - 1.1 * p, ROWS * p + 1.2 * p);

  // shading: strips GP15 can reach (orange) and the clicked strip (blue)
  const shade = (st, col) => {
    fill(col);
    noStroke();
    if (st.startsWith('rail')) {
      const x = g.colX[st.slice(4)];
      rect(x - 0.42 * p, g.y0 - 0.1 * p, 0.84 * p, ROWS * p + 0.2 * p, 4);
    } else {
      const row = Number(st.slice(1));
      const cols = st[0] === 'L' ? LEFT_COLS : RIGHT_COLS;
      rect(g.colX[cols[0]] - 0.42 * p, g.rowY(row) - 0.42 * p, g.colX[cols[4]] - g.colX[cols[0]] + 0.84 * p, 0.84 * p, 4);
    }
  };
  if (reachSet) for (const st of reachSet) if (st !== 'GP15' && st !== 'GND') shade(st, color(255, 165, 0, 110));
  if (litHole) {
    shade(stripOf(litHole), color(30, 144, 255, 120));
  }

  // rail lines and labels
  strokeWeight(2);
  stroke('royalblue');
  line(g.colX['-'] - 0.45 * p, g.y0 - 0.3 * p, g.colX['-'] - 0.45 * p, g.bottom + 0.1 * p);
  stroke('crimson');
  line(g.colX['+'] + 0.45 * p, g.y0 - 0.3 * p, g.colX['+'] + 0.45 * p, g.bottom + 0.1 * p);
  strokeWeight(1);
  noStroke();
  textSize(Math.min(14, p * 0.7));
  textStyle(BOLD);
  textAlign(CENTER, BOTTOM);
  fill('royalblue');
  text('−', g.colX['-'], g.y0 - 0.25 * p);
  fill('crimson');
  text('+', g.colX['+'], g.y0 - 0.25 * p);
  fill('dimgray');
  for (const c of LEFT_COLS.concat(RIGHT_COLS)) text(c, g.colX[c], g.y0 - 0.25 * p);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  textSize(Math.min(12, p * 0.6));
  for (let r = 1; r <= ROWS; r++) {
    text(r, g.x0 + 2.55 * p, g.rowY(r));
    text(r, g.colX.j + 0.95 * p, g.rowY(r));
  }

  // holes
  for (let r = 1; r <= ROWS; r++) {
    for (const c of ['-', '+'].concat(LEFT_COLS, RIGHT_COLS)) {
      fill('dimgray');
      noStroke();
      const s = Math.max(4, p * 0.28);
      rect(g.colX[c] - s / 2, g.rowY(r) - s / 2, s, s, 1);
    }
  }

  // Pico pins at the left
  const gpY = g.rowY(board.gp.row);
  const gndY = g.rowY(ROWS);
  textSize(12);
  textAlign(RIGHT, CENTER);
  fill('black');
  textStyle(BOLD);
  text('Pico', g.x0 - 0.5 * p, g.y0 - 0.5 * p);
  textStyle(NORMAL);
  text('GP15', g.x0 - 0.5 * p, gpY - 7);
  text('pin 20', g.x0 - 0.5 * p, gpY + 7);
  text('GND', g.x0 - 0.5 * p, gndY - 7);
  text('pin 18', g.x0 - 0.5 * p, gndY + 7);
  textAlign(LEFT, TOP);
}

function drawParts(g) {
  const p = g.p;
  const b = board;
  // GND wire from the Pico to the - rail, and the GP15 jumper
  const pinX = g.x0 - 0.3 * p;
  drawWire({ x: pinX, y: g.rowY(ROWS) }, holeXY(g, { row: ROWS, col: '-' }), 'black', p, 0.3, false, null);
  drawWire({ x: pinX, y: g.rowY(b.gp.row) }, holeXY(g, b.gp), 'darkorange', p, 0.9, false, { part: 'gp', end: 0 });
  drawWire(holeXY(g, b.gnd[0]), holeXY(g, b.gnd[1]), 'black', p, 0.9, true, { part: 'gnd', end: 0 }, { part: 'gnd', end: 1 });
  if (b.extra) drawWire(holeXY(g, b.extra[0]), holeXY(g, b.extra[1]), 'purple', p, 1.1, true, { part: 'extra', end: 0 }, { part: 'extra', end: 1 });
  if (b.res) drawResistor(g, holeXY(g, b.res[0]), holeXY(g, b.res[1]));
  drawLed(g, holeXY(g, b.led[0]), holeXY(g, b.led[1]));
}

// A jumper as a curved, insulated wire with a pin at each board end
function drawWire(a, c, col, p, bow, bothEnds, endA, endC) {
  const dx = c.x - a.x;
  const dy = c.y - a.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  const nx = -dy / len;
  const ny = dx / len;
  const off = bow * p + len * 0.12;
  const sgn = ny > 0 ? -1 : 1;   // bow toward the top of the screen where possible
  noFill();
  stroke(col);
  strokeWeight(Math.max(3, p * 0.2));
  bezier(a.x, a.y, a.x + nx * off * sgn + dx * 0.2, a.y + ny * off * sgn + dy * 0.2,
    c.x + nx * off * sgn - dx * 0.2, c.y + ny * off * sgn - dy * 0.2, c.x, c.y);
  strokeWeight(1);
  drawEnd(c, col, p, endC === undefined ? endA : endC);
  if (bothEnds) drawEnd(a, col, p, endA);
}

function drawEnd(h, col, p, id) {
  const selected = held && id && held.part === id.part && held.end === id.end;
  stroke(selected ? 'gold' : 'white');
  strokeWeight(selected ? 3 : 1.5);
  fill(col);
  rect(h.x - p * 0.22, h.y - p * 0.22, p * 0.44, p * 0.44, 2);
  strokeWeight(1);
}

// Body of a two-legged part: along the legs when they are far apart, standing above them when close
function partBody(a, c, p, bodyLen) {
  const dx = c.x - a.x;
  const dy = c.y - a.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  const mx = (a.x + c.x) / 2;
  const my = (a.y + c.y) / 2;
  let ox = 0;
  let oy = 0;
  if (len < bodyLen + 0.8 * p) {         // too short: stand the body up off the board
    ox = uy !== 0 && Math.abs(uy) > Math.abs(ux) ? -1.1 * p : 0;
    oy = Math.abs(uy) > Math.abs(ux) ? 0 : -1.1 * p;
  }
  return { mx: mx + ox, my: my + oy, ux: ux, uy: uy, len: len };
}

function drawResistor(g, a, c) {
  const p = g.p;
  const bodyLen = 1.9 * p;
  const s = partBody(a, c, p, bodyLen);
  const e1 = { x: s.mx - s.ux * bodyLen / 2, y: s.my - s.uy * bodyLen / 2 };
  const e2 = { x: s.mx + s.ux * bodyLen / 2, y: s.my + s.uy * bodyLen / 2 };
  stroke('gray');
  strokeWeight(2);
  line(a.x, a.y, e1.x, e1.y);
  line(c.x, c.y, e2.x, e2.y);
  // body with the 330 ohm bands: orange, orange, brown, then gold
  push();
  translate(s.mx, s.my);
  rotate(Math.atan2(s.uy, s.ux));
  stroke('peru');
  strokeWeight(1);
  fill('burlywood');
  rect(-bodyLen / 2, -0.32 * p, bodyLen, 0.64 * p, 0.3 * p);
  noStroke();
  const bands = ['darkorange', 'darkorange', 'saddlebrown', 'goldenrod'];
  const bx = [-0.55, -0.3, -0.05, 0.6];
  bands.forEach((col, i) => { fill(col); rect(bx[i] * p - 0.07 * p, -0.32 * p, 0.14 * p, 0.64 * p); });
  pop();
  drawLegEnd(a, p, { part: 'res', end: 0 });
  drawLegEnd(c, p, { part: 'res', end: 1 });
  // value tag beside the body
  noStroke();
  fill('black');
  textSize(12);
  textAlign(LEFT, CENTER);
  const vertical = Math.abs(s.uy) > Math.abs(s.ux);
  const lx = s.mx + (vertical ? 0.45 * p : -textWidth('330 Ω') / 2);
  const ly = s.my + (vertical ? 0 : -0.8 * p);
  fill(255, 255, 255, 220);
  rect(lx - 2, ly - 8, textWidth('330 Ω') + 4, 16, 3);
  fill('black');
  text('330 Ω', lx, ly);
  textAlign(LEFT, TOP);
}

function drawLed(g, anode, cathode) {
  const p = g.p;
  const s = partBody(anode, cathode, p, 1.2 * p);
  stroke('gray');
  strokeWeight(2);
  line(anode.x, anode.y, s.mx, s.my);
  line(cathode.x, cathode.y, s.mx, s.my);
  // red dome with a diode arrow pointing from anode to cathode, the only way current can flow
  stroke('darkred');
  strokeWeight(1);
  fill('red');
  circle(s.mx, s.my, 1.25 * p);
  push();
  translate(s.mx, s.my);
  rotate(Math.atan2(cathode.y - anode.y, cathode.x - anode.x));
  fill('white');
  noStroke();
  triangle(0.32 * p, 0, -0.22 * p, -0.3 * p, -0.22 * p, 0.3 * p);
  stroke('white');
  strokeWeight(2);
  line(0.34 * p, -0.3 * p, 0.34 * p, 0.3 * p);
  pop();
  drawLegEnd(anode, p, { part: 'led', end: 0 });
  drawLegEnd(cathode, p, { part: 'led', end: 1 });
  tag(anode, 'A', p);
  tag(cathode, 'K', p);
}

function drawLegEnd(h, p, id) {
  const selected = held && held.part === id.part && held.end === id.end;
  stroke(selected ? 'gold' : 'black');
  strokeWeight(selected ? 3 : 1);
  fill('silver');
  circle(h.x, h.y, p * 0.4);
  strokeWeight(1);
}

// A small letter beside a leg end: A for the anode (long leg), K for the cathode (short leg)
function tag(h, s, p) {
  noStroke();
  fill('white');
  stroke('darkred');
  rect(h.x + 0.3 * p, h.y - 0.75 * p, 0.62 * p, 0.6 * p, 3);
  noStroke();
  fill('darkred');
  textSize(Math.min(12, p * 0.55));
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(s, h.x + 0.61 * p, h.y - 0.45 * p);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
}

function drawControlLabels() {
  noStroke();
  textSize(15);
  textAlign(LEFT, CENTER);
  fill('black');
  if (finished && exploring) {
    text('Start from:', 10, drawHeight + 62);
    textSize(14);
    fill('dimgray');
    wrapText('LED legs: A = anode (long leg), K = cathode (short leg).', 10, drawHeight + 88, canvasWidth - 20, 18);
  } else if (!finished) {
    textSize(14);
    fill('dimgray');
    const t = 'A = anode (long), K = cathode (short)';
    textAlign(RIGHT, CENTER);
    if (canvasWidth >= 560) text(t, canvasWidth - 12, drawHeight + 23);
  }
  textAlign(LEFT, TOP);
}

// macOS hides scrollbars, so say when the summary has more below
function drawScrollHint() {
  const panel = summaryPanel.elt;
  if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2) return;
  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, CENTER);
  text('Scroll the summary for more.', canvasWidth - 12, drawHeight + 23);
  textAlign(LEFT, TOP);
}

// ---------- clicking holes ----------

function holeAt(mx, my) {
  const g = geometry();
  let best = null;
  let bestD = g.p * 0.5;
  for (let r = 1; r <= ROWS; r++) {
    for (const c of ['-', '+'].concat(LEFT_COLS, RIGHT_COLS)) {
      const d = dist(mx, my, g.colX[c], g.rowY(r));
      if (d < bestD) { bestD = d; best = { row: r, col: c }; }
    }
  }
  return best;
}

function same(h1, h2) {
  return h1 && h2 && h1.row === h2.row && h1.col === h2.col;
}

// The movable part end in a hole, if any
function endAt(h) {
  const b = board;
  if (same(b.gp, h)) return { part: 'gp', end: 0 };
  for (const part of ['res', 'led', 'gnd', 'extra']) {
    if (!b[part]) continue;
    for (let e = 0; e < 2; e++) if (same(b[part][e], h)) return { part: part, end: e };
  }
  return null;
}

function endName(id) {
  return { gp: 'GP15 jumper end', res: 'resistor leg', led: id.end === 0 ? 'LED anode' : 'LED cathode',
    gnd: 'ground jumper end', extra: 'extra jumper end' }[id.part];
}

function mousePressed() {
  if (mouseY < 0 || mouseY > drawHeight || mouseX < 0 || mouseX > canvasWidth) return;
  if (finished && !exploring) return;
  if (!exploring && attempts[bIndex].length === 0) return;   // highlighting opens after the first answer
  const h = holeAt(mouseX, mouseY);
  if (!h) return;
  if (exploring) {
    const here = endAt(h);
    if (held) {
      if (here && here.part === held.part && here.end === held.end) {
        held = null;
      } else if (!here) {
        if (held.part === 'gp') board.gp = h; else board[held.part][held.end] = h;
        held = null;
      }
    } else if (here) {
      held = here;
    }
  }
  lit = h;
  redraw();
}

// ---------- checking ----------

function check() {
  if (finished || outcomes[bIndex] !== undefined) return;
  if (choice === null) {
    message = 'Choose one of the four outcomes first.';
    redraw();
    return;
  }
  message = '';
  attempts[bIndex].push(choice);
  if (choice === BUILDS[bIndex].answer) outcomes[bIndex] = 'right';
  else if (attempts[bIndex].length >= 2) outcomes[bIndex] = 'missed';
  choice = null;
  refresh();
}

function nextBuild() {
  if (bIndex < BUILDS.length - 1) {
    bIndex++;
    board = makeBoard(bIndex);
  } else {
    finished = true;
    exploring = false;
    showSummary();
  }
  choice = null;
  lit = null;
  message = '';
  refresh();
}

function toggleExplore() {
  exploring = !exploring;
  if (exploring) {
    buildSelect.value('0');
    board = makeBoard(0);
    held = null;
    lit = null;
  } else {
    resetScroll = true;
  }
  refresh();
}

function restart() {
  bIndex = 0;
  attempts = BUILDS.map(() => []);
  outcomes = [];
  choice = null;
  message = '';
  finished = false;
  exploring = false;
  lit = null;
  held = null;
  board = makeBoard(0);
  refresh();
}

// The score counts first-attempt choices only
function countCorrect() {
  return attempts.filter((a, i) => a.length > 0 && a[0] === BUILDS[i].answer).length;
}

function showSummary() {
  const score = countCorrect();
  let content = '<p style="font-size:19px"><b>Correct: ' + score + ' of ' + BUILDS.length + '</b> (first attempts)</p>';
  if (score >= MASTERY) {
    content += '<p><b>✓ Mastery reached.</b> Parts connect by sharing a strip: holes a to e of a row are one ' +
      'strip, f to j are another, and the gap keeps them apart.</p>';
  } else {
    content += '<p><b>Re-read the Breadboard section and try again.</b> Mastery is ' + MASTERY + ' of ' +
      BUILDS.length + ' on the first attempt.</p>';
  }
  const missed = BUILDS.map((b, i) => [b, i]).filter(([b, i]) => attempts[i][0] !== b.answer)
    .map(([b, i]) => '<li><b>Build ' + (i + 1) + ':</b> ' + b.text + '<br>Your first choice: ' +
      OUTCOMES[attempts[i][0]] + '. <b>Outcome: ' + OUTCOMES[b.answer] + '.</b> ' + b.why + '</li>').join('');
  if (missed) content += '<p><b>Builds you missed on the first attempt</b></p><ul>' + missed + '</ul>';
  content += '<p><b>Press Explore</b> to move any leg or jumper end and see which strips join and what the ' +
    'sim computes.</p>';
  content += '<p style="color:dimgray">The board drawn here has one pair of rails joined along their whole ' +
    'length. Some full-size boards split each rail in the middle, so check the markings or test with a meter.</p>';
  summaryPanel.html(content);
  resetScroll = true;
}

// Show the controls that fit the current state, then redraw
function refresh() {
  const done = !finished && outcomes[bIndex] !== undefined;
  const show = (element, visible) => visible ? element.show() : element.hide();
  outcomeButtons.forEach((button, i) => {
    show(button, !finished);
    const last = attempts[bIndex] ? attempts[bIndex][attempts[bIndex].length - 1] : undefined;
    const chosen = choice === i || (done && last === i);
    button.style('background', chosen ? 'lightsteelblue' : '');
    button.style('font-weight', chosen ? 'bold' : 'normal');
    if (done) button.attribute('disabled', ''); else button.removeAttribute('disabled');
  });
  show(checkButton, !finished && !done);
  show(nextButton, done);
  nextButton.html(bIndex === BUILDS.length - 1 ? 'Show summary' : 'Next build');
  show(exploreButton, finished);
  exploreButton.html(exploring ? 'Show summary' : 'Explore');
  show(retryButton, finished);
  show(buildSelect, finished && exploring);
  show(summaryPanel, finished && !exploring);
  if (resetScroll && finished && !exploring) {
    summaryPanel.elt.scrollTop = 0;   // only works once the panel is visible
    resetScroll = false;
  }
  layoutControls();
  redraw();
}

function layoutControls() {
  const y = drawHeight + 8;
  checkButton.position(10, y);
  nextButton.position(10, y);
  exploreButton.position(10, y);
  retryButton.position(10 + exploreButton.elt.offsetWidth + 12, y);
  // outcome buttons in a 2 by 2 grid
  const bw = Math.floor(Math.min(260, (canvasWidth - 30) / 2));
  const bh = 32;
  outcomeButtons.forEach((button, i) => {
    button.style('font-size', canvasWidth < 560 ? '13px' : '15px');
    button.style('padding', '0 4px');
    button.style('width', bw + 'px');
    button.style('height', bh + 'px');
    button.position(10 + (i % 2) * (bw + 10), drawHeight + 46 + Math.floor(i / 2) * (bh + 6));
  });
  textSize(15);
  buildSelect.position(10 + textWidth('Start from:') + 8, drawHeight + 50);
  summaryPanel.position(1, 40);
  summaryPanel.size(canvasWidth - 2, drawHeight - 41);
  summaryPanel.style('margin', '0');
  if (summaryPanel.elt.firstElementChild) summaryPanel.elt.firstElementChild.style.marginTop = '4px';
}

// ---------- text helpers ----------

// Keep a number and its unit on one line when text wraps
function keepUnits(str) {
  return str.replace(/(\d) (V|mA|A|kΩ|Ω)(?=[\s.,)]|$)/g, '$1 $2');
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
  const h = splitLines(str, w - 20).length * lineHeight + 12;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(x, y, w, h, 8);
  strokeWeight(1);
  noStroke();
  fill('black');
  wrapText(str, x + 10, y + 8, w - 20, lineHeight);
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
