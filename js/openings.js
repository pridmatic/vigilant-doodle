// Curated model lines are stored as coordinate moves plus standard algebraic notation.
const openings = [
  { id: "italian", name: "Italian Game", category: "Open Game", level: "Beginner", side: "white", moves: [["e2e4", "e4"], ["e7e5", "e5"], ["g1f3", "Nf3"], ["b8c6", "Nc6"], ["f1c4", "Bc4"], ["f8c5", "Bc5"], ["c2c3", "c3"], ["g8f6", "Nf6"]], description: "A classical open game where White develops quickly and points a bishop toward Black's most vulnerable opening square.", idea: "Build a strong center with d2-d4 while keeping pieces active and the king ready to castle.", popularity: 18, score: "37%" },
  { id: "ruy-lopez", name: "Ruy Lopez", category: "Open Game", level: "Intermediate", side: "white", moves: [["e2e4", "e4"], ["e7e5", "e5"], ["g1f3", "Nf3"], ["b8c6", "Nc6"], ["f1b5", "Bb5"], ["a7a6", "a6"], ["b5a4", "Ba4"], ["g8f6", "Nf6"]], description: "White pressures the c6-knight, the defender of e5, and builds long-term central pressure.", idea: "Keep the tension. The bishop's pressure and central control matter more than winning a pawn immediately.", popularity: 9, score: "52%" },
  { id: "scotch", name: "Scotch Game", category: "Open Game", level: "Beginner", side: "white", moves: [["e2e4", "e4"], ["e7e5", "e5"], ["g1f3", "Nf3"], ["b8c6", "Nc6"], ["d2d4", "d4"], ["e5d4", "exd4"], ["f3d4", "Nxd4"]], description: "White challenges the center early and opens lines for rapid, active piece play.", idea: "Use the open position to develop quickly. Avoid trading pieces without a clear reason.", popularity: 7, score: "53%" },
  { id: "queens-gambit", name: "Queen's Gambit", category: "Closed Game", level: "Beginner", side: "white", moves: [["d2d4", "d4"], ["d7d5", "d5"], ["c2c4", "c4"], ["e7e6", "e6"], ["b1c3", "Nc3"], ["g8f6", "Nf6"]], description: "White offers a flank pawn to challenge Black's central d-pawn and gain lasting space.", idea: "The c-pawn is a center challenge, not a pawn you must win back at any cost.", popularity: 13, score: "53%" },
  { id: "kings-indian", name: "King's Indian Defense", category: "Indian Defense", level: "Advanced", side: "black", moves: [["d2d4", "d4"], ["g8f6", "Nf6"], ["c2c4", "c4"], ["g7g6", "g6"], ["b1c3", "Nc3"], ["f8g7", "Bg7"], ["e2e4", "e4"], ["d7d6", "d6"]], description: "Black allows White a broad center, then develops flexibly and looks for a timely counterattack.", idea: "Challenge the center with ...e5 or ...c5 when your pieces are ready to support the break.", popularity: 6, score: "49%" },
  { id: "sicilian", name: "Sicilian Defense", category: "Semi-Open Game", level: "Intermediate", side: "black", moves: [["e2e4", "e4"], ["c7c5", "c5"], ["g1f3", "Nf3"], ["d7d6", "d6"], ["d2d4", "d4"], ["c5d4", "cxd4"], ["f3d4", "Nxd4"], ["g8f6", "Nf6"]], description: "Black contests the center from the side, creating an asymmetrical position with chances for both players.", idea: "Use the open c-file and queenside majority for counterplay; develop before launching an attack.", popularity: 16, score: "48%" },
  { id: "french", name: "French Defense", category: "Semi-Open Game", level: "Intermediate", side: "black", moves: [["e2e4", "e4"], ["e7e6", "e6"], ["d2d4", "d4"], ["d7d5", "d5"], ["b1c3", "Nc3"], ["g8f6", "Nf6"]], description: "Black builds a sturdy pawn chain and challenges White's center, often accepting a temporarily cramped position.", idea: "Plan a freeing pawn break with ...c5. Remember to find a useful future for the c8-bishop.", popularity: 8, score: "48%" },
  { id: "caro-kann", name: "Caro-Kann Defense", category: "Semi-Open Game", level: "Beginner", side: "black", moves: [["e2e4", "e4"], ["c7c6", "c6"], ["d2d4", "d4"], ["d7d5", "d5"], ["b1c3", "Nc3"], ["d5e4", "dxe4"]], description: "Black prepares a central challenge with ...d5 while keeping the light-squared bishop free.", idea: "After exchanging in the center, develop smoothly and avoid falling behind in piece activity.", popularity: 11, score: "50%" },
  { id: "pirc", name: "Pirc Defense", category: "Indian Defense", level: "Advanced", side: "black", moves: [["e2e4", "e4"], ["d7d6", "d6"], ["d2d4", "d4"], ["g8f6", "Nf6"], ["b1c3", "Nc3"], ["g7g6", "g6"]], description: "Black invites White to occupy the center, then prepares to undermine it with flexible piece play.", idea: "Do not wait too long to challenge the center. Coordinate ...c5 or ...e5 with development.", popularity: 4, score: "47%" },
  { id: "english", name: "English Opening", category: "Flank Opening", level: "Intermediate", side: "white", moves: [["c2c4", "c4"], ["e7e5", "e5"], ["b1c3", "Nc3"], ["g8f6", "Nf6"], ["g2g3", "g3"], ["d7d5", "d5"]], description: "White controls central squares from the flank and keeps the pawn structure flexible.", idea: "Use the c-pawn's influence to support a later d4 or e4 break on favorable terms.", popularity: 5, score: "52%" },
  { id: "london", name: "London System", category: "Closed Game", level: "Beginner", side: "white", moves: [["d2d4", "d4"], ["d7d5", "d5"], ["c1f4", "Bf4"], ["g8f6", "Nf6"], ["e2e3", "e3"], ["e7e6", "e6"], ["g1f3", "Nf3"], ["c7c5", "c5"]], description: "A reliable setup built around a quick bishop development and a compact central structure.", idea: "Keep the bishop outside the pawn chain, then develop and choose a timely c4 or e4 break.", popularity: 10, score: "52%" },
  { id: "nimzo-indian", name: "Nimzo-Indian Defense", category: "Indian Defense", level: "Advanced", side: "black", moves: [["d2d4", "d4"], ["g8f6", "Nf6"], ["c2c4", "c4"], ["e7e6", "e6"], ["b1c3", "Nc3"], ["f8b4", "Bb4"]], description: "Black pins the c3-knight and contests central control with piece pressure rather than an immediate pawn challenge.", idea: "Be ready to exchange on c3, but weigh the doubled pawns against White's bishop pair.", popularity: 5, score: "50%" }
];

