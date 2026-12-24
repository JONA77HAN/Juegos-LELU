const GLYPHS = {
  wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
  bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟"
};

const STANDARD_INFO = {
  P: { name: "Peón", value: 1 },
  N: { name: "Caballo", value: 3 },
  B: { name: "Alfil", value: 3 },
  R: { name: "Torre", value: 5 },
  Q: { name: "Dama", value: 9 },
  K: { name: "Rey", value: 100 }
};

const CONDITION_LABELS = {
  on_capture: "Si captura una pieza",
  on_move_empty: "Si mueve sin capturar",
  on_enemy_half: "Si termina en campo enemigo",
  on_own_half: "Si termina en su propio campo",
  on_light_start: "Si empieza en casilla blanca",
  on_dark_start: "Si empieza en casilla oscura"
};

const ACTION_LABELS = {
  hit_and_return: "Comer y regresar",
  extra_turn: "Mover otra vez (turno extra)",
  aoe_blast: "Explosión 3×3 (elimina enemigos)",
  push_enemies: "Empujar enemigos adyacentes",
  summon_pawn: "Invocar un peón aliado atrás",
  return_origin: "Regresar a casilla origen"
};

const START = [
  ["bR","bN","bB","bQ","bK","bB","bN","bR"],
  ["bP","bP","bP","bP","bP","bP","bP","bP"],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  ["wP","wP","wP","wP","wP","wP","wP","wP"],
  ["wR","wN","wB","wQ","wK","wB","wN","wR"]
];

const CENTER = 4;
let board, turn, selected, legalMoves, lastMove, captured, history, gameOver, gameStarted, castling;

let activeTool = "move";
let patternGrid = Array.from({ length: 8 }, () => Array(8).fill(null));
let draftAbilities = [];
let customPieces = {};

const $board = document.getElementById("board");
const $turn = document.getElementById("turn");
const $status = document.getElementById("status");
const $capW = document.getElementById("capW");
const $capB = document.getElementById("capB");
const $moves = document.getElementById("moves");
const $pieceInspector = document.getElementById("pieceInspector");
const $startBtn = document.getElementById("start");
const $resetBtn = document.getElementById("reset");
const $patternGrid = document.getElementById("patternGrid");
const $customName = document.getElementById("customName");
const $customGlyph = document.getElementById("customGlyph");
const $customSide = document.getElementById("customSide");
const $replaceType = document.getElementById("replaceType");
const $customValue = document.getElementById("customValue");
const $slideMode = document.getElementById("slideMode");
const $toggleAbilities = document.getElementById("toggleAbilities");
const $abilityCount = document.getElementById("abilityCount");
const $abilityEditor = document.getElementById("abilityEditor");
const $abilityCondition = document.getElementById("abilityCondition");
const $abilityAction = document.getElementById("abilityAction");
const $addAbilityBtn = document.getElementById("addAbilityBtn");
const $abilityList = document.getElementById("abilityList");
const $applyCustom = document.getElementById("applyCustom");
const $clearCustom = document.getElementById("clearCustom");
const $clearPattern = document.getElementById("clearPattern");
const $customSummary = document.getElementById("customSummary");

function createCastlingState() {
  return {
    w: { kingMoved: false, rookA: false, rookH: false },
    b: { kingMoved: false, rookA: false, rookH: false }
  };
}

function firstGlyph(raw, fallback = "★") {
  const clean = (raw || "").trim();
  if (!clean) return fallback;
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const first = seg.segment(clean)[Symbol.iterator]().next().value;
    return first ? first.segment : fallback;
  }
  return Array.from(clean)[0] || fallback;
}

function isEmojiGlyph(glyph) {
  return /\p{Extended_Pictographic}/u.test(glyph);
}

function getCustomDef(piece) {
  if (!piece) return null;
  return customPieces[piece] || null;
}

function getGlyph(piece) {
  if (!piece) return "";
  const custom = getCustomDef(piece);
  return custom ? custom.glyph : GLYPHS[piece];
}

