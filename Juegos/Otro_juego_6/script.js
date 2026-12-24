const GRID_SIZE = 8;
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
const ROCK_COUNT = 8;

const BASE_WEIGHTS = {
  normal: 65,
  white: 34,
  orange: 10,
  blue: 5,
};

const LUCK_BONUS = 5;

const ROCK_VALUES = {
  normal: 1,
  white: 3,
  orange: 5,
  blue: 15,
};

const AREA_UPGRADE_COST = 150;
const BASE_VALUE_UPGRADE_COST = 200;
const MAX_VALUE_LEVEL = 3;
const BLUE_UPGRADE_COST = 1000;
const LUCK_UPGRADE_COST = 500;

const MACHINE_COST = 1000;
const MAX_MACHINES = 5;
const MACHINE_TICK_MS = 1200;

const gridEl = document.getElementById("grid");
const moneyEl = document.getElementById("money");
const statusHintEl = document.getElementById("statusHint");

const upgradesBtn = document.getElementById("upgradesBtn");
const closeUpgradesBtn = document.getElementById("closeUpgradesBtn");
const upgradesModal = document.getElementById("upgradesModal");

const machinesBtn = document.getElementById("machinesBtn");
const closeMachinesBtn = document.getElementById("closeMachinesBtn");
const machinesModal = document.getElementById("machinesModal");

const buyAreaBtn = document.getElementById("buyAreaBtn");
const areaStatusEl = document.getElementById("areaStatus");
const buyValueBtn = document.getElementById("buyValueBtn");
const valueLevelEl = document.getElementById("valueLevel");
const valueBonusEl = document.getElementById("valueBonus");
const buyBlueBtn = document.getElementById("buyBlueBtn");
const blueStatusEl = document.getElementById("blueStatus");
const buyLuckBtn = document.getElementById("buyLuckBtn");
const luckStatusEl = document.getElementById("luckStatus");

const machineCountEl = document.getElementById("machineCount");
const buyMachineBtn = document.getElementById("buyMachineBtn");

let money = 0;
let hasAreaUpgrade = false;
let valueLevel = 0;
let hasBlueRock = false;
let hasLuckUpgrade = false;
let placingMachine = false;

const rocks = new Map();
const machines = new Set();

function getValueUpgradeCost() {
  return BASE_VALUE_UPGRADE_COST * Math.pow(2, valueLevel);
}

function setHint(message = "") {
  statusHintEl.textContent = message;
  statusHintEl.classList.toggle("hidden", !message);
}

function get3x3Area(index) {
  const row = Math.floor(index / GRID_SIZE);
  const col = index % GRID_SIZE;
  const cells = [];

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
        cells.push(nr * GRID_SIZE + nc);
      }
    }
  }
  return cells;
}

function getMachineZoneSet() {
  const zone = new Set();
  for (const center of machines) {
    for (const cell of get3x3Area(center)) {
      zone.add(cell);
    }
  }
  return zone;
}

function updateHud() {
  moneyEl.textContent = money;

  areaStatusEl.textContent = hasAreaUpgrade ? "Activada" : "Desactivada";
  buyAreaBtn.disabled = hasAreaUpgrade || money < AREA_UPGRADE_COST;
  buyAreaBtn.textContent = hasAreaUpgrade ? "Comprada" : `Comprar ($${AREA_UPGRADE_COST})`;

  const isMaxValue = valueLevel >= MAX_VALUE_LEVEL;
  const nextValueCost = getValueUpgradeCost();
  valueLevelEl.textContent = valueLevel;
  valueBonusEl.textContent = valueLevel;
  buyValueBtn.disabled = isMaxValue || money < nextValueCost;
  buyValueBtn.textContent = isMaxValue ? "Máximo" : `Mejorar ($${nextValueCost})`;

  blueStatusEl.textContent = hasBlueRock ? "Activada" : "Desactivada";
  buyBlueBtn.disabled = hasBlueRock || money < BLUE_UPGRADE_COST;
  buyBlueBtn.textContent = hasBlueRock ? "Comprada" : `Comprar ($${BLUE_UPGRADE_COST})`;

  luckStatusEl.textContent = hasLuckUpgrade ? "Activada" : "Desactivada";
  buyLuckBtn.disabled = hasLuckUpgrade || money < LUCK_UPGRADE_COST;
  buyLuckBtn.textContent = hasLuckUpgrade ? "Comprada" : `Comprar ($${LUCK_UPGRADE_COST})`;

  const isMaxMachines = machines.size >= MAX_MACHINES;
  machineCountEl.textContent = machines.size;
  buyMachineBtn.disabled = isMaxMachines || placingMachine || money < MACHINE_COST;
  buyMachineBtn.textContent = isMaxMachines
    ? "Máximo (5/5)"
    : placingMachine
      ? "Elige casilla..."
      : `Comprar ($${MACHINE_COST})`;
}

function renderGrid() {
  const machineZone = getMachineZoneSet();
  gridEl.innerHTML = "";

  for (let i = 0; i < TOTAL_CELLS; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    cell.dataset.index = i;

    if (machineZone.has(i)) {
      cell.classList.add("machine-zone");
    }

    if (placingMachine && !machines.has(i)) {
      cell.classList.add("placing-mode");
    }

    if (machines.has(i)) {
      cell.classList.add("has-machine");
      const badge = document.createElement("span");
      badge.className = "machine-badge";
      badge.textContent = "M";
      cell.appendChild(badge);
    }

    if (rocks.has(i)) {
      const rockType = rocks.get(i);
      cell.classList.add("has-rock");

      const rock = document.createElement("span");
      rock.className = rockType === "normal" ? "rock" : `rock ${rockType}`;
      cell.appendChild(rock);
    }

    cell.addEventListener("click", () => handleCellClick(i));
    gridEl.appendChild(cell);
  }
}