const initialFen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const pieceSymbols = { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙", k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const fileNames = "abcdefgh";
let storedStudyLines = [];
try {
  const parsedLines = JSON.parse(localStorage.getItem("chessStudyLines") || "[]");
  if (Array.isArray(parsedLines)) storedStudyLines = parsedLines;
} catch {
  localStorage.removeItem("chessStudyLines");
}
const listElement = document.getElementById("openingList");
const boardElement = document.getElementById("chessBoard");
let selectedOpening = openings[0];
let currentPly = 0;
let isFlipped = false;
let autoplayTimer;
let importedPosition = null;
let flashcardIndex = 0;
let quizIndex = 0;

const savedFavorites = new Set(JSON.parse(localStorage.getItem("chessFavorites") || "[]"));
const visitedOpenings = new Set(JSON.parse(localStorage.getItem("chessVisited") || "[]"));

function parseFen(fen) {
  const [placement, turn = "w", castling = "-", enPassant = "-", halfmove = "0", fullmove = "1"] = fen.trim().split(/\s+/);
  const rows = placement.split("/");
  if (rows.length !== 8) throw new Error("FEN must contain eight ranks.");

  const board = [];
  rows.forEach((row) => {
    const expanded = [];
    [...row].forEach((character) => {
      if (/^[1-8]$/.test(character)) expanded.push(...Array(Number(character)).fill(""));
      else if (pieceSymbols[character]) expanded.push(character);
      else throw new Error("FEN contains an invalid piece.");
    });
    if (expanded.length !== 8) throw new Error("Each FEN rank must describe eight squares.");
    board.push(expanded);
  });

  if (!["w", "b"].includes(turn)) throw new Error("FEN active color must be w or b.");
  return { board, turn, castling, enPassant, halfmove, fullmove };
}

function squareToIndex(square) {
  const file = fileNames.indexOf(square[0]);
  const rank = Number(square[1]);
  if (file < 0 || rank < 1 || rank > 8) throw new Error("Invalid square in opening line.");
  return [8 - rank, file];
}

function playMove(position, coordinateMove) {
  const [from, to] = [coordinateMove.slice(0, 2), coordinateMove.slice(2, 4)];
  const [fromRow, fromFile] = squareToIndex(from);
  const [toRow, toFile] = squareToIndex(to);
  const piece = position.board[fromRow][fromFile];
  const capturedPiece = position.board[toRow][toFile];
  if (!piece) throw new Error(`No piece on ${from} for move ${coordinateMove}.`);

  const promotion = coordinateMove[4];
  position.board[toRow][toFile] = promotion ? (piece === piece.toUpperCase() ? promotion.toUpperCase() : promotion.toLowerCase()) : piece;
  position.board[fromRow][fromFile] = "";
  position.enPassant = piece.toLowerCase() === "p" && Math.abs(toRow - fromRow) === 2 ? `${fileNames[fromFile]}${8 - (fromRow + toRow) / 2}` : "-";
  position.halfmove = piece.toLowerCase() === "p" || capturedPiece ? "0" : String(Number(position.halfmove) + 1);
  if (position.turn === "b") position.fullmove = String(Number(position.fullmove) + 1);
  position.turn = position.turn === "w" ? "b" : "w";
  return { from, to };
}

function boardToFen(position) {
  const placement = position.board.map((row) => {
    let result = "";
    let empty = 0;
    row.forEach((piece) => {
      if (!piece) empty++;
      else {
        if (empty) result += empty;
        result += piece;
        empty = 0;
      }
    });
    if (empty) result += empty;
    return result;
  }).join("/");
  return `${placement} ${position.turn} ${position.castling} ${position.enPassant} ${position.halfmove} ${position.fullmove}`;
}

function positionAt(ply) {
  const position = parseFen(initialFen);
  let lastMove = null;
  for (let index = 0; index < ply; index++) lastMove = playMove(position, selectedOpening.moves[index][0]);
  return { position, lastMove };
}

function renderBoard(position, lastMove) {
  const rowOrder = isFlipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  const fileOrder = isFlipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  document.querySelectorAll(".board-coordinates.files span").forEach((coordinate, index) => {
    coordinate.textContent = fileNames[isFlipped ? 7 - index : index];
  });
  document.querySelectorAll(".board-coordinates.ranks span").forEach((coordinate, index) => {
    coordinate.textContent = isFlipped ? String(index + 1) : String(8 - index);
  });
  boardElement.innerHTML = "";
  rowOrder.forEach((row) => fileOrder.forEach((file) => {
    const square = document.createElement("div");
    const algebraic = `${fileNames[file]}${8 - row}`;
    const piece = position.board[row][file];
    square.className = `board-square ${(row + file) % 2 ? "dark-square" : "light-square"}`;
    square.setAttribute("role", "gridcell");
    square.setAttribute("aria-label", `${algebraic}${piece ? ` ${piece.toUpperCase() === piece ? "white" : "black"} ${pieceSymbols[piece]}` : " empty"}`);
    if (piece) {
      const pieceElement = document.createElement("span");
      pieceElement.className = `piece ${piece === piece.toUpperCase() ? "white-piece" : "black-piece"}`;
      pieceElement.textContent = pieceSymbols[piece];
      square.append(pieceElement);
    }
    if (lastMove && [lastMove.from, lastMove.to].includes(algebraic)) square.classList.add("last-move");
    boardElement.append(square);
  }));
}

function renderMoveNotation() {
  const notation = document.getElementById("moveNotation");
  notation.innerHTML = "";
  for (let index = 0; index < selectedOpening.moves.length; index += 2) {
    const number = document.createElement("span");
    number.className = "move-number";
    number.textContent = `${Math.floor(index / 2) + 1}.`;
    notation.append(number);
    selectedOpening.moves.slice(index, index + 2).forEach((move, offset) => {
      const ply = index + offset + 1;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `notation-move${currentPly === ply ? " current" : ""}`;
      button.textContent = move[1];
      button.setAttribute("aria-label", `Go to move ${Math.floor(index / 2) + 1} ${offset ? "Black" : "White"}: ${move[1]}`);
      button.addEventListener("click", () => setPly(ply));
      notation.append(button);
    });
  }
}

function setPly(ply) {
  importedPosition = null;
  currentPly = Math.max(0, Math.min(ply, selectedOpening.moves.length));
  const { position, lastMove } = positionAt(currentPly);
  renderBoard(position, lastMove);
  document.getElementById("movePosition").textContent = currentPly === 0 ? "Starting position" : `After ${Math.ceil(currentPly / 2)}.${currentPly % 2 ? " White" : "... Black"}`;
  document.getElementById("previousMove").disabled = currentPly === 0;
  document.getElementById("nextMove").disabled = currentPly === selectedOpening.moves.length;
  renderMoveNotation();
  renderMoveStrip();
}

function renderMoveStrip() {
  const strip = document.getElementById("moveStrip");
  strip.innerHTML = "";
  selectedOpening.moves.forEach((move, index) => {
    const item = document.createElement("span");
    item.className = `move-chip${currentPly === index + 1 ? " current" : ""}`;
    item.textContent = `${index % 2 === 0 ? `${Math.floor(index / 2) + 1}. ` : ""}${move[1]}`;
    strip.append(item);
  });
}

function renderOpeningList() {
  const query = document.getElementById("openingSearch").value.trim().toLowerCase();
  const side = document.getElementById("sideFilter").value;
  const level = document.getElementById("levelFilter").value;
  const favoritesOnly = document.getElementById("favoritesOnly").checked;
  const filtered = openings.filter((opening) => {
    const matchesText = `${opening.name} ${opening.category} ${opening.description}`.toLowerCase().includes(query);
    return matchesText && (side === "all" || opening.side === side) && (level === "all" || opening.level === level) && (!favoritesOnly || savedFavorites.has(opening.id));
  });

  listElement.innerHTML = "";
  filtered.forEach((opening) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `opening-list-item${selectedOpening.id === opening.id ? " selected" : ""}`;
    button.setAttribute("aria-pressed", String(selectedOpening.id === opening.id));
    button.innerHTML = `<span class="opening-color ${opening.side}" aria-hidden="true"></span><span class="opening-list-copy"><strong>${opening.name}</strong><small>${opening.category} · ${opening.level}</small></span><span class="list-star" aria-label="${savedFavorites.has(opening.id) ? "Saved" : "Not saved"}">${savedFavorites.has(opening.id) ? "★" : ""}</span>`;
    button.addEventListener("click", () => selectOpening(opening));
    listElement.append(button);
  });
  document.getElementById("emptyState").hidden = filtered.length !== 0;
  document.getElementById("libraryCount").textContent = String(filtered.length).padStart(2, "0");
}