function updateInspector(piece) {
  if (!piece) {
    $pieceInspector.innerHTML = "Toca una pieza en el tablero para ver sus datos y habilidades.";
    return;
  }
  const colLabel = piece[0] === "w" ? "Blancas" : "Negras";
  const glyph = getGlyph(piece);
  const custom = getCustomDef(piece);

  if (!custom) {
    const info = STANDARD_INFO[piece[1]];
    $pieceInspector.innerHTML = `<strong>${glyph} ${info.name}</strong> (${colLabel}) · Valor: ${info.value} · <em>Sin habilidades especiales</em>`;
    return;
  }

  const abText = custom.abilities && custom.abilities.length
    ? custom.abilities.map(a => `⚡ <strong>${CONDITION_LABELS[a.cond]}</strong> → ${ACTION_LABELS[a.act]}`).join(" | ")
    : "<em>Sin habilidades especiales</em>";

  $pieceInspector.innerHTML = `<strong>${glyph} ${custom.name}</strong> (${colLabel}) · Valor: ${custom.value}<br>${abText}`;
}

function init() {
  board = START.map(r => [...r]);
  turn = "w";
  selected = null;
  legalMoves = [];
  lastMove = null;
  captured = { w: [], b: [] };
  history = [];
  gameOver = false;
  gameStarted = false;
  castling = createCastlingState();

  $startBtn.disabled = false;
  $board.classList.add("locked");
  $status.textContent = "Pulsa Iniciar";
  updateInspector(null);
  render();
}

function startGame() {
  if (gameStarted || gameOver) return;
  gameStarted = true;
  $startBtn.disabled = true;
  $board.classList.remove("locked");
  $status.textContent = "En juego";
}

const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
const colorOf = p => (p ? p[0] : null);
const typeOf = p => (p ? p[1] : null);