function getRockType() {
  const bonus = hasLuckUpgrade ? LUCK_BONUS : 0;
  const pool = [
    { type: "normal", weight: BASE_WEIGHTS.normal },
    { type: "white", weight: BASE_WEIGHTS.white + bonus },
    { type: "orange", weight: BASE_WEIGHTS.orange + bonus },
  ];

  if (hasBlueRock) {
    pool.push({ type: "blue", weight: BASE_WEIGHTS.blue + bonus });
  }

  const totalWeight = pool.reduce((acc, item) => acc + item.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const item of pool) {
    roll -= item.weight;
    if (roll <= 0) return item.type;
  }
  return "normal";
}

function spawnRock(excluded = new Set()) {
  const available = [];
  for (let i = 0; i < TOTAL_CELLS; i++) {
    if (!rocks.has(i) && !excluded.has(i)) {
      available.push(i);
    }
  }
  if (available.length === 0) return;

  const randomIndex = available[Math.floor(Math.random() * available.length)];
  rocks.set(randomIndex, getRockType());
}

function initRocks() {
  rocks.clear();
  while (rocks.size < ROCK_COUNT) {
    spawnRock();
  }
}

function getTargets(index) {
  return hasAreaUpgrade ? get3x3Area(index) : [index];
}

function handleCellClick(index) {
  if (placingMachine) {
    if (machines.has(index) || machines.size >= MAX_MACHINES) return;
    machines.add(index);
    money -= MACHINE_COST;
    placingMachine = false;
    setHint("");
    updateHud();
    renderGrid();
    return;
  }

  if (!rocks.has(index)) return;

  const targets = getTargets(index);
  const collected = new Set();

  for (const target of targets) {
    if (!rocks.has(target)) continue;
    const rockType = rocks.get(target);
    const baseMoney = ROCK_VALUES[rockType] ?? 1;
    money += baseMoney + valueLevel;
    rocks.delete(target);
    collected.add(target);
  }

  while (rocks.size < ROCK_COUNT) {
    spawnRock(collected);
  }

  updateHud();
  renderGrid();
}

function runMachines() {
  if (machines.size === 0) return;

  const zone = getMachineZoneSet();
  const collected = new Set();
  let changed = false;

  for (const cellIndex of zone) {
    if (!rocks.has(cellIndex)) continue;
    const rockType = rocks.get(cellIndex);
    const baseMoney = ROCK_VALUES[rockType] ?? 1;
    money += baseMoney; // Sin mejoras (ni valor extra ni área del jugador)
    rocks.delete(cellIndex);
    collected.add(cellIndex);
    changed = true;
  }

  if (!changed) return;

  while (rocks.size < ROCK_COUNT) {
    spawnRock(collected);
  }

  updateHud();
  renderGrid();
}

upgradesBtn.addEventListener("click", () => {
  placingMachine = false;
  setHint("");
  upgradesModal.classList.remove("hidden");
  updateHud();
  renderGrid();
});

closeUpgradesBtn.addEventListener("click", () => {
  upgradesModal.classList.add("hidden");
});

upgradesModal.addEventListener("click", (e) => {
  if (e.target === upgradesModal) {
    upgradesModal.classList.add("hidden");
  }
});

machinesBtn.addEventListener("click", () => {
  machinesModal.classList.remove("hidden");
  updateHud();
});

closeMachinesBtn.addEventListener("click", () => {
  machinesModal.classList.add("hidden");
});

machinesModal.addEventListener("click", (e) => {
  if (e.target === machinesModal) {
    machinesModal.classList.add("hidden");
  }
});

buyAreaBtn.addEventListener("click", () => {
  if (hasAreaUpgrade || money < AREA_UPGRADE_COST) return;
  money -= AREA_UPGRADE_COST;
  hasAreaUpgrade = true;
  updateHud();
});

buyValueBtn.addEventListener("click", () => {
  if (valueLevel >= MAX_VALUE_LEVEL) return;
  const cost = getValueUpgradeCost();
  if (money < cost) return;
  money -= cost;
  valueLevel += 1;
  updateHud();
});

buyBlueBtn.addEventListener("click", () => {
  if (hasBlueRock || money < BLUE_UPGRADE_COST) return;
  money -= BLUE_UPGRADE_COST;
  hasBlueRock = true;
  updateHud();
});

buyLuckBtn.addEventListener("click", () => {
  if (hasLuckUpgrade || money < LUCK_UPGRADE_COST) return;
  money -= LUCK_UPGRADE_COST;
  hasLuckUpgrade = true;
  updateHud();
});

buyMachineBtn.addEventListener("click", () => {
  if (machines.size >= MAX_MACHINES || money < MACHINE_COST) return;
  placingMachine = true;
  machinesModal.classList.add("hidden");
  setHint("Modo colocación: hacé clic en una casilla para poner la máquina 3x3 (máx. 5).");
  updateHud();
  renderGrid();
});

initRocks();
updateHud();
renderGrid();
setInterval(runMachines, MACHINE_TICK_MS);