function selectOpening(opening) {
  selectedOpening = opening;
  currentPly = 0;
  importedPosition = null;
  visitedOpenings.add(opening.id);
  localStorage.setItem("chessVisited", JSON.stringify([...visitedOpenings]));
  document.getElementById("selectedOpeningName").textContent = opening.name;
  document.getElementById("openingCategory").textContent = opening.category.toUpperCase();
  document.getElementById("openingLevel").textContent = opening.level.toUpperCase();
  document.getElementById("openingDescription").textContent = opening.description;
  document.getElementById("openingIdea").textContent = opening.idea;
  document.getElementById("lineLength").textContent = `${Math.ceil(opening.moves.length / 2)} moves`;
  document.getElementById("favoriteButton").textContent = savedFavorites.has(opening.id) ? "★" : "☆";
  document.getElementById("favoriteButton").setAttribute("aria-label", savedFavorites.has(opening.id) ? "Remove saved opening" : "Save opening");
  document.getElementById("favoriteButton").classList.toggle("is-saved", savedFavorites.has(opening.id));
  document.getElementById("progressCount").innerHTML = `${visitedOpenings.size} <small>/ ${openings.length}</small>`;
  renderOpeningList();
  setPly(0);
}

function setFavorite() {
  if (savedFavorites.has(selectedOpening.id)) savedFavorites.delete(selectedOpening.id);
  else savedFavorites.add(selectedOpening.id);
  localStorage.setItem("chessFavorites", JSON.stringify([...savedFavorites]));
  document.getElementById("favoriteCount").textContent = savedFavorites.size;
  selectOpening(selectedOpening);
}