function customMoves(state, r, c, def) {
  const col = colorOf(state[r][c]);
  const moves = [];
  const flip = col === "w" ? -1 : 1;

  for (const entry of def.entries) {
    const dr = entry.dr * flip;
    const dc = entry.dc;
    if (dr === 0 && dc === 0) continue;

    if (def.slide && entry.mode !== "jump") {
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const div = gcd(Math.abs(dr), Math.abs(dc)) || 1;
      const stepR = dr / div;
      const stepC = dc / div;
      let nr = r + stepR;
      let nc = c + stepC;
      while (inBounds(nr, nc)) {
        const target = state[nr][nc];
        if (!target) {
          if (entry.mode === "move" || entry.mode === "both") {
            moves.push({ r: nr, c: nc });
          }
        } else {
          if (colorOf(target) !== col && (entry.mode === "capture" || entry.mode === "move" || entry.mode === "both")) {
            moves.push({ r: nr, c: nc });
          }
          break;
        }
        nr += stepR;
        nc += stepC;
      }
      continue;
    }

    const nr = r + dr;
    const nc = c + dc;
    if (!inBounds(nr, nc)) continue;
    const target = state[nr][nc];

    if (entry.mode === "move" && !target) {
      moves.push({ r: nr, c: nc });
    } else if (entry.mode === "capture" && target && colorOf(target) !== col) {
      moves.push({ r: nr, c: nc });
    } else if ((entry.mode === "both" || entry.mode === "jump") && colorOf(target) !== col) {
      moves.push({ r: nr, c: nc });
    }
  }

  const seen = new Set();
  return moves.filter(m => {
    const key = `${m.r},${m.c}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function pseudoMoves(state, r, c) {
  const piece = state[r][c];
  if (!piece) return [];
  const col = colorOf(piece);
  const type = typeOf(piece);

  const custom = getCustomDef(piece);
  if (type !== "K" && custom) {
    return customMoves(state, r, c, custom);
  }

  const moves = [];
  const slide = (dirs) => {
    for (const [dr, dc] of dirs) {
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc)) {
        const target = state[nr][nc];
        if (!target) {
          moves.push({ r: nr, c: nc });
        } else {
          if (colorOf(target) !== col) moves.push({ r: nr, c: nc });
          break;
        }
        nr += dr; nc += dc;
      }
    }
  };

  if (type === "P") {
    const dir = col === "w" ? -1 : 1;
    const startRow = col === "w" ? 6 : 1;
    if (inBounds(r + dir, c) && !state[r + dir][c]) {
      moves.push({ r: r + dir, c });
      if (r === startRow && !state[r + dir * 2][c]) moves.push({ r: r + dir * 2, c });
    }
    for (const dc of [-1, 1]) {
      const nc = c + dc;
      if (inBounds(r + dir, nc) && state[r + dir][nc] && colorOf(state[r + dir][nc]) !== col) {
        moves.push({ r: r + dir, c: nc });
      }
    }
  } else if (type === "N") {
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && colorOf(state[nr][nc]) !== col) moves.push({ r: nr, c: nc });
    }
  } else if (type === "B") {
    slide([[-1,-1],[-1,1],[1,-1],[1,1]]);
  } else if (type === "R") {
    slide([[-1,0],[1,0],[0,-1],[0,1]]);
  } else if (type === "Q") {
    slide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
  } else if (type === "K") {
    for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && colorOf(state[nr][nc]) !== col) moves.push({ r: nr, c: nc });
    }
  }
  return moves;
}

function findKing(state, col) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (state[r][c] === col + "K") return [r, c];
    }
  }
  return null;
}

function isSquareAttacked(state, targetR, targetC, byCol) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (colorOf(state[r][c]) === byCol) {
        if (pseudoMoves(state, r, c).some(m => m.r === targetR && m.c === targetC)) return true;
      }
    }
  }
  return false;
}

function isInCheck(state, col) {
  const king = findKing(state, col);
  if (!king) return false;
  const enemy = col === "w" ? "b" : "w";
  return isSquareAttacked(state, king[0], king[1], enemy);
}

function getCastlingMoves(col) {
  const rights = castling[col];
  if (!rights || rights.kingMoved) return [];
  const row = col === "w" ? 7 : 0;
  const kingCol = 4;
  if (board[row][kingCol] !== col + "K") return [];
  const enemy = col === "w" ? "b" : "w";
  if (isSquareAttacked(board, row, kingCol, enemy)) return [];

  const moves = [];
  if (!rights.rookH && board[row][7] === col + "R" && !board[row][5] && !board[row][6] &&
      !isSquareAttacked(board, row, 5, enemy) && !isSquareAttacked(board, row, 6, enemy)) {
    moves.push({ r: row, c: 6, castle: "K", rookFrom: [row, 7], rookTo: [row, 5] });
  }
  if (!rights.rookA && board[row][0] === col + "R" && !board[row][1] && !board[row][2] && !board[row][3] &&
      !isSquareAttacked(board, row, 3, enemy) && !isSquareAttacked(board, row, 2, enemy)) {
    moves.push({ r: row, c: 2, castle: "Q", rookFrom: [row, 0], rookTo: [row, 3] });
  }
  return moves;
}

function getLegalMoves(r, c) {
  const piece = board[r][c];
  if (!piece) return [];
  const col = colorOf(piece);
  const type = typeOf(piece);

  const normalMoves = pseudoMoves(board, r, c).filter(m => {
    const copy = board.map(row => [...row]);
    copy[m.r][m.c] = copy[r][c];
    copy[r][c] = null;
    return !isInCheck(copy, col);
  });

  return type === "K" ? [...normalMoves, ...getCastlingMoves(col)] : normalMoves;
}

function hasAnyLegalMove(col) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (colorOf(board[r][c]) === col && getLegalMoves(r, c).length) return true;
    }
  }
  return false;
}

function coordsToAlg(r, c) {
  return "abcdefgh"[c] + (8 - r);
}

function updateCastlingRights(piece, fromR, fromC, targetR, targetC, eaten) {
  const col = colorOf(piece);
  const type = typeOf(piece);
  if (type === "K") castling[col].kingMoved = true;
  if (type === "R") {
    if (fromR === 7 && fromC === 0) castling.w.rookA = true;
    if (fromR === 7 && fromC === 7) castling.w.rookH = true;
    if (fromR === 0 && fromC === 0) castling.b.rookA = true;
    if (fromR === 0 && fromC === 7) castling.b.rookH = true;
  }
  if (eaten && typeOf(eaten) === "R") {
    if (targetR === 7 && targetC === 0) castling.w.rookA = true;
    if (targetR === 7 && targetC === 7) castling.w.rookH = true;
    if (targetR === 0 && targetC === 0) castling.b.rookA = true;
    if (targetR === 0 && targetC === 7) castling.b.rookH = true;
  }
}

// Evaluación de condiciones y ejecución de acciones de habilidades
function checkAbilityCondition(cond, ctx) {
  const { col, sr, sc, r, eaten } = ctx;
  switch (cond) {
    case "on_capture":
      return Boolean(eaten);
    case "on_move_empty":
      return !eaten;
    case "on_enemy_half":
      return col === "w" ? r <= 3 : r >= 4;
    case "on_own_half":
      return col === "w" ? r >= 4 : r <= 3;
    case "on_light_start":
      return (sr + sc) % 2 === 0;
    case "on_dark_start":
      return (sr + sc) % 2 !== 0;
    default:
      return false;
  }
}

function resolveAbilities(moving, sr, sc, r, c, eaten) {
  const def = getCustomDef(moving);
  if (!def || !def.abilities || !def.abilities.length) {
    return { extraTurn: false, notes: [], finalPos: [r, c] };
  }

  const col = colorOf(moving);
  const ctx = { col, sr, sc, r, c, eaten };
  let extraTurn = false;
  let curR = r;
  let curC = c;
  const notes = [];

  for (const ab of def.abilities) {
    if (!checkAbilityCondition(ab.cond, ctx)) continue;

    if (ab.act === "hit_and_return" || ab.act === "return_origin") {
      if (!board[sr][sc]) {
        board[sr][sc] = board[curR][curC];
        board[curR][curC] = null;
        curR = sr;
        curC = sc;
        notes.push(ab.act === "hit_and_return" ? "⚡Comer y regresar" : "⚡Regresa");
      }
    } else if (ab.act === "extra_turn") {
      extraTurn = true;
      notes.push("⚡Turno extra");
    } else if (ab.act === "aoe_blast") {
      let kills = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = curR + dr;
          const nc = curC + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (target && colorOf(target) !== col && typeOf(target) !== "K") {
            captured[col].push(getGlyph(target));
            board[nr][nc] = null;
            kills++;
          }
        }
      }
      if (kills > 0) notes.push(`⚡Explosión(${kills})`);
    } else if (ab.act === "push_enemies") {
      let pushed = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = curR + dr;
          const nc = curC + dc;
          const pr = nr + dr;
          const pc = nc + dc;
          if (!inBounds(nr, nc) || !inBounds(pr, pc)) continue;
          const target = board[nr][nc];
          if (target && colorOf(target) !== col && typeOf(target) !== "K" && !board[pr][pc]) {
            board[pr][pc] = target;
            board[nr][nc] = null;
            pushed++;
          }
        }
      }
      if (pushed > 0) notes.push(`⚡Empuje(${pushed})`);
    } else if (ab.act === "summon_pawn") {
      const backDir = col === "w" ? 1 : -1;
      const br = curR + backDir;
      if (inBounds(br, curC) && !board[br][curC]) {
        board[br][curC] = col + "P";
        notes.push("⚡Invoca Peón");
      }
    }
  }

  return { extraTurn, notes, finalPos: [curR, curC] };
}

function onCellTap(r, c) {
  const clickedPiece = board[r][c];
  // Siempre permitimos inspeccionar cualquier pieza que toques
  if (clickedPiece) {
    updateInspector(clickedPiece);
  }

  if (!gameStarted || gameOver) return;

  if (selected) {
    const [sr, sc] = selected;
    const move = legalMoves.find(m => m.r === r && m.c === c);
    if (move) {
      const moving = board[sr][sc];
      const eaten = board[r][c];
      if (eaten) captured[turn].push(getGlyph(eaten));

      board[r][c] = moving;
      board[sr][sc] = null;

      let moveLabel = `${getGlyph(moving)} ${coordsToAlg(sr, sc)}→${coordsToAlg(r, c)}${eaten ? "x" : ""}`;

      if (move.castle) {
        const [rr, rc] = move.rookFrom;
        const [tr, tc] = move.rookTo;
        board[tr][tc] = board[rr][rc];
        board[rr][rc] = null;
        moveLabel = move.castle === "K" ? "O-O" : "O-O-O";
      }

      updateCastlingRights(moving, sr, sc, r, c, eaten);

      // Ejecutar habilidades de la pieza personalizada
      const abilityResult = resolveAbilities(moving, sr, sc, r, c, eaten);
      if (abilityResult.notes.length) {
        moveLabel += ` [${abilityResult.notes.join(", ")}]`;
      }

      const [finalR, finalC] = abilityResult.finalPos;
      if (board[finalR][finalC] === "wP" && finalR === 0) board[finalR][finalC] = "wQ";
      if (board[finalR][finalC] === "bP" && finalR === 7) board[finalR][finalC] = "bQ";

      history.push(moveLabel);
      lastMove = { from: [sr, sc], to: [finalR, finalC] };
      selected = null;
      legalMoves = [];

      if (!abilityResult.extraTurn) {
        turn = turn === "w" ? "b" : "w";
      }

      const inCheck = isInCheck(board, turn);
      const canMove = hasAnyLegalMove(turn);
      if (!canMove) {
        gameOver = true;
        $status.textContent = inCheck
          ? `¡Jaque mate! Ganan ${turn === "w" ? "Negras" : "Blancas"}`
          : "Tablas por ahogado";
      } else {
        $status.textContent = abilityResult.extraTurn
          ? "¡Turno extra activo!"
          : inCheck
            ? "¡Jaque!"
            : "En juego";
      }
      render();
      return;
    }
  }

  if (clickedPiece && colorOf(clickedPiece) === turn) {
    selected = [r, c];
    legalMoves = getLegalMoves(r, c);
  } else {
    selected = null;
    legalMoves = [];
  }
  render();
}

function renderPatternGrid() {
  $patternGrid.innerHTML = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isCenter = r === CENTER && c === CENTER;
      const mode = patternGrid[r][c];

      btn.className = "p-cell " + (isCenter ? "center" : (mode || "empty"));
      btn.textContent = isCenter
        ? "★"
        : mode === "move"
          ? "M"
          : mode === "capture"
            ? "C"
            : mode === "both"
              ? "A"
              : mode === "jump"
                ? "S"
                : "";
      btn.title = isCenter ? "Pieza" : `(${r - CENTER}, ${c - CENTER})`;

      btn.addEventListener("click", () => {
        if (isCenter) return;
        patternGrid[r][c] = activeTool === "clear" ? null : activeTool;
        renderPatternGrid();
      });
      $patternGrid.appendChild(btn);
    }
  }
}

function renderAbilityList() {
  $abilityCount.textContent = draftAbilities.length;
  $abilityList.innerHTML = "";
  if (!draftAbilities.length) {
    const li = document.createElement("li");
    li.className = "ability-empty";
    li.textContent = "Sin habilidades añadidas para esta pieza.";
    $abilityList.appendChild(li);
    return;
  }

  draftAbilities.forEach((ab, idx) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = `${CONDITION_LABELS[ab.cond]} → ${ACTION_LABELS[ab.act]}`;
    const del = document.createElement("button");
    del.type = "button";
    del.className = "ability-del";
    del.textContent = "✕";
    del.title = "Eliminar habilidad";
    del.addEventListener("click", () => {
      draftAbilities.splice(idx, 1);
      renderAbilityList();
    });
    li.appendChild(span);
    li.appendChild(del);
    $abilityList.appendChild(li);
  });
}

function updateCustomSummary() {
  const keys = Object.keys(customPieces);
  if (!keys.length) {
    $customSummary.textContent = "Sin pieza personalizada activa.";
    return;
  }
  $customSummary.textContent = keys
    .map(k => {
      const def = customPieces[k];
      const sideLabel = k[0] === "w" ? "Blancas" : "Negras";
      const abCount = def.abilities ? def.abilities.length : 0;
      return `${def.glyph} ${def.name} [${sideLabel}, reemplaza ${k[1]}, ⚡${abCount}]`;
    })
    .join(" · ");
}

function applyCustomPiece() {
  const type = $replaceType.value;
  const side = $customSide.value;
  const name = ($customName.value || "Pieza").trim();
  const glyph = firstGlyph($customGlyph.value, "★");
  $customGlyph.value = glyph;
  const value = Math.max(1, Number($customValue.value) || 1);
  const slide = $slideMode.checked;

  const entries = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const mode = patternGrid[r][c];
      if (mode) {
        entries.push({ dr: r - CENTER, dc: c - CENTER, mode });
      }
    }
  }

  const abilities = draftAbilities.map(a => ({ ...a }));
  const sides = side === "both" ? ["w", "b"] : [side];
  for (const col of sides) {
    customPieces[col + type] = { name, glyph, value, slide, entries, abilities };
  }

  selected = null;
  legalMoves = [];
  updateCustomSummary();
  render();
}

function render() {
  $turn.textContent = turn === "w" ? "Blancas" : "Negras";
  $capW.textContent = captured.w.join(" ") || "-";
  $capB.textContent = captured.b.join(" ") || "-";
  $moves.textContent = history.length
    ? history.map((m, i) => `${i + 1}. ${m}`).join("  ")
    : "Sin jugadas todavía.";

  $board.innerHTML = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isLight = (r + c) % 2 === 0;
      const isSel = selected && selected[0] === r && selected[1] === c;
      const isMove = legalMoves.some(m => m.r === r && m.c === c);
      const hasEnemy = isMove && Boolean(board[r][c]);
      const isLast = lastMove && (
        (lastMove.from[0] === r && lastMove.from[1] === c) ||
        (lastMove.to[0] === r && lastMove.to[1] === c)
      );

      btn.className = `cell ${isLight ? "light" : "dark"}`
        + (isSel ? " selected" : "")
        + (isLast ? " last" : "")
        + (isMove ? (hasEnemy ? " capture" : " target") : "");

      const p = board[r][c];
      if (p) {
        const glyph = getGlyph(p);
        const span = document.createElement("span");
        const isCustom = Boolean(getCustomDef(p));
        span.className =
          (p[0] === "w" ? "piece-w" : "piece-b") +
          (isCustom && isEmojiGlyph(glyph) ? " is-emoji" : "");
        span.textContent = glyph;
        btn.appendChild(span);
      }

      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        onCellTap(r, c);
      });
      $board.appendChild(btn);
    }
  }
}

document.querySelectorAll(".tool-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeTool = btn.dataset.mode;
    document.querySelectorAll(".tool-btn").forEach(b => b.classList.toggle("active", b === btn));
  });
});

$toggleAbilities.addEventListener("click", () => {
  $abilityEditor.classList.toggle("hidden");
});

$addAbilityBtn.addEventListener("click", () => {
  const cond = $abilityCondition.value;
  const act = $abilityAction.value;
  draftAbilities.push({ cond, act });
  renderAbilityList();
});

$applyCustom.addEventListener("click", applyCustomPiece);
$clearCustom.addEventListener("click", () => {
  customPieces = {};
  selected = null;
  legalMoves = [];
  updateCustomSummary();
  updateInspector(null);
  render();
});
$clearPattern.addEventListener("click", () => {
  patternGrid = Array.from({ length: 8 }, () => Array(8).fill(null));
  renderPatternGrid();
});

$startBtn.addEventListener("click", startGame);
$resetBtn.addEventListener("click", init);

renderPatternGrid();
renderAbilityList();
updateCustomSummary();
init();