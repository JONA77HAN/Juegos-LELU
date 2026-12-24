const GLYPHS = {
  wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
  bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟"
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

let board, turn, selected, legalMoves, lastMove, captured, history, gameOver, castling;

const $board = document.getElementById("board");
const $turn = document.getElementById("turn");
const $status = document.getElementById("status");
const $capW = document.getElementById("capW");
const $capB = document.getElementById("capB");
const $moves = document.getElementById("moves");

function createCastlingState() {
  return {
    w: { kingMoved: false, rookA: false, rookH: false },
    b: { kingMoved: false, rookA: false, rookH: false }
  };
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
  castling = createCastlingState();
  $status.textContent = "Listo";
  render();
}

const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
const colorOf = p => (p ? p[0] : null);
const typeOf = p => (p ? p[1] : null);

function pseudoMoves(state, r, c) {
  const piece = state[r][c];
  if (!piece) return [];
  const col = colorOf(piece);
  const type = typeOf(piece);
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

  // Enroque corto (rey a g, torre h a f)
  if (
    !rights.rookH &&
    board[row][7] === col + "R" &&
    !board[row][5] &&
    !board[row][6] &&
    !isSquareAttacked(board, row, 5, enemy) &&
    !isSquareAttacked(board, row, 6, enemy)
  ) {
    moves.push({ r: row, c: 6, castle: "K", rookFrom: [row, 7], rookTo: [row, 5] });
  }

  // Enroque largo (rey a c, torre a a d)
  if (
    !rights.rookA &&
    board[row][0] === col + "R" &&
    !board[row][1] &&
    !board[row][2] &&
    !board[row][3] &&
    !isSquareAttacked(board, row, 3, enemy) &&
    !isSquareAttacked(board, row, 2, enemy)
  ) {
    moves.push({ r: row, c: 2, castle: "Q", rookFrom: [row, 0], rookTo: [row, 3] });
  }

  return moves;
}

function getLegalMoves(r, c) {
  const piece = board[r][c];
  if (!piece) return [];
  const col = colorOf(piece);
  const type = typeOf(piece);

  const normalMoves = pseudoMoves(board, r, c)
    .filter(m => {
      const copy = board.map(row => [...row]);
      copy[m.r][m.c] = copy[r][c];
      copy[r][c] = null;
      return !isInCheck(copy, col);
    });

  if (type === "K") {
    return [...normalMoves, ...getCastlingMoves(col)];
  }
  return normalMoves;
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

function onCellTap(r, c) {
  if (gameOver) return;
  const piece = board[r][c];

  if (selected) {
    const [sr, sc] = selected;
    const move = legalMoves.find(m => m.r === r && m.c === c);
    if (move) {
      const moving = board[sr][sc];
      const eaten = board[r][c];
      if (eaten) captured[turn].push(GLYPHS[eaten]);

      board[r][c] = moving;
      board[sr][sc] = null;

      let moveLabel = `${GLYPHS[moving]} ${coordsToAlg(sr, sc)}→${coordsToAlg(r, c)}${eaten ? "x" : ""}`;

      if (move.castle) {
        const [rr, rc] = move.rookFrom;
        const [tr, tc] = move.rookTo;
        board[tr][tc] = board[rr][rc];
        board[rr][rc] = null;
        moveLabel = move.castle === "K" ? "O-O" : "O-O-O";
      }

      updateCastlingRights(moving, sr, sc, r, c, eaten);

      if (moving === "wP" && r === 0) board[r][c] = "wQ";
      if (moving === "bP" && r === 7) board[r][c] = "bQ";

      history.push(moveLabel);
      lastMove = { from: [sr, sc], to: [r, c] };
      selected = null;
      legalMoves = [];
      turn = turn === "w" ? "b" : "w";

      const inCheck = isInCheck(board, turn);
      const canMove = hasAnyLegalMove(turn);
      if (!canMove) {
        gameOver = true;
        $status.textContent = inCheck
          ? `¡Jaque mate! Ganan ${turn === "w" ? "Negras" : "Blancas"}`
          : "Tablas por ahogado";
      } else {
        $status.textContent = inCheck ? "¡Jaque!" : "En juego";
      }
      render();
      return;
    }
  }

  if (piece && colorOf(piece) === turn) {
    selected = [r, c];
    legalMoves = getLegalMoves(r, c);
  } else {
    selected = null;
    legalMoves = [];
  }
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
        const span = document.createElement("span");
        span.className = p[0] === "w" ? "piece-w" : "piece-b";
        span.textContent = GLYPHS[p];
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

document.getElementById("reset").addEventListener("click", init);
init();