function stopAutoplay() {
  window.clearInterval(autoplayTimer);
  autoplayTimer = undefined;
  document.getElementById("playMoves").textContent = "▶";
  document.getElementById("playMoves").setAttribute("aria-label", "Play opening moves");
}

function toggleAutoplay() {
  if (autoplayTimer) return stopAutoplay();
  if (currentPly >= selectedOpening.moves.length) setPly(0);
  document.getElementById("playMoves").textContent = "Ⅱ";
  document.getElementById("playMoves").setAttribute("aria-label", "Pause opening moves");
  autoplayTimer = window.setInterval(() => {
    if (currentPly >= selectedOpening.moves.length) stopAutoplay();
    else setPly(currentPly + 1);
  }, 900);
}

function exportPgn() {
  const moveText = [];
  for (let index = 0; index < selectedOpening.moves.length; index += 2) {
    moveText.push(`${Math.floor(index / 2) + 1}. ${selectedOpening.moves[index][1]}`);
    if (selectedOpening.moves[index + 1]) moveText.push(selectedOpening.moves[index + 1][1]);
  }
  const pgn = `[Event "Opening Studio"]\n[Opening "${selectedOpening.name}"]\n[Result "*"]\n\n${moveText.join(" ")} *`;
  downloadFile(pgn, "application/x-chess-pgn", `${selectedOpening.id}.pgn`);
  announce("PGN downloaded.");
}

function downloadFile(contents, mimeType, filename) {
  const file = new Blob([contents], { type: mimeType });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function copyText(text, successMessage) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => announce(successMessage)).catch(() => announce("Clipboard access is unavailable in this browser."));
    return;
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.className = "sr-only";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  announce(copied ? successMessage : "Clipboard access is unavailable in this browser.");
}

function announce(message) {
  const status = document.getElementById("fenStatus");
  status.textContent = message;
  window.setTimeout(() => { status.textContent = ""; }, 2800);
}

function loadFen() {
  try {
    importedPosition = parseFen(document.getElementById("fenInput").value);
    currentPly = 0;
    renderBoard(importedPosition, null);
    document.getElementById("movePosition").textContent = "Imported FEN position";
    document.getElementById("previousMove").disabled = true;
    document.getElementById("nextMove").disabled = true;
    announce("Position loaded.");
  } catch (error) {
    announce(error.message);
  }
}

function validateStudyLine(value) {
  const safeLabel = (text, maxLength) => typeof text === "string" && text.length > 0 && text.length <= maxLength && !/[<>]/.test(text);
  if (!value || !safeLabel(value.name, 50) || !safeLabel(value.category, 30) || !safeLabel(value.description, 240) || !safeLabel(value.idea, 180)) {
    throw new Error("Study line is missing a valid name, category, or description.");
  }
  if (!["Beginner", "Intermediate", "Advanced"].includes(value.level) || !["white", "black"].includes(value.side)) {
    throw new Error("Study line must include a valid side and difficulty.");
  }
  if (!Array.isArray(value.moves) || value.moves.length < 1 || value.moves.length > 30) throw new Error("Study line must contain 1–30 moves.");

  const position = parseFen(initialFen);
  const cleanMoves = value.moves.map((move) => {
    if (!Array.isArray(move) || move.length !== 2 || !/^[a-h][1-8][a-h][1-8][qrbn]?$/i.test(move[0]) || !/^(?:[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?[+#]?)$/i.test(move[1])) {
      throw new Error("Study line contains a move in an unsupported format.");
    }
    const coordinate = move[0].toLowerCase();
    const [fromRow, fromFile] = squareToIndex(coordinate.slice(0, 2));
    const [toRow, toFile] = squareToIndex(coordinate.slice(2, 4));
    const movingPiece = position.board[fromRow][fromFile];
    const targetPiece = position.board[toRow][toFile];
    if (!movingPiece || (movingPiece === movingPiece.toUpperCase()) !== (position.turn === "w")) throw new Error("Study line has a move out of turn.");
    if (targetPiece && (targetPiece === targetPiece.toUpperCase()) === (position.turn === "w")) throw new Error("Study line captures its own piece.");
    playMove(position, coordinate);
    return [coordinate, move[1]];
  });

  return {
    id: typeof value.id === "string" && /^custom-[a-z0-9-]+$/.test(value.id) ? value.id : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: value.name,
    category: value.category,
    level: value.level,
    side: value.side,
    moves: cleanMoves,
    description: value.description,
    idea: value.idea,
    popularity: 0,
    score: "—"
  };
}

function importStudyLine(file) {
  if (!file) return;
  file.text().then((text) => {
    const opening = validateStudyLine(JSON.parse(text));
    openings.push(opening);
    storedStudyLines = [...storedStudyLines.filter((line) => line.id !== opening.id), opening];
    localStorage.setItem("chessStudyLines", JSON.stringify(storedStudyLines));
    renderOpeningList();
    selectOpening(opening);
    document.getElementById("studyStatus").textContent = `${opening.name} imported.`;
  }).catch((error) => {
    document.getElementById("studyStatus").textContent = error instanceof SyntaxError ? "Choose a valid JSON study line." : error.message;
  });
}

function exportStudyLine() {
  const line = {
    name: selectedOpening.name,
    category: selectedOpening.category,
    level: selectedOpening.level,
    side: selectedOpening.side,
    moves: selectedOpening.moves,
    description: selectedOpening.description,
    idea: selectedOpening.idea
  };
  downloadFile(JSON.stringify(line, null, 2), "application/json", `${selectedOpening.id}.json`);
  document.getElementById("studyStatus").textContent = "Study line exported as JSON.";
}

const flashcards = [
  ["What is White's first move in the Italian Game?", "1. e4, claiming central space and opening lines for the queen and bishop."],
  ["What is Black's central idea in the Sicilian Defense?", "The c-pawn challenges White's e-pawn from the side, creating an unbalanced center."],
  ["Why play 2. c4 in the Queen's Gambit?", "White challenges Black's d-pawn and aims to control more central squares."],
  ["What should you prioritize before a kingside attack?", "Develop your pieces and make sure your own king is safe."],
  ["What is the key idea of the Ruy Lopez?", "Pressure the c6-knight, one of the main defenders of Black's e5-pawn."]
];

const quizQuestions = [
  { prompt: "Which opening begins 1. e4 c5?", answers: ["Sicilian Defense", "French Defense", "Caro-Kann Defense"], correct: "Sicilian Defense" },
  { prompt: "Which opening starts 1. d4 d5 2. c4?", answers: ["London System", "Queen's Gambit", "English Opening"], correct: "Queen's Gambit" },
  { prompt: "In which opening does White play 3. Bc4?", answers: ["Italian Game", "Ruy Lopez", "Scotch Game"], correct: "Italian Game" },
  { prompt: "Which defense begins 1. e4 c6?", answers: ["Pirc Defense", "French Defense", "Caro-Kann Defense"], correct: "Caro-Kann Defense" },
  { prompt: "Which opening is a hypermodern Indian defense?", answers: ["Nimzo-Indian Defense", "Scotch Game", "English Opening"], correct: "Nimzo-Indian Defense" }
];

function renderQuizQuestion() {
  const question = quizQuestions[quizIndex];
  document.getElementById("quizPrompt").textContent = question.prompt;
  document.getElementById("quizFeedback").textContent = "Select an answer to check your memory.";
  document.getElementById("openingQuizChoices").innerHTML = question.answers.map((answer) => `<button type="button" data-answer="${answer}">${answer}</button>`).join("");
}

document.getElementById("openingSearch").addEventListener("input", renderOpeningList);
document.getElementById("sideFilter").addEventListener("change", renderOpeningList);
document.getElementById("levelFilter").addEventListener("change", renderOpeningList);
document.getElementById("favoritesOnly").addEventListener("change", renderOpeningList);
document.getElementById("favoriteButton").addEventListener("click", setFavorite);
document.getElementById("previousMove").addEventListener("click", () => setPly(currentPly - 1));
document.getElementById("nextMove").addEventListener("click", () => setPly(currentPly + 1));
document.getElementById("playMoves").addEventListener("click", toggleAutoplay);
document.getElementById("flipBoard").addEventListener("click", () => {
  isFlipped = !isFlipped;
  if (importedPosition) renderBoard(importedPosition, null);
  else setPly(currentPly);
});
document.getElementById("randomOpening").addEventListener("click", () => {
  const choices = openings.filter((opening) => opening.id !== selectedOpening.id);
  selectOpening(choices[Math.floor(Math.random() * choices.length)]);
});
document.getElementById("copyFen").addEventListener("click", () => {
  const position = importedPosition || positionAt(currentPly).position;
  copyText(boardToFen(position), "FEN copied to clipboard.");
});
document.getElementById("exportPgn").addEventListener("click", exportPgn);
document.getElementById("loadFen").addEventListener("click", loadFen);
document.getElementById("fenInput").addEventListener("keydown", (event) => { if (event.key === "Enter") loadFen(); });
document.getElementById("studyFile").addEventListener("change", (event) => {
  importStudyLine(event.target.files[0]);
  event.target.value = "";
});
document.getElementById("exportStudyLine").addEventListener("click", exportStudyLine);
document.getElementById("revealFlashcard").addEventListener("click", () => {
  const answer = document.getElementById("flashcardAnswer");
  answer.hidden = !answer.hidden;
  document.getElementById("revealFlashcard").textContent = answer.hidden ? "Reveal answer" : "Hide answer";
});
document.getElementById("nextFlashcard").addEventListener("click", () => {
  flashcardIndex = (flashcardIndex + 1) % flashcards.length;
  document.getElementById("flashcardPrompt").textContent = flashcards[flashcardIndex][0];
  document.getElementById("flashcardAnswer").textContent = flashcards[flashcardIndex][1];
  document.getElementById("flashcardAnswer").hidden = true;
  document.getElementById("revealFlashcard").textContent = "Reveal answer";
});
document.getElementById("openingQuizChoices").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-answer]");
  if (!button) return;
  const correct = quizQuestions[quizIndex].correct;
  document.querySelectorAll("#openingQuizChoices button").forEach((choice) => {
    choice.disabled = true;
    if (choice.dataset.answer === correct) choice.classList.add("correct");
    else if (choice === button) choice.classList.add("incorrect");
  });
  document.getElementById("quizFeedback").textContent = button.dataset.answer === correct ? "Correct. Nice recall." : `Not quite. The answer is ${correct}.`;
});
document.getElementById("newQuestion").addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % quizQuestions.length;
  renderQuizQuestion();
});

document.getElementById("favoriteCount").textContent = savedFavorites.size;
document.getElementById("progressCount").innerHTML = `${visitedOpenings.size} <small>/ ${openings.length}</small>`;
storedStudyLines.forEach((line) => {
  try {
    const validated = validateStudyLine(line);
    if (!openings.some((opening) => opening.id === validated.id)) openings.push(validated);
  } catch {
    storedStudyLines = storedStudyLines.filter((stored) => stored && stored.id !== line?.id);
  }
});
localStorage.setItem("chessStudyLines", JSON.stringify(storedStudyLines));
renderOpeningList();
selectOpening(selectedOpening);
renderQuizQuestion();