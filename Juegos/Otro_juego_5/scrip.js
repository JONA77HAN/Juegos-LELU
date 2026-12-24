const MAX_DISHES = 3;
const MAX_DISH_PRICE = 50;
const ADD_DISH_XP_COST = 3000;
const INITIAL_BUDGET = 3000;
const PREP_TIME_SECONDS = 10;
const FAST_TIP_WINDOW_SECONDS = 5;
const BASE_FAST_TIP_RATE = 0.3;
const UPGRADED_FAST_TIP_RATE = 0.5;
const EXTRA_PATIENCE_SECONDS = 15;
const MACHINE_DISCOUNT_RATE = 0.25;
const MARKETING_BONUS_CHANCE = 0.5;
const MARKETING_EXTRA_CUSTOMERS = 5;
const XP_PRICE_MULTIPLIER = 2;
const BELT_BASE_MOVE_INTERVAL = 0.35;
const MIN_PREP_TIME_SECONDS = 1;
const TILE_SIZE = 28;
const GRID_COLS = 60;
const GRID_ROWS = 18;
const MAX_OUTSIDE_QUEUE = 10;
const BASE_HOTBAR_SLOTS = 9;
const EXPANDED_HOTBAR_SLOTS = 16;

const EMPLOYEE_EMOJIS = ["🧑‍🍳", "🧑‍💼", "🦸", "🤖", "🐱", "🐼"];
const EMPLOYEE_HIRE_COST_MONEY = 3000;
const EMPLOYEE_LEVEL_CONFIG = {
  1: { errorRate: 0.3, upgradeCostXp: 1000 },
  2: { errorRate: 0.25, upgradeCostXp: 1000 },
  3: { errorRate: 0.1, upgradeCostXp: 1000 },
  4: { errorRate: 0.05, upgradeCostXp: 1000 },
  5: { errorRate: 0.0, upgradeCostXp: null }
};
const EMPLOYEE_SERVICE_INTERVAL = 2.4;

const TUTORIAL_STEPS = [
  {
    badge: "PASO 1 / 5 · MENÚ INICIAL",
    title: "ARMÁ TU MENÚ: TORTA, PANCHO Y RAMEN",
    body: "Elegí hasta 3 platos (máx. $50 cada uno) y poneles precio antes de abrir tu fábrica.",
    bullets: [
      "🍰 Torta: necesita Harina + Azúcar.",
      "🌭 Pancho: Harina + Masa pasan por el Mezclador para hacer Masa de Pan, luego al Fundidor para Pan, y se junta con Salchicha Cocida.",
      "🍜 Ramen: Fideos (se cocinan en Fundidor) + Caldo."
    ]
  },
  {
    badge: "PASO 2 / 5 · LAS 5 MÁQUINAS",
    title: "CÓMO USAR LAS 5 MÁQUINAS Y FUENTES",
    body: "Colocá Fuentes de los ingredientes de tu menú y conectalas hacia la zona verde de RECEPCIÓN.",
    bullets: [
      "🛤️ Cinta (1x1): mueve ingredientes y platos terminados. Rotá con R.",
      "🔀 Divisor (1x2): reparte entre cintas o fuentes cercanas.",
      "🌀 Mezclador (2x2): combina Masa + Harina en Masa de Pan.",
      "🔥 Fundidor (2x2): cocina ingredientes crudos (carne, masa de pan, fideos, salchicha, etc.).",
      "👨‍🍳 Preparador (3x3): junta los ingredientes listos y arma el plato hacia Recepción."
    ]
  },
  {
    badge: "PASO 3 / 5 · ATENDER CLIENTES",
    title: "SALIR AFUERA Y SERVIR PEDIDOS",
    body: "Cuando los platos llegan a Recepción, pasan a tu barra rápida.",
    bullets: [
      "Entrá a AFUERA y tocá ABRIR RESTAURANTE para recibir hasta 10 clientes.",
      "Hacé CLIC en el plato de la barra rápida que coincida con el pedido del cliente.",
      "Usá la RUEDA del mouse (clic central) sobre un plato para descartarlo si te sobra.",
      "Si servís en menos de 5 segundos, cobrás propina extra."
    ]
  },
  {
    badge: "PASO 4 / 5 · MEJORAS CON XP",
    title: "GANÁ XP Y COMPRÁ MEJORAS",
    body: "Cada plato servido te da 2x su precio en XP para mejorar tu fábrica o sumar platos en MENU.",
    bullets: [
      "Bandeja 8x2 (1,500 XP): sube la bandeja de 9 a 16 espacios.",
      "Propina express (2,000 XP) y Paciencia extra (2,500 XP): más propina y más espera.",
      "Marketing (3,500 XP): al atender al último cliente, 50% de prob. de que vengan 5 más.",
      "Inversor de fábrica (4,000 XP) y Doble preparador (5,000 XP): máquinas más baratas y 2 platos por tanda."
    ]
  },
  {
    badge: "PASO 5 / 5 · LISTO PARA ARRANCAR",
    title: "PROBÁ CON TORTA, PANCHO Y RAMEN",
    body: "Podés cargar ahora mismo Torta, Pancho y Ramen en el editor o cerrar y armar tu propio menú.",
    bullets: [
      "Tocá 'CARGAR TORTA, PANCHO Y RAMEN' para seleccionar esos 3 platos con precios sugeridos.",
      "Recordá que podés ver las recetas en cualquier momento con RECETAS (I)."
    ]
  }
];

const UPGRADES_CATALOG = [
  {
    id: "cinta-veloz",
    name: "Cinta veloz",
    costXp: 500,
    description: "Hace un 30% más rápidas a las cintas."
  },
  {
    id: "preparador-aspirante",
    name: "Preparador aspirante",
    costXp: 1000,
    description: "Tus preparadores preparan 2 segundos más rápido."
  },
  {
    id: "bandeja-8x2",
    name: "Bandeja 8x2",
    costXp: 1500,
    description: "Amplía la bandeja de 9x1 (9 slots) a 8x2 (16 slots)."
  },
  {
    id: "propina-express",
    name: "Propina express",
    costXp: 2000,
    description: "Sube la propina rápida (<5s) del 30% al 50%."
  },
  {
    id: "paciencia-extra",
    name: "Paciencia extra",
    costXp: 2500,
    description: "Los clientes esperan 15 segundos más antes de irse."
  },
  {
    id: "preparador-maestro",
    name: "Preparador maestro",
    costXp: 3000,
    description: "Tus preparadores preparan 5 segundos más rápido."
  },
  {
    id: "marketing",
    name: "Marketing",
    costXp: 3500,
    description: "Al atender al último cliente, hay 50% de probabilidad de que vengan 5 más."
  },
  {
    id: "inversor-fabrica",
    name: "Inversor de fábrica",
    costXp: 4000,
    description: "Reduce un 25% el costo en dinero de las máquinas."
  },
  {
    id: "doble-preparador",
    name: "Doble preparador",
    costXp: 5000,
    description: "Genera 2 platillos en lugar de uno."
  }
];

const MACHINE_COSTS = {
  belt: 5,
  splitter: 80,
  mixer: 100,
  oven: 120,
  prep: 150,
  source: 0
};

const COOKED_RECIPES = {
  "Carne": { name: "Carne Cocida", icon: "🍖" },
  "Pollo": { name: "Pollo Cocido", icon: "🍗" },
  "Cerdo": { name: "Cerdo Cocido", icon: "🥓" },
  "Camarón": { name: "Camarón Cocido", icon: "🍤" },
  "Pescado": { name: "Pescado Cocido", icon: "🐟" },
  "Masa de Pan": { name: "Pan", icon: "🍞" },
  "Fideos": { name: "Fideos Cocidos", icon: "🍜" },
  "Salchicha": { name: "Salchicha Cocida", icon: "🌭" },
  "Papa": { name: "Papa Cocida", icon: "🥔" },
  "Alga": { name: "Alga Cocida", icon: "🌿" },
  "Huevo": { name: "Huevo Cocido", icon: "🥚" }
};

const RAW_NEEDS_COOKING = new Set(Object.keys(COOKED_RECIPES));

const INGREDIENT_EMOJIS = {
  "Harina": "🌾",
  "Masa": "🥖",
  "Masa de Pan": "🥯",
  "Pan": "🍞",
  "Carne": "🥩",
  "Carne Cocida": "🍖",
  "Queso": "🧀",
  "Fideos": "🍜",
  "Fideos Cocidos": "🍜",
  "Caldo": "🍲",
  "Tortilla": "🌮",
  "Arroz": "🍚",
  "Pescado": "🐟",
  "Pescado Cocido": "🐟",
  "Azúcar": "🍬",
  "Relleno": "🥟",
  "Pan Rallado": "🥖",
  "Papa": "🥔",
  "Papa Cocida": "🥔",
  "Aceite": "🫗",
  "Chorizo": "🌭",
  "Salchicha": "🌭",
  "Salchicha Cocida": "🌭",
  "Leña": "🌲",
  "Pollo": "🍗",
  "Pollo Cocido": "🍗",
  "Salsa": "🍅",
  "Pasta": "🍝",
  "Mariscos": "🐚",
  "Especias": "🌶️",
  "Huevo": "🥚",
  "Huevo Cocido": "🥚",
  "Alga": "🌿",
  "Alga Cocida": "🌿",
  "Cerdo": "🥓",
  "Cerdo Cocido": "🥓",
  "Camarón": "🦐",
  "Camarón Cocido": "🍤",
  "Ajo": "🧄",
  "Limón": "🍋",
  "Frijol": "🫘",
  "Totopos": "🌽",
  "Lechuga": "🥬",
  "Tomate": "🍅",
  "Verduras": "🥦",
  "Jamón": "🍖",
  "Manteca": "🧈",
  "Miel": "🍯",
  "Glaseado": "🧁",
  "Chocolate": "🍫",
  "Leche": "🥛",
  "Crema": "🍦",
  "Cacao": "🤎",
  "Granos": "☕",
  "Agua": "💧",
  "Hojas": "🍃",
  "Fruta": "🍓",
  "Jarabe": "🥤"
};

function isRawUncooked(name) {
  return RAW_NEEDS_COOKING.has(name);
}

function getIngredientEmoji(name) {
  return COOKED_RECIPES[name]?.icon || INGREDIENT_EMOJIS[name] || "🧂";
}

const MENU_ITEMS = [
  { id: "hamburguesa", name: "Hamburguesa", icon: "🍔", ingredients: ["Harina", "Masa", "Carne"], description: "Clásica hamburguesa con pan horneado y carne cocida." },
  { id: "pizza", name: "Pizza", icon: "🍕", ingredients: ["Masa", "Queso"], description: "Porción de pizza con masa y queso fundido." },
  { id: "ramen", name: "Ramen", icon: "🍜", ingredients: ["Fideos", "Caldo"], description: "Sopa oriental con fideos cocidos y caldo caliente." },
  { id: "tacos", name: "Tacos", icon: "🌮", ingredients: ["Tortilla", "Carne"], description: "Tortilla rellena con carne bien cocida." },
  { id: "sushi", name: "Sushi", icon: "🍣", ingredients: ["Arroz", "Pescado"], description: "Bocado de arroz con pescado cocido." },
  { id: "torta", name: "Torta", icon: "🍰", ingredients: ["Harina", "Azúcar"], description: "Porción dulce preparada con harina y azúcar." },
  { id: "empanadas", name: "Empanadas", icon: "🥟", ingredients: ["Masa", "Relleno"], description: "Masa doblada con relleno sabroso." },
  { id: "milanesa", name: "Milanesa", icon: "🥩", ingredients: ["Carne", "Pan Rallado"], description: "Carne cocida acompañada de pan rallado." },
  { id: "papas-fritas", name: "Papas Fritas", icon: "🍟", ingredients: ["Papa", "Aceite"], description: "Papas cocidas listas para acompañar con aceite." },
  { id: "choripan", name: "Choripán", icon: "🌭", ingredients: ["Harina", "Masa", "Chorizo"], description: "Sándwich con pan horneado y chorizo." },
  { id: "pancho", name: "Pancho", icon: "🌭", ingredients: ["Harina", "Masa", "Salchicha"], description: "Pan horneado con salchicha cocida." },
  { id: "asado", name: "Asado", icon: "🍖", ingredients: ["Carne", "Leña"], description: "Carne cocida a la leña con sabor ahumado." },
  { id: "pollo-frito", name: "Pollo Frito", icon: "🍗", ingredients: ["Pollo", "Harina"], description: "Pollo cocido con toque de harina." },
  { id: "pasta", name: "Pasta", icon: "🍝", ingredients: ["Fideos", "Salsa"], description: "Fideos cocidos servidos con salsa." },
  { id: "lasana", name: "Lasaña", icon: "🧀", ingredients: ["Pasta", "Queso"], description: "Capas de pasta gratinadas con queso." },
  { id: "paella", name: "Paella", icon: "🥘", ingredients: ["Arroz", "Mariscos"], description: "Arroz tradicional combinado con mariscos." },
  { id: "curry", name: "Curry", icon: "🍛", ingredients: ["Arroz", "Especias"], description: "Arroz perfumado con especias." },
  { id: "arroz-frito", name: "Arroz Frito", icon: "🍚", ingredients: ["Arroz", "Huevo"], description: "Arroz salteado con huevo cocido." },
  { id: "onigiri", name: "Onigiri", icon: "🍙", ingredients: ["Arroz", "Alga"], description: "Bola de arroz envuelta en alga cocida." },
  { id: "gyoza", name: "Gyoza", icon: "🥟", ingredients: ["Masa", "Cerdo"], description: "Empanadilla con masa y cerdo cocido." },
  { id: "tempura", name: "Tempura", icon: "🍤", ingredients: ["Camarón", "Harina"], description: "Camarón cocido con rebozado ligero de harina." },
  { id: "camarones", name: "Camarones", icon: "🦐", ingredients: ["Camarón", "Ajo"], description: "Camarones cocidos al ajillo." },
  { id: "pescado", name: "Pescado", icon: "🐟", ingredients: ["Pescado", "Limón"], description: "Filete de pescado cocido con un toque de limón." },
  { id: "ceviche", name: "Ceviche", icon: "🍋", ingredients: ["Pescado", "Limón"], description: "Pescado cocido marinado con limón fresco." },
  { id: "burrito", name: "Burrito", icon: "🌯", ingredients: ["Tortilla", "Frijol"], description: "Tortilla enrollada con frijoles." },
  { id: "nachos", name: "Nachos", icon: "🧀", ingredients: ["Totopos", "Queso"], description: "Totopos crujientes cubiertos con queso." },
  { id: "quesadilla", name: "Quesadilla", icon: "🥟", ingredients: ["Tortilla", "Queso"], description: "Tortilla doblada con queso derretido." },
  { id: "ensalada", name: "Ensalada", icon: "🥗", ingredients: ["Lechuga", "Tomate"], description: "Fresca combinación de lechuga y tomate." },
  { id: "sopa", name: "Sopa", icon: "🍲", ingredients: ["Caldo", "Verduras"], description: "Caldo reconfortante con verduras." },
  { id: "sandwich", name: "Sándwich", icon: "🥪", ingredients: ["Harina", "Masa", "Jamón"], description: "Sándwich con pan horneado y jamón." },
  { id: "croissant", name: "Croissant", icon: "🥐", ingredients: ["Masa", "Manteca"], description: "Hojaldre tierno con masa y manteca." },
  { id: "medialuna", name: "Medialuna", icon: "🥖", ingredients: ["Harina", "Manteca"], description: "Clásica medialuna con harina y manteca." },
  { id: "panqueques", name: "Panqueques", icon: "🥞", ingredients: ["Harina", "Huevo"], description: "Panqueques hechos con harina y huevo cocido." },
  { id: "waffles", name: "Waffles", icon: "🧇", ingredients: ["Masa", "Miel"], description: "Waffle con masa y un hilo de miel." },
  { id: "dona", name: "Dona", icon: "🍩", ingredients: ["Masa", "Glaseado"], description: "Dona dulce con masa y glaseado." },
  { id: "galletitas", name: "Galletitas", icon: "🍪", ingredients: ["Harina", "Chocolate"], description: "Galletitas crocantes con harina y chocolate." },
  { id: "helado", name: "Helado", icon: "🍨", ingredients: ["Leche", "Crema"], description: "Postre frío cremoso de leche y crema." },
  { id: "flan", name: "Flan", icon: "🍮", ingredients: ["Leche", "Huevo"], description: "Flan suave preparado con leche y huevo cocido." },
  { id: "chocolate", name: "Chocolate", icon: "🍫", ingredients: ["Cacao", "Leche"], description: "Bebida o tableta dulce de cacao y leche." },
  { id: "cafe", name: "Café", icon: "☕", ingredients: ["Granos", "Agua"], description: "Café caliente hecho con granos y agua." },
  { id: "te", name: "Té", icon: "🍵", ingredients: ["Hojas", "Agua"], description: "Infusión aromática con hojas y agua." },
  { id: "jugo", name: "Jugo", icon: "🧃", ingredients: ["Fruta", "Agua"], description: "Jugo refrescante de fruta y agua." },
  { id: "limonada", name: "Limonada", icon: "🍋", ingredients: ["Limón", "Agua"], description: "Limonada fresca con limón y agua." },
  { id: "gaseosa", name: "Gaseosa", icon: "🥤", ingredients: ["Jarabe", "Agua"], description: "Bebida burbujeante con jarabe y agua." }
];

const DIRECTIONS = [
  { dx: 1, dy: 0, symbol: "→" },
  { dx: 0, dy: 1, symbol: "↓" },
  { dx: -1, dy: 0, symbol: "←" },
  { dx: 0, dy: -1, symbol: "↑" }
];

const CUSTOMER_EMOJIS = ["🧑", "👩", "🧔", "👱", "🧓", "🧕", "🧑‍🦱", "🧑‍🦰"];

const state = {
  restaurantName: "",
  selectedItems: new Map(),
  tutorialStep: 0,
  draftEmployeeEmoji: EMPLOYEE_EMOJIS[0]
};

const setupScreenEl = document.getElementById("setup-screen");
const formEl = document.getElementById("setup-form");
const nameInputEl = document.getElementById("restaurant-name");
const menuGridEl = document.getElementById("menu-grid");
const selectedCountEl = document.getElementById("selected-count");
const errorMsgEl = document.getElementById("error-msg");
const tutorialBtnEl = document.getElementById("tutorial-btn");
const tutorialModalEl = document.getElementById("tutorial-modal");
const closeTutorialBtnEl = document.getElementById("close-tutorial-btn");
const tutorialContentEl = document.getElementById("tutorial-content");
const tutorialPrevBtnEl = document.getElementById("tutorial-prev-btn");
const tutorialNextBtnEl = document.getElementById("tutorial-next-btn");
const tutorialLoadSampleBtnEl = document.getElementById("tutorial-load-sample-btn");
const summaryPanelEl = document.getElementById("summary-panel");
const summaryNameEl = document.getElementById("summary-name");
const summaryMenuEl = document.getElementById("summary-menu");
const editBtnEl = document.getElementById("edit-btn");
const startRestaurantBtnEl = document.getElementById("start-restaurant-btn");

const factoryScreenEl = document.getElementById("factory-screen");
const factoryWorkspaceEl = document.getElementById("factory-workspace");
const outsidePlaneEl = document.getElementById("outside-plane");
const outsideHeadingEl = document.getElementById("outside-heading");
const toggleOpenBtnEl = document.getElementById("toggle-open-btn");
const frontCustomerCardEl = document.getElementById("front-customer-card");
const outsideQueueListEl = document.getElementById("outside-queue-list");
const dishHotbarEl = document.getElementById("dish-hotbar");
const hotbarCounterEl = document.getElementById("hotbar-counter");
const factoryTrayCountEl = document.getElementById("factory-tray-count");
const factoryDoorStatusEl = document.getElementById("factory-door-status");
const outsideFeedbackEl = document.getElementById("outside-feedback");
const switchRegisterArrowBtnEl = document.getElementById("switch-register-arrow-btn");
const employeesModalBtnEl = document.getElementById("employees-modal-btn");
const employeesModalEl = document.getElementById("employees-modal");
const closeEmployeesBtnEl = document.getElementById("close-employees-btn");
const employeesBodyEl = document.getElementById("employees-body");

const factoryRestNameEl = document.getElementById("factory-rest-name");
const factoryMoneyEl = document.getElementById("factory-money");
const factoryXpEl = document.getElementById("factory-xp");
const factoryServedEl = document.getElementById("factory-served");
const factorySourceCountEl = document.getElementById("factory-source-count");
const rotateBtnEl = document.getElementById("rotate-btn");
const rotateArrowEl = document.getElementById("rotate-arrow");
const outsideBtnEl = document.getElementById("outside-btn");
const upgradesBtnEl = document.getElementById("upgrades-btn");
const upgradesModalEl = document.getElementById("upgrades-modal");
const closeUpgradesBtnEl = document.getElementById("close-upgrades-btn");
const upgradesListEl = document.getElementById("upgrades-list");
const menuModalBtnEl = document.getElementById("menu-modal-btn");
const menuModalEl = document.getElementById("menu-modal");
const closeMenuBtnEl = document.getElementById("close-menu-btn");
const activeMenuListEl = document.getElementById("active-menu-list");
const addDishFormEl = document.getElementById("add-dish-form");
const addDishSelectEl = document.getElementById("add-dish-select");
const addDishPriceEl = document.getElementById("add-dish-price");
const addDishBtnEl = document.getElementById("add-dish-btn");
const addDishErrorEl = document.getElementById("add-dish-error");
const toolBuildBtnEl = document.getElementById("tool-build-btn");
const toolEraseBtnEl = document.getElementById("tool-erase-btn");
const recipesInfoBtnEl = document.getElementById("recipes-info-btn");
const recipesModalEl = document.getElementById("recipes-modal");
const closeRecipesBtnEl = document.getElementById("close-recipes-btn");
const recipesListEl = document.getElementById("recipes-list");
const sourcesListEl = document.getElementById("sources-list");
const factoryStatusEl = document.getElementById("factory-status");
const canvasEl = document.getElementById("factory-canvas");
const ctx = canvasEl.getContext("2d");

const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
canvasEl.width = GRID_COLS * TILE_SIZE * dpr;
canvasEl.height = GRID_ROWS * TILE_SIZE * dpr;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
ctx.imageSmoothingEnabled = false;

const receptionZone = {
  col: GRID_COLS - 8,
  row: GRID_ROWS - 5,
  w: 8,
  h: 5
};

const factoryState = {
  grid: Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null)),
  entities: [],
  itemsOnBelts: [],
  register1Tray: [],
  register2Tray: [],
  outsideOpen: false,
  restaurantOpen: false,
  activeRegister: 1,
  outsideQueue: [],
  secondRegisterQueue: [],
  employee: {
    hired: false,
    name: "",
    emoji: EMPLOYEE_EMOJIS[0],
    level: 1,
    workTimer: 0
  },
  nextCustomerId: 1,
  money: INITIAL_BUDGET,
  xp: 0,
  upgrades: {
    "cinta-veloz": false,
    "preparador-aspirante": false,
    "bandeja-8x2": false,
    "propina-express": false,
    "paciencia-extra": false,
    "preparador-maestro": false,
    "marketing": false,
    "inversor-fabrica": false,
    "doble-preparador": false
  },
  servedCount: 0,
  selectedTool: "build",
  selectedKind: "belt",
  selectedIngredient: null,
  rotation: 0,
  hoverCell: null,
  isPointerDown: false,
  spawnTimer: 0,
  moveTimer: 0,
  nextEntityId: 1
};

function getTrayForRegister(regNum = factoryState.activeRegister) {
  return regNum === 2 ? factoryState.register2Tray : factoryState.register1Tray;
}

function getEmployeeErrorRate(level = factoryState.employee.level) {
  return EMPLOYEE_LEVEL_CONFIG[level]?.errorRate ?? 0;
}

function getEmployeeUpgradeCost(level = factoryState.employee.level) {
  return EMPLOYEE_LEVEL_CONFIG[level]?.upgradeCostXp ?? null;
}

function getCurrentQueue() {
  return factoryState.activeRegister === 2
    ? factoryState.secondRegisterQueue
    : factoryState.outsideQueue;
}

function setCurrentQueue(newQueue) {
  if (factoryState.activeRegister === 2) {
    factoryState.secondRegisterQueue = newQueue;
  } else {
    factoryState.outsideQueue = newQueue;
  }
}

function syncRegisterArrowUI() {
  if (!switchRegisterArrowBtnEl) return;
  if (!factoryState.employee.hired) {
    switchRegisterArrowBtnEl.classList.add("hidden");
    return;
  }
  switchRegisterArrowBtnEl.classList.remove("hidden");
  if (factoryState.activeRegister === 1) {
    switchRegisterArrowBtnEl.textContent = `→ CAJA 2 (${factoryState.employee.emoji})`;
  } else {
    switchRegisterArrowBtnEl.textContent = "← CAJA 1";
  }
}

function renderEmployeesModal() {
  if (!employeesBodyEl) return;
  const emp = factoryState.employee;

  if (!emp.hired) {
    const emojiButtonsHtml = EMPLOYEE_EMOJIS.map(
      (emo) => `
        <button
          type="button"
          class="emoji-choice-btn${state.draftEmployeeEmoji === emo ? " active" : ""}"
          data-emp-emoji="${emo}"
          aria-label="Elegir emoji ${emo}"
        >${emo}</button>
      `
    ).join("");

    const canHire = factoryState.money >= EMPLOYEE_HIRE_COST_MONEY;

    employeesBodyEl.innerHTML = `
      <form id="hire-employee-form" class="employee-form">
        <label class="pixel-label">ELEGÍ EL EMOJI DEL EMPLEADO</label>
        <div class="employee-emoji-picker">${emojiButtonsHtml}</div>
        <label for="employee-name-input" class="pixel-label">NOMBRE DEL EMPLEADO</label>
        <input
          type="text"
          id="employee-name-input"
          class="pixel-input"
          maxlength="24"
          placeholder="Ej: Lucas"
          value="${emp.name || ""}"
          autocomplete="off"
        />
        <button type="submit" class="pixel-btn" ${canHire ? "" : "disabled"}>
          ${
            canHire
              ? `CONTRATAR ($${EMPLOYEE_HIRE_COST_MONEY}) Y ABRIR CAJA 2`
              : `NECESITÁS $${EMPLOYEE_HIRE_COST_MONEY} (TENÉS $${factoryState.money})`
          }
        </button>
        <p id="employee-form-error" class="pixel-error" role="alert"></p>
      </form>
    `;

    employeesBodyEl.querySelectorAll(".emoji-choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.draftEmployeeEmoji = btn.dataset.empEmoji;
        renderEmployeesModal();
      });
    });

    const hireForm = document.getElementById("hire-employee-form");
    const nameInput = document.getElementById("employee-name-input");
    const errEl = document.getElementById("employee-form-error");

    hireForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (factoryState.money < EMPLOYEE_HIRE_COST_MONEY) {
        if (errEl) {
          errEl.textContent = `Necesitás $${EMPLOYEE_HIRE_COST_MONEY} para contratar un empleado.`;
        }
        return;
      }

      const cleanName = (nameInput?.value || "").trim();
      if (!cleanName) {
        if (errEl) errEl.textContent = "Ingresá un nombre para tu empleado.";
        nameInput?.focus();
        return;
      }

      factoryState.money -= EMPLOYEE_HIRE_COST_MONEY;
      syncMoneyUI();

      emp.hired = true;
      emp.name = cleanName;
      emp.emoji = state.draftEmployeeEmoji;
      emp.level = 1;
      emp.workTimer = 0;

      if (factoryState.restaurantOpen && factoryState.secondRegisterQueue.length === 0) {
        for (let i = 0; i < MAX_OUTSIDE_QUEUE; i++) {
          const customer = createOutsideCustomer();
          if (customer) factoryState.secondRegisterQueue.push(customer);
        }
      }

      syncRegisterArrowUI();
      syncTrayUI();
      renderEmployeesModal();
      if (factoryState.outsideOpen) {
        renderOutsideUI();
      }
      outsideFeedbackEl.textContent = `Contrataste a ${emp.emoji} ${emp.name} por $${EMPLOYEE_HIRE_COST_MONEY} (Nv.1 · 30% error). Cada caja recibe su propia copia de los platos.`;
    });
    return;
  }

  const errorPct = Math.round(getEmployeeErrorRate(emp.level) * 100);
  const nextCost = getEmployeeUpgradeCost(emp.level);
  const isMaxLevel = emp.level >= 5 || nextCost === null;
  const canUpgrade = !isMaxLevel && factoryState.xp >= nextCost;

  employeesBodyEl.innerHTML = `
    <div class="employee-card">
      <div class="employee-header-row">
        <span>${emp.emoji} ${emp.name}</span>
        <span>NIVEL ${emp.level}/5</span>
      </div>
      <p class="employee-meta">
        Probabilidad de error: <strong>${errorPct}%</strong> · Caja asignada: <strong>CAJA 2</strong> (bandeja propia)
      </p>
      <p class="employee-meta">
        Escala de niveles: Nv.1 (30%) → Nv.2 (25%) → Nv.3 (10%) → Nv.4 (5%) → Nv.5 (0%) · 1,000 XP por nivel.
      </p>
      <button
        type="button"
        id="upgrade-employee-btn"
        class="upgrade-buy-btn"
        ${isMaxLevel || !canUpgrade ? "disabled" : ""}
      >
        ${
          isMaxLevel
            ? "NIVEL MÁXIMO (0% ERROR)"
            : canUpgrade
              ? `SUBIR A NIVEL ${emp.level + 1} (${nextCost} XP)`
              : `NECESITÁS ${nextCost} XP (TENÉS ${factoryState.xp})`
        }
      </button>
    </div>
  `;

  const upgradeBtn = document.getElementById("upgrade-employee-btn");
  upgradeBtn?.addEventListener("click", () => {
    if (isMaxLevel || factoryState.xp < nextCost) return;
    factoryState.xp -= nextCost;
    emp.level += 1;
    syncXpUI();
    renderEmployeesModal();
    if (factoryState.outsideOpen) {
      renderOutsideUI();
    }
    outsideFeedbackEl.textContent = `${emp.emoji} ${emp.name} subió a Nivel ${emp.level} (${Math.round(getEmployeeErrorRate(emp.level) * 100)}% error).`;
  });
}

function openEmployeesModal() {
  if (!employeesModalEl) return;
  renderEmployeesModal();
  employeesModalEl.classList.remove("hidden");
}

function closeEmployeesModal() {
  if (!employeesModalEl) return;
  employeesModalEl.classList.add("hidden");
}

function renderTutorialModal() {
  if (!tutorialContentEl) return;
  const step = TUTORIAL_STEPS[state.tutorialStep] || TUTORIAL_STEPS[0];
  const bulletsHtml = step.bullets.map((b) => `<li>${b}</li>`).join("");

  tutorialContentEl.innerHTML = `
    <span class="tutorial-step-badge">${step.badge}</span>
    <div class="tutorial-box">
      <h3>${step.title}</h3>
      <p>${step.body}</p>
      <ul class="tutorial-list">${bulletsHtml}</ul>
    </div>
  `;

  if (tutorialPrevBtnEl) {
    tutorialPrevBtnEl.disabled = state.tutorialStep === 0;
  }
  if (tutorialNextBtnEl) {
    tutorialNextBtnEl.textContent =
      state.tutorialStep >= TUTORIAL_STEPS.length - 1 ? "FINALIZAR" : "SIGUIENTE";
  }
}

function openTutorialModal(startStep = 0) {
  if (!tutorialModalEl) return;
  state.tutorialStep = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, startStep));
  renderTutorialModal();
  tutorialModalEl.classList.remove("hidden");
}

function closeTutorialModal() {
  if (!tutorialModalEl) return;
  tutorialModalEl.classList.add("hidden");
}

function loadTutorialSampleMenu() {
  state.selectedItems.clear();
  state.selectedItems.set("torta", 25);
  state.selectedItems.set("pancho", 30);
  state.selectedItems.set("ramen", 45);
  if (nameInputEl && !nameInputEl.value.trim()) {
    nameInputEl.value = "Restaurante Tutorial";
  }
  errorMsgEl.textContent = "";
  updateCounter();
  renderMenu();
  closeTutorialModal();
}

function hasUpgrade(id) {
  return Boolean(factoryState.upgrades[id]);
}

function getHotbarSlotsLimit() {
  return hasUpgrade("bandeja-8x2") ? EXPANDED_HOTBAR_SLOTS : BASE_HOTBAR_SLOTS;
}

function getFastTipRate() {
  return hasUpgrade("propina-express") ? UPGRADED_FAST_TIP_RATE : BASE_FAST_TIP_RATE;
}

function getBeltMoveInterval() {
  return hasUpgrade("cinta-veloz")
    ? BELT_BASE_MOVE_INTERVAL * 0.7
    : BELT_BASE_MOVE_INTERVAL;
}

function getPrepDurationSeconds() {
  let seconds = PREP_TIME_SECONDS;
  if (hasUpgrade("preparador-aspirante")) seconds -= 2;
  if (hasUpgrade("preparador-maestro")) seconds -= 5;
  return Math.max(MIN_PREP_TIME_SECONDS, seconds);
}

function getPrepOutputCount() {
  return hasUpgrade("doble-preparador") ? 2 : 1;
}

function getMachineCost(kind) {
  const base = MACHINE_COSTS[kind] ?? 0;
  if (base === 0) return 0;
  return hasUpgrade("inversor-fabrica")
    ? Math.max(1, Math.round(base * (1 - MACHINE_DISCOUNT_RATE)))
    : base;
}

function syncMachineSidebarCosts() {
  document.querySelectorAll(".machine-btn").forEach((btn) => {
    const kind = btn.dataset.machine;
    const costEl = btn.querySelector(".machine-cost");
    if (kind && costEl) {
      costEl.textContent = `$${getMachineCost(kind)}`;
    }
  });
}

function syncXpUI() {
  if (factoryXpEl) {
    factoryXpEl.textContent = `XP: ${factoryState.xp}`;
  }
}

function renderMenuModal() {
  if (!activeMenuListEl || !addDishSelectEl || !addDishBtnEl) return;

  const chosen = getChosenDishes();
  activeMenuListEl.innerHTML = "";

  chosen.forEach((dish) => {
    const li = document.createElement("li");
    li.className = "active-menu-item";
    li.innerHTML = `
      <span>${dish.icon} ${dish.name}</span>
      <span>$${dish.price}</span>
    `;
    activeMenuListEl.appendChild(li);
  });

  const remainingItems = MENU_ITEMS.filter((item) => !state.selectedItems.has(item.id));
  addDishSelectEl.innerHTML = "";

  if (remainingItems.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Todos los platillos ya están en tu menú";
    addDishSelectEl.appendChild(opt);
    addDishSelectEl.disabled = true;
    addDishPriceEl.disabled = true;
    addDishBtnEl.disabled = true;
    return;
  }

  remainingItems.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = `${item.icon} ${item.name}`;
    addDishSelectEl.appendChild(opt);
  });

  addDishSelectEl.disabled = false;
  addDishPriceEl.disabled = false;
  addDishBtnEl.disabled = factoryState.xp < ADD_DISH_XP_COST;
}

function openMenuModal() {
  if (!menuModalEl) return;
  if (addDishErrorEl) addDishErrorEl.textContent = "";
  renderMenuModal();
  menuModalEl.classList.remove("hidden");
}

function closeMenuModal() {
  if (!menuModalEl) return;
  menuModalEl.classList.add("hidden");
}

function renderUpgradesModal() {
  if (!upgradesListEl) return;
  upgradesListEl.innerHTML = "";

  UPGRADES_CATALOG.forEach((upg) => {
    const owned = hasUpgrade(upg.id);
    const canAfford = !owned && factoryState.xp >= upg.costXp;

    const card = document.createElement("div");
    card.className = `upgrade-item${owned ? " owned" : ""}`;
    card.innerHTML = `
      <div class="upgrade-top">
        <span>${upg.name}</span>
        <span>${owned ? "ADQUIRIDA" : `${upg.costXp} XP`}</span>
      </div>
      <p class="upgrade-desc">${upg.description}</p>
      <button type="button" class="upgrade-buy-btn" ${owned || !canAfford ? "disabled" : ""}>
        ${owned ? "Comprada" : canAfford ? "Mejorar" : "XP insuficiente"}
      </button>
    `;

    const buyBtn = card.querySelector(".upgrade-buy-btn");
    buyBtn.addEventListener("click", () => {
      if (hasUpgrade(upg.id) || factoryState.xp < upg.costXp) return;
      factoryState.xp -= upg.costXp;
      factoryState.upgrades[upg.id] = true;
      syncXpUI();
      syncTrayUI();
      syncMachineSidebarCosts();
      renderUpgradesModal();
      renderMenuModal();
      if (factoryState.outsideOpen) {
        renderOutsideUI();
      }
      updateStatusText();
      outsideFeedbackEl.textContent = `¡Mejora desbloqueada: ${upg.name}!`;
    });

    upgradesListEl.appendChild(card);
  });
}

function openUpgradesModal() {
  if (!upgradesModalEl) return;
  renderUpgradesModal();
  upgradesModalEl.classList.remove("hidden");
}

function closeUpgradesModal() {
  if (!upgradesModalEl) return;
  upgradesModalEl.classList.add("hidden");
}

function syncTrayUI() {
  const slotsLimit = getHotbarSlotsLimit();
  const activeTray = getTrayForRegister(factoryState.activeRegister);
  const count = activeTray.length;
  factoryTrayCountEl.textContent = `Bandeja C${factoryState.activeRegister}: ${count}/${slotsLimit}`;
  hotbarCounterEl.textContent = `${count}/${slotsLimit}`;
}

function syncDoorUI() {
  const isOpen = factoryState.restaurantOpen;
  const regLabel = factoryState.activeRegister === 2 ? "CAJA 2" : "CAJA 1";
  factoryDoorStatusEl.textContent = isOpen ? "ABIERTO" : "CERRADO";
  factoryDoorStatusEl.classList.toggle("open", isOpen);
  factoryDoorStatusEl.classList.toggle("closed", !isOpen);
  outsideHeadingEl.textContent = isOpen
    ? `FILA DE CLIENTES · ${regLabel}`
    : `RESTAURANTE CERRADO · ${regLabel}`;
  toggleOpenBtnEl.textContent = isOpen ? "CERRAR RESTAURANTE" : "ABRIR RESTAURANTE";
  syncRegisterArrowUI();
  syncTrayUI();
}

function createOutsideCustomer() {
  const dishes = getChosenDishes();
  if (dishes.length === 0) return null;

  const uniformIndex = Math.floor(Math.random() * dishes.length);
  const chosenDish = dishes[uniformIndex];
  const basePatience = 20 + Math.random() * 50;
  const patienceSeconds = basePatience + (hasUpgrade("paciencia-extra") ? EXTRA_PATIENCE_SECONDS : 0);
  const emoji = CUSTOMER_EMOJIS[Math.floor(Math.random() * CUSTOMER_EMOJIS.length)];

  return {
    id: factoryState.nextCustomerId++,
    dish: chosenDish,
    patience: patienceSeconds,
    waitElapsed: 0,
    emoji
  };
}

function triggerMarketingWaveIfEligible(prefixMessage = "") {
  if (!hasUpgrade("marketing") || Math.random() >= MARKETING_BONUS_CHANCE) {
    return false;
  }

  const added = [];
  for (let i = 0; i < MARKETING_EXTRA_CUSTOMERS; i++) {
    const customer = createOutsideCustomer();
    if (customer) {
      added.push(customer);
    }
  }

  if (added.length === 0) return false;

  setCurrentQueue(added);
  syncDoorUI();
  const joiner = prefixMessage ? `${prefixMessage} ` : "";
  outsideFeedbackEl.textContent = `${joiner}¡Marketing activado (50%)! Llegaron ${added.length} clientes más.`;
  renderOutsideUI();
  return true;
}

function openRestaurantQueue() {
  factoryState.restaurantOpen = true;
  factoryState.outsideQueue = [];
  factoryState.secondRegisterQueue = [];
  factoryState.employee.workTimer = 0;

  for (let i = 0; i < MAX_OUTSIDE_QUEUE; i++) {
    const customer = createOutsideCustomer();
    if (customer) {
      factoryState.outsideQueue.push(customer);
    }
    if (factoryState.employee.hired) {
      const empCust = createOutsideCustomer();
      if (empCust) {
        factoryState.secondRegisterQueue.push(empCust);
      }
    }
  }

  syncDoorUI();
  const tipPct = Math.round(getFastTipRate() * 100);
  outsideFeedbackEl.textContent = `Restaurante abierto con ${getCurrentQueue().length} clientes en esta caja. Serví en <5s para ${tipPct}% de propina.`;
  renderOutsideUI();
}

function closeRestaurantQueue(reasonText = "Restaurante cerrado. Podés abrirlo cuando quieras.") {
  factoryState.restaurantOpen = false;
  factoryState.outsideQueue = [];
  factoryState.secondRegisterQueue = [];
  factoryState.employee.workTimer = 0;
  syncDoorUI();
  outsideFeedbackEl.textContent = reasonText;
  renderOutsideUI();
}

function discardDishFromTraySlot(slotIndex) {
  const tray = getTrayForRegister(factoryState.activeRegister);
  const dish = tray[slotIndex];
  if (!dish) return;
  tray.splice(slotIndex, 1);
  syncTrayUI();
  outsideFeedbackEl.textContent = `Descartaste ${dish.name} de la barra de Caja ${factoryState.activeRegister}.`;
  renderOutsideUI();
}

function renderFrontCustomerSub() {
  const front = getCurrentQueue()[0];
  const subEl = frontCustomerCardEl.querySelector(".front-customer-sub");
  if (!subEl) return;

  const tipPct = Math.round(getFastTipRate() * 100);
  if (!factoryState.restaurantOpen) {
    subEl.textContent = "Apretá ABRIR RESTAURANTE";
  } else if (front && front.dish) {
    const waitSec = Math.max(0, Math.ceil(front.patience));
    const tipTag = front.waitElapsed < FAST_TIP_WINDOW_SECONDS ? ` · +${tipPct}% propina` : "";
    const regTag =
      factoryState.activeRegister === 2 && factoryState.employee.hired
        ? ` · ${factoryState.employee.emoji} ${factoryState.employee.name} (Nv.${factoryState.employee.level})`
        : "";
    subEl.textContent = `Paga $${front.dish.price} · Se va en ${waitSec}s${tipTag}${regTag}`;
  } else {
    subEl.textContent = "Tanda completada";
  }
}

function renderOutsideUI() {
  if (!factoryState.outsideOpen) return;

  const slotsLimit = getHotbarSlotsLimit();
  const tipPct = Math.round(getFastTipRate() * 100);
  const queue = getCurrentQueue();
  const front = queue[0];
  const activeTray = getTrayForRegister(factoryState.activeRegister);

  if (!factoryState.restaurantOpen) {
    frontCustomerCardEl.innerHTML = `
      <div class="front-customer-avatar">🔒</div>
      <div class="front-customer-order">CERRADO</div>
      <div class="front-customer-sub">Apretá ABRIR RESTAURANTE</div>
    `;
  } else if (front && front.dish) {
    const waitSec = Math.max(0, Math.ceil(front.patience));
    const tipTag = front.waitElapsed < FAST_TIP_WINDOW_SECONDS ? ` · +${tipPct}% propina` : "";
    const regTag =
      factoryState.activeRegister === 2 && factoryState.employee.hired
        ? ` · ${factoryState.employee.emoji} ${factoryState.employee.name} (Nv.${factoryState.employee.level})`
        : "";
    frontCustomerCardEl.innerHTML = `
      <div class="front-customer-avatar">${front.emoji}</div>
      <div class="front-customer-order">PIDE: ${front.dish.icon} ${front.dish.name}</div>
      <div class="front-customer-sub">Paga $${front.dish.price} · Se va en ${waitSec}s${tipTag}${regTag}</div>
    `;
  } else {
    frontCustomerCardEl.innerHTML = `
      <div class="front-customer-avatar">✅</div>
      <div class="front-customer-order">SIN CLIENTES</div>
      <div class="front-customer-sub">Tanda completada</div>
    `;
  }

  outsideQueueListEl.innerHTML = "";
  for (let i = 0; i < MAX_OUTSIDE_QUEUE; i++) {
    const cust = queue[i];
    const slot = document.createElement("div");
    slot.className = `queue-slot${i === 0 && cust ? " is-front" : ""}`;
    if (cust && cust.dish) {
      slot.innerHTML = `
        <span>#${i + 1}</span>
        <span class="queue-slot-avatar">${cust.emoji}</span>
        <span class="queue-slot-dish">${cust.dish.icon}</span>
      `;
    } else {
      slot.innerHTML = `
        <span>#${i + 1}</span>
        <span class="queue-slot-avatar">·</span>
        <span class="queue-slot-dish">-</span>
      `;
    }
    outsideQueueListEl.appendChild(slot);
  }

  dishHotbarEl.classList.toggle("grid-8x2", slotsLimit === EXPANDED_HOTBAR_SLOTS);
  dishHotbarEl.innerHTML = "";
  for (let i = 0; i < slotsLimit; i++) {
    const dish = activeTray[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hotbar-slot${dish ? " has-dish" : ""}`;
    btn.setAttribute("role", "listitem");

    if (dish) {
      btn.innerHTML = `
        <span class="hotbar-slot-icon">${dish.icon}</span>
        <span class="hotbar-slot-name">${dish.name}</span>
      `;
      btn.addEventListener("click", (event) => {
        if (event.button !== 0) return;
        serveDishFromTraySlot(i);
      });
      btn.addEventListener("auxclick", (event) => {
        if (event.button === 1) {
          event.preventDefault();
          discardDishFromTraySlot(i);
        }
      });
      btn.addEventListener("mousedown", (event) => {
        if (event.button === 1) {
          event.preventDefault();
        }
      });
    } else {
      btn.innerHTML = `
        <span class="hotbar-slot-icon">·</span>
        <span class="hotbar-slot-name">${i + 1}</span>
      `;
    }
    dishHotbarEl.appendChild(btn);
  }
}

function serveDishFromTraySlot(slotIndex) {
  const tray = getTrayForRegister(factoryState.activeRegister);
  const dish = tray[slotIndex];
  if (!dish) return;

  const queue = getCurrentQueue();
  if (!factoryState.restaurantOpen || queue.length === 0) {
    outsideFeedbackEl.textContent = "El restaurante está cerrado o no hay clientes en esta caja.";
    return;
  }

  tray.splice(slotIndex, 1);
  syncTrayUI();

  const front = queue[0];
  if (front.dish.name === dish.name) {
    const baseEarned = dish.price || front.dish.price || 0;
    const gotFastTip = front.waitElapsed < FAST_TIP_WINDOW_SECONDS;
    const tipRate = getFastTipRate();
    const tipPct = Math.round(tipRate * 100);
    const tipAmount = gotFastTip ? Math.round(baseEarned * tipRate) : 0;
    const totalEarned = baseEarned + tipAmount;
    const xpEarned = baseEarned * XP_PRICE_MULTIPLIER;

    factoryState.money += totalEarned;
    factoryState.xp += xpEarned;
    factoryState.servedCount += 1;
    syncMoneyUI();
    syncXpUI();
    factoryServedEl.textContent = `Entregados: ${factoryState.servedCount}`;
    queue.shift();

    if (queue.length === 0) {
      const summaryMsg = gotFastTip
        ? `Atendiste al último cliente con ${tipPct}% de propina (+$${tipAmount}) y +${xpEarned} XP.`
        : `Atendiste al último cliente y ganaste +${xpEarned} XP.`;

      if (triggerMarketingWaveIfEligible(summaryMsg)) {
        return;
      }

      closeRestaurantQueue(`${summaryMsg} El restaurante se cerró.`);
      return;
    }

    outsideFeedbackEl.textContent = gotFastTip
      ? `¡Rápido (<5s)! Cobraste $${baseEarned} + $${tipAmount} de propina (${tipPct}%) = $${totalEarned} y +${xpEarned} XP. Quedan ${queue.length}.`
      : `¡Correcto! Cobraste $${baseEarned} y ganaste +${xpEarned} XP. Quedan ${queue.length} en la fila.`;
    renderOutsideUI();
  } else {
    queue.shift();
    let extraLeft = false;
    if (queue.length > 0 && Math.random() < 0.1) {
      queue.shift();
      extraLeft = true;
    }

    if (queue.length === 0) {
      closeRestaurantQueue("El cliente se fue sin pagar y no quedan más. El restaurante se cerró.");
      return;
    }

    outsideFeedbackEl.textContent = extraLeft
      ? `¡Plato incorrecto! No te pagó, se fue y otro cliente también se fue (10%). Quedan ${queue.length}.`
      : `¡Plato incorrecto! No te pagó y el cliente se fue. Quedan ${queue.length}.`;
    renderOutsideUI();
  }
}

function updateEmployeeSecondRegister(dt) {
  const emp = factoryState.employee;
  if (!emp.hired || !factoryState.restaurantOpen) return;

  const q2 = factoryState.secondRegisterQueue;
  if (q2.length === 0) return;

  const front2 = q2[0];
  front2.patience -= dt;
  front2.waitElapsed += dt;

  if (front2.patience <= 0) {
    q2.shift();
    if (factoryState.outsideOpen && factoryState.activeRegister === 2) {
      outsideFeedbackEl.textContent =
        q2.length === 0
          ? `En Caja 2 se fue el último cliente por esperar.`
          : `En Caja 2 un cliente se fue por esperar. Quedan ${q2.length}.`;
      renderOutsideUI();
    }
    return;
  }

  emp.workTimer += dt;
  if (emp.workTimer < EMPLOYEE_SERVICE_INTERVAL) return;
  emp.workTimer = 0;

  if (factoryState.register2Tray.length === 0) return;

  const errorRate = getEmployeeErrorRate(emp.level);
  const madeError = Math.random() < errorRate;

  let trayIdx = -1;
  if (!madeError) {
    trayIdx = factoryState.register2Tray.findIndex((d) => d.name === front2.dish.name);
  }
  if (trayIdx === -1) {
    trayIdx = 0;
  }

  const chosenDish = factoryState.register2Tray.splice(trayIdx, 1)[0];
  syncTrayUI();

  if (!madeError && chosenDish && chosenDish.name === front2.dish.name) {
    const baseEarned = chosenDish.price || front2.dish.price || 0;
    const xpEarned = baseEarned * XP_PRICE_MULTIPLIER;
    factoryState.money += baseEarned;
    factoryState.xp += xpEarned;
    factoryState.servedCount += 1;
    syncMoneyUI();
    syncXpUI();
    factoryServedEl.textContent = `Entregados: ${factoryState.servedCount}`;
    q2.shift();

    if (factoryState.outsideOpen && factoryState.activeRegister === 2) {
      outsideFeedbackEl.textContent = `${emp.emoji} ${emp.name} (Nv.${emp.level}) sirvió ${chosenDish.icon} ${chosenDish.name} (+$${baseEarned}, +${xpEarned} XP).`;
      renderOutsideUI();
    }
  } else {
    q2.shift();
    if (factoryState.outsideOpen && factoryState.activeRegister === 2) {
      outsideFeedbackEl.textContent = `${emp.emoji} ${emp.name} (Nv.${emp.level}) cometió un error sirviendo y el cliente se fue sin pagar.`;
      renderOutsideUI();
    }
  }
}

function updateOutsideQueue(dt) {
  if (!factoryState.restaurantOpen) return;

  updateEmployeeSecondRegister(dt);

  if (!factoryState.outsideOpen) return;
  const queue = getCurrentQueue();
  const front = queue[0];
  if (!front) return;

  const prevSec = Math.max(0, Math.ceil(front.patience));
  const hadTipWindow = front.waitElapsed < FAST_TIP_WINDOW_SECONDS;
  front.patience -= dt;
  front.waitElapsed += dt;
  const stillHasTipWindow = front.waitElapsed < FAST_TIP_WINDOW_SECONDS;

  if (front.patience <= 0) {
    queue.shift();
    if (factoryState.activeRegister === 1 && queue.length === 0) {
      closeRestaurantQueue("El último cliente se cansó de esperar y se fue. El restaurante se cerró.");
      return;
    }
    outsideFeedbackEl.textContent = `El cliente de enfrente se fue por esperar. Quedan ${queue.length}.`;
    renderOutsideUI();
    return;
  }

  const nextSec = Math.max(0, Math.ceil(front.patience));
  if (nextSec !== prevSec || hadTipWindow !== stillHasTipWindow) {
    renderFrontCustomerSub();
  }
}

function syncPlaneVisibility() {
  outsideBtnEl.classList.toggle("active", factoryState.outsideOpen);
  factoryWorkspaceEl.classList.toggle("hidden", factoryState.outsideOpen);
  outsidePlaneEl.classList.toggle("hidden", !factoryState.outsideOpen);
  syncDoorUI();
  if (factoryState.outsideOpen) {
    renderOutsideUI();
  }
}

function syncMoneyUI() {
  factoryMoneyEl.textContent = `$${factoryState.money}`;
}

function syncRotateArrowUI() {
  rotateArrowEl.textContent = DIRECTIONS[factoryState.rotation].symbol;
}

function getSourceCount() {
  return factoryState.entities.filter((e) => e.kind === "source").length;
}

function hasSourceForIngredient(ingredientName) {
  return factoryState.entities.some(
    (e) => e.kind === "source" && e.ingredient === ingredientName
  );
}

function updateSourceCounterUI() {
  const totalIngredients = getAvailableIngredients().length;
  factorySourceCountEl.textContent = `Fuentes: ${getSourceCount()}/${totalIngredients}`;
}

function updateCounter() {
  const count = state.selectedItems.size;
  selectedCountEl.textContent = `${count}/${MAX_DISHES} ${count === 1 ? "elegido" : "elegidos"}`;
}

function renderMenu() {
  menuGridEl.innerHTML = "";

  MENU_ITEMS.forEach((item) => {
    const isSelected = state.selectedItems.has(item.id);
    const savedPrice = state.selectedItems.get(item.id) ?? "";

    const card = document.createElement("div");
    card.className = `dish-card${isSelected ? " selected" : ""}`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-pressed", String(isSelected));

    card.innerHTML = `
      <span class="dish-icon">${item.icon}</span>
      <span class="dish-name">${item.name}</span>
      <div class="price-box">
        <span class="price-symbol">$</span>
        <input
          type="number"
          min="1"
          max="${MAX_DISH_PRICE}"
          step="1"
          class="dish-price-input"
          placeholder="Máx $${MAX_DISH_PRICE}"
          value="${savedPrice}"
          aria-label="Precio de ${item.name}"
        />
      </div>
      <span class="dish-status">${isSelected ? "[ELEGIDO]" : "[+ AÑADIR]"}</span>
    `;

    const priceInput = card.querySelector(".dish-price-input");

    priceInput.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    priceInput.addEventListener("keydown", (event) => {
      event.stopPropagation();
    });

    priceInput.addEventListener("input", () => {
      const val = Number(priceInput.value);
      if (priceInput.value !== "" && val > MAX_DISH_PRICE) {
        priceInput.value = String(MAX_DISH_PRICE);
        errorMsgEl.textContent = `El precio máximo por comida es $${MAX_DISH_PRICE}.`;
        return;
      }
      if (priceInput.value !== "" && val > 0) {
        if (!state.selectedItems.has(item.id) && state.selectedItems.size >= MAX_DISHES) {
          priceInput.value = "";
          errorMsgEl.textContent = `Solo podés elegir hasta ${MAX_DISHES} platillos.`;
          return;
        }
        state.selectedItems.set(item.id, val);
        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");
        card.querySelector(".dish-status").textContent = "[ELEGIDO]";
        errorMsgEl.textContent = "";
        updateCounter();
      } else if (priceInput.value === "") {
        state.selectedItems.delete(item.id);
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
        card.querySelector(".dish-status").textContent = "[+ AÑADIR]";
        updateCounter();
      }
    });

    const toggleCard = () => {
      if (state.selectedItems.has(item.id)) {
        state.selectedItems.delete(item.id);
        errorMsgEl.textContent = "";
        renderMenu();
      } else {
        if (state.selectedItems.size >= MAX_DISHES) {
          errorMsgEl.textContent = `Solo podés elegir hasta ${MAX_DISHES} platillos.`;
          return;
        }
        const currentVal = Number(priceInput.value);
        if (priceInput.value !== "" && currentVal > 0 && currentVal <= MAX_DISH_PRICE) {
          state.selectedItems.set(item.id, currentVal);
          errorMsgEl.textContent = "";
          renderMenu();
        } else {
          priceInput.focus();
          errorMsgEl.textContent = `Escribí un precio entre $1 y $${MAX_DISH_PRICE} para ${item.name}.`;
        }
      }
      updateCounter();
    };

    card.addEventListener("click", toggleCard);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleCard();
      }
    });

    menuGridEl.appendChild(card);
  });
}

function getChosenDishes() {
  return MENU_ITEMS
    .filter((item) => state.selectedItems.has(item.id))
    .map((item) => ({
      ...item,
      price: Math.min(MAX_DISH_PRICE, state.selectedItems.get(item.id))
    }));
}

function getEffectiveIngredients(dish) {
  const needsBreadDough = dish.ingredients.includes("Harina") && dish.ingredients.includes("Masa");
  const base = dish.ingredients.filter((ing) => ing !== "Harina" && ing !== "Masa");
  const list = needsBreadDough ? ["Masa de Pan", ...base] : [...dish.ingredients];
  return list.map((ing) => COOKED_RECIPES[ing]?.name || ing);
}

function renderRecipesModal() {
  const dishes = getChosenDishes();
  recipesListEl.innerHTML = "";

  dishes.forEach((dish) => {
    const finalIngs = getEffectiveIngredients(dish);
    const ingText = finalIngs
      .map((ing) => `${getIngredientEmoji(ing)} ${ing}`)
      .join(" + ");

    const itemEl = document.createElement("div");
    itemEl.className = "recipe-item";
    itemEl.innerHTML = `
      <div class="recipe-top">
        <span>${dish.icon} ${dish.name}</span>
        <span>$${dish.price}</span>
      </div>
      <p class="recipe-ingredients">NECESITA: ${ingText}</p>
      <p class="recipe-desc">${dish.description || ""}</p>
    `;
    recipesListEl.appendChild(itemEl);
  });
}

function openRecipesModal() {
  renderRecipesModal();
  recipesModalEl.classList.remove("hidden");
}

function closeRecipesModal() {
  recipesModalEl.classList.add("hidden");
}

function showSummary() {
  summaryNameEl.textContent = state.restaurantName;
  summaryMenuEl.innerHTML = "";

  getChosenDishes().forEach((dish) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${dish.icon} ${dish.name}</span>
      <span>$${dish.price}</span>
    `;
    summaryMenuEl.appendChild(li);
  });

  formEl.classList.add("hidden");
  summaryPanelEl.classList.remove("hidden");
}

function getAvailableIngredients() {
  const seen = new Set();
  const list = [];
  getChosenDishes().forEach((dish) => {
    dish.ingredients.forEach((ing) => {
      if (!seen.has(ing)) {
        seen.add(ing);
        list.push({ name: ing, icon: getIngredientEmoji(ing) });
      }
    });
  });
  return list;
}

function renderSourcesList() {
  const ingredients = getAvailableIngredients();
  sourcesListEl.innerHTML = "";

  if (
    (!factoryState.selectedIngredient ||
      !ingredients.some((i) => i.name === factoryState.selectedIngredient)) &&
    ingredients.length > 0
  ) {
    factoryState.selectedIngredient = ingredients[0].name;
  }

  ingredients.forEach((ing) => {
    const placed = hasSourceForIngredient(ing.name);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `source-btn${
      factoryState.selectedKind === "source" && factoryState.selectedIngredient === ing.name
        ? " active"
        : ""
    }${placed ? " placed" : ""}`;
    btn.innerHTML = `<span>${ing.icon} ${ing.name}</span><span>${placed ? "1/1" : "0/1"}</span>`;
    btn.addEventListener("click", () => {
      factoryState.selectedTool = "build";
      factoryState.selectedKind = "source";
      factoryState.selectedIngredient = ing.name;
      syncToolButtons();
      renderSourcesList();
      updateStatusText();
    });
    sourcesListEl.appendChild(btn);
  });
}

function getMachineSize(kind) {
  if (kind === "prep") return { w: 3, h: 3 };
  if (kind === "mixer" || kind === "oven") return { w: 2, h: 2 };
  if (kind === "splitter") return { w: 1, h: 2 };
  return { w: 1, h: 1 };
}

function updateStatusText() {
  syncRotateArrowUI();
  const dir = DIRECTIONS[factoryState.rotation].symbol;
  const prepSec = getPrepDurationSeconds();
  const prepOut = getPrepOutputCount();

  if (factoryState.selectedTool === "erase") {
    factoryStatusEl.textContent = "Modo BORRAR: clic o arrastrá para quitar.";
    return;
  }
  if (factoryState.selectedKind === "source") {
    const ing = factoryState.selectedIngredient || "Ingrediente";
    const used = hasSourceForIngredient(ing) ? "1/1 puesta" : "0/1 disponible";
    factoryStatusEl.textContent = `Fuente (${getIngredientEmoji(ing)} ${ing}) ${dir} · ${used}.`;
  } else if (factoryState.selectedKind === "belt") {
    const speedTag = hasUpgrade("cinta-veloz") ? " (+30% vel)" : "";
    factoryStatusEl.textContent = `Cinta 1x1 ${dir} ($${getMachineCost("belt")})${speedTag} · Lleva ingred. y platos.`;
  } else if (factoryState.selectedKind === "splitter") {
    factoryStatusEl.textContent = `Divisor 1x2 ($${getMachineCost("splitter")}) · Ponelo junto a Fuente y cintas en ambos lados.`;
  } else if (factoryState.selectedKind === "mixer") {
    factoryStatusEl.textContent = `Mezclador 2x2 ${dir} ($${getMachineCost("mixer")}) · Masa+Harina=Masa de Pan.`;
  } else if (factoryState.selectedKind === "oven") {
    factoryStatusEl.textContent = `Fundidor 2x2 ${dir} ($${getMachineCost("oven")}) · Cocina lo crudo antes de usar.`;
  } else if (factoryState.selectedKind === "prep") {
    factoryStatusEl.textContent = `Preparador 3x3 ${dir} ($${getMachineCost("prep")}) · ${prepSec}s · x${prepOut} plato(s) a Recepción.`;
  }
}

function syncToolButtons() {
  toolBuildBtnEl.classList.toggle("active", factoryState.selectedTool === "build");
  toolEraseBtnEl.classList.toggle("active", factoryState.selectedTool === "erase");

  document.querySelectorAll(".machine-btn").forEach((btn) => {
    btn.classList.toggle(
      "active",
      factoryState.selectedTool === "build" && btn.dataset.machine === factoryState.selectedKind
    );
  });
}

function resetFactory() {
  factoryState.grid = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null));
  factoryState.entities = [];
  factoryState.itemsOnBelts = [];
  factoryState.register1Tray = [];
  factoryState.register2Tray = [];
  factoryState.outsideOpen = false;
  factoryState.restaurantOpen = false;
  factoryState.activeRegister = 1;
  factoryState.outsideQueue = [];
  factoryState.secondRegisterQueue = [];
  factoryState.employee = {
    hired: false,
    name: "",
    emoji: EMPLOYEE_EMOJIS[0],
    level: 1,
    workTimer: 0
  };
  factoryState.nextCustomerId = 1;
  factoryState.money = INITIAL_BUDGET;
  factoryState.xp = 0;
  factoryState.upgrades = {
    "cinta-veloz": false,
    "preparador-aspirante": false,
    "bandeja-8x2": false,
    "propina-express": false,
    "paciencia-extra": false,
    "preparador-maestro": false,
    "marketing": false,
    "inversor-fabrica": false,
    "doble-preparador": false
  };
  factoryState.servedCount = 0;
  factoryState.spawnTimer = 0;
  factoryState.moveTimer = 0;
  factoryState.nextEntityId = 1;
  syncMoneyUI();
  syncXpUI();
  syncMachineSidebarCosts();
  syncRotateArrowUI();
  syncTrayUI();
  syncRegisterArrowUI();
  syncPlaneVisibility();
  factoryServedEl.textContent = "Entregados: 0";
  updateSourceCounterUI();
}

function openFactory() {
  document.body.classList.add("in-factory");
  setupScreenEl.classList.add("hidden");
  factoryScreenEl.classList.remove("hidden");
  recipesModalEl.classList.add("hidden");
  closeTutorialModal();
  closeEmployeesModal();
  closeUpgradesModal();
  closeMenuModal();
  factoryRestNameEl.textContent = state.restaurantName;
  syncMoneyUI();
  syncXpUI();
  syncMachineSidebarCosts();
  syncRotateArrowUI();
  syncTrayUI();
  syncRegisterArrowUI();
  syncPlaneVisibility();
  renderSourcesList();
  syncToolButtons();
  updateSourceCounterUI();
  updateStatusText();
}

function isInReception(col, row, w, h) {
  return (
    col < receptionZone.col + receptionZone.w &&
    col + w > receptionZone.col &&
    row < receptionZone.row + receptionZone.h &&
    row + h > receptionZone.row
  );
}

function canPlaceAt(col, row, w, h, kind, ingredient = null) {
  if (col < 0 || row < 0 || col + w > GRID_COLS || row + h > GRID_ROWS) return false;
  if (isInReception(col, row, w, h)) return false;
  if (kind === "source" && ingredient && hasSourceForIngredient(ingredient)) return false;
  if (factoryState.money < getMachineCost(kind)) return false;

  for (let r = row; r < row + h; r++) {
    for (let c = col; c < col + w; c++) {
      if (factoryState.grid[r][c] !== null) return false;
    }
  }
  return true;
}

function placeEntity(col, row) {
  const kind = factoryState.selectedKind;
  const ingredient = kind === "source" ? factoryState.selectedIngredient : null;
  if (kind === "source" && !ingredient) return;

  const size = getMachineSize(kind);
  const cost = getMachineCost(kind);

  if (kind === "source" && hasSourceForIngredient(ingredient)) {
    factoryStatusEl.textContent = `Ya pusiste 1 fuente de ${ingredient}. Borrala para moverla.`;
    return;
  }

  if (factoryState.money < cost) {
    factoryStatusEl.textContent = `Sin presupuesto: necesitás $${cost}.`;
    return;
  }

  if (!canPlaceAt(col, row, size.w, size.h, kind, ingredient)) return;

  factoryState.money -= cost;
  syncMoneyUI();

  const entity = {
    id: factoryState.nextEntityId++,
    kind,
    cost,
    ingredient,
    col,
    row,
    w: size.w,
    h: size.h,
    dir: factoryState.rotation,
    buffer: [],
    activeDish: null,
    prepProgress: 0,
    isPreparing: false,
    splitToggle: 0
  };

  factoryState.entities.push(entity);

  for (let r = row; r < row + size.h; r++) {
    for (let c = col; c < col + size.w; c++) {
      factoryState.grid[r][c] = entity;
    }
  }

  updateSourceCounterUI();
  renderSourcesList();
  updateStatusText();
}

function eraseAt(col, row) {
  if (col < 0 || row < 0 || col >= GRID_COLS || row >= GRID_ROWS) return;
  const target = factoryState.grid[row][col];
  if (!target) return;

  factoryState.money += target.cost || 0;
  syncMoneyUI();

  for (let r = target.row; r < target.row + target.h; r++) {
    for (let c = target.col; c < target.col + target.w; c++) {
      if (factoryState.grid[r][c] === target) {
        factoryState.grid[r][c] = null;
      }
    }
  }

  factoryState.entities = factoryState.entities.filter((e) => e.id !== target.id);
  factoryState.itemsOnBelts = factoryState.itemsOnBelts.filter(
    (item) =>
      !(
        item.col >= target.col &&
        item.col < target.col + target.w &&
        item.row >= target.row &&
        item.row < target.row + target.h
      )
  );

  updateSourceCounterUI();
  renderSourcesList();
  updateStatusText();
}

function hasAdjacentBelt(entity) {
  for (let r = entity.row - 1; r <= entity.row + entity.h; r++) {
    for (let c = entity.col - 1; c <= entity.col + entity.w; c++) {
      const inside =
        r >= entity.row && r < entity.row + entity.h && c >= entity.col && c < entity.col + entity.w;
      if (inside) continue;
      if (r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS) {
        const cell = factoryState.grid[r][c];
        if (cell && cell.kind === "belt") return true;
      }
    }
  }
  return false;
}

function getAdjacentSources(splitter) {
  const found = [];
  const seenIds = new Set();

  for (let r = splitter.row - 1; r <= splitter.row + splitter.h; r++) {
    for (let c = splitter.col - 1; c <= splitter.col + splitter.w; c++) {
      const inside =
        r >= splitter.row &&
        r < splitter.row + splitter.h &&
        c >= splitter.col &&
        c < splitter.col + splitter.w;
      if (inside) continue;
      if (r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS) {
        const cell = factoryState.grid[r][c];
        if (cell && cell.kind === "source" && cell.ingredient && !seenIds.has(cell.id)) {
          seenIds.add(cell.id);
          found.push(cell);
        }
      }
    }
  }
  return found;
}

function getSplitterOutputBelts(splitter) {
  const dirVec = DIRECTIONS[splitter.dir];
  const rawCandidates = [
    { col: splitter.col, row: splitter.row - 1 },
    { col: splitter.col, row: splitter.row + splitter.h },
    { col: splitter.col + dirVec.dx, row: splitter.row + dirVec.dy },
    { col: splitter.col + dirVec.dx, row: splitter.row + 1 + dirVec.dy },
    { col: splitter.col - dirVec.dx, row: splitter.row - dirVec.dy },
    { col: splitter.col - dirVec.dx, row: splitter.row + 1 - dirVec.dy }
  ];

  const belts = [];
  const seen = new Set();

  for (const pos of rawCandidates) {
    if (pos.col < 0 || pos.col >= GRID_COLS || pos.row < 0 || pos.row >= GRID_ROWS) continue;
    const cell = factoryState.grid[pos.row][pos.col];
    if (cell && cell.kind === "belt" && !seen.has(cell.id)) {
      seen.add(cell.id);
      belts.push(cell);
    }
  }

  return belts;
}

function getOutputBelt(entity) {
  const dirVec = DIRECTIONS[entity.dir];
  const candidates = [];

  if (entity.w === 1 && entity.h === 1) {
    candidates.push({ col: entity.col + dirVec.dx, row: entity.row + dirVec.dy });
  } else {
    for (let r = entity.row; r < entity.row + entity.h; r++) {
      for (let c = entity.col; c < entity.col + entity.w; c++) {
        candidates.push({ col: c + dirVec.dx, row: r + dirVec.dy });
      }
    }
  }

  for (const pos of candidates) {
    if (pos.col >= 0 && pos.col < GRID_COLS && pos.row >= 0 && pos.row < GRID_ROWS) {
      const cell = factoryState.grid[pos.row][pos.col];
      if (cell && cell.kind === "belt") return cell;
    }
  }
  return null;
}

function getOutputBelts(entity, maxCount = 1) {
  const dirVec = DIRECTIONS[entity.dir];
  const candidates = [];

  if (entity.w === 1 && entity.h === 1) {
    candidates.push({ col: entity.col + dirVec.dx, row: entity.row + dirVec.dy });
  } else {
    for (let r = entity.row; r < entity.row + entity.h; r++) {
      for (let c = entity.col; c < entity.col + entity.w; c++) {
        candidates.push({ col: c + dirVec.dx, row: r + dirVec.dy });
      }
    }
  }

  const found = [];
  const seen = new Set();
  for (const pos of candidates) {
    if (pos.col >= 0 && pos.col < GRID_COLS && pos.row >= 0 && pos.row < GRID_ROWS) {
      const cell = factoryState.grid[pos.row][pos.col];
      if (cell && cell.kind === "belt" && !seen.has(cell.id)) {
        seen.add(cell.id);
        found.push(cell);
        if (found.length >= maxCount) break;
      }
    }
  }
  return found;
}

function spawnFromSources() {
  factoryState.entities.forEach((ent) => {
    if (ent.kind !== "source" || !ent.ingredient) return;
    const belt = getOutputBelt(ent);
    if (!belt) return;

    const occupied = factoryState.itemsOnBelts.some((it) => it.col === belt.col && it.row === belt.row);
    if (!occupied) {
      factoryState.itemsOnBelts.push({
        col: belt.col,
        row: belt.row,
        type: isRawUncooked(ent.ingredient) ? "raw" : "ingredient",
        name: ent.ingredient,
        icon: getIngredientEmoji(ent.ingredient)
      });
    }
  });
}

function moveBelts() {
  const nextItems = [];
  const claimedCells = new Set();
  const slotsLimit = getHotbarSlotsLimit();

  factoryState.itemsOnBelts.forEach((item) => {
    const cell = factoryState.grid[item.row]?.[item.col];
    if (!cell || cell.kind !== "belt") return;

    const vec = DIRECTIONS[cell.dir];
    const targetCol = item.col + vec.dx;
    const targetRow = item.row + vec.dy;

    if (
      targetCol >= receptionZone.col &&
      targetCol < receptionZone.col + receptionZone.w &&
      targetRow >= receptionZone.row &&
      targetRow < receptionZone.row + receptionZone.h
    ) {
      if (item.type === "dish" && !isRawUncooked(item.name) && factoryState.restaurantOpen) {
        const dishObj = {
          name: item.name,
          icon: item.icon,
          price: item.price || 0
        };
        let added = false;

        if (factoryState.register1Tray.length < slotsLimit) {
          factoryState.register1Tray.push({ ...dishObj });
          added = true;
        }
        if (factoryState.employee.hired && factoryState.register2Tray.length < slotsLimit) {
          factoryState.register2Tray.push({ ...dishObj });
          added = true;
        }

        if (added) {
          syncTrayUI();
          if (factoryState.outsideOpen) {
            renderOutsideUI();
          }
        }
      }
      return;
    }

    if (targetCol < 0 || targetCol >= GRID_COLS || targetRow < 0 || targetRow >= GRID_ROWS) {
      return;
    }

    const targetEntity = factoryState.grid[targetRow][targetCol];
    const key = `${targetCol},${targetRow}`;

    if (targetEntity && targetEntity.kind === "belt" && !claimedCells.has(key)) {
      claimedCells.add(key);
      nextItems.push({ ...item, col: targetCol, row: targetRow });
    } else if (
      targetEntity &&
      targetEntity.kind === "splitter" &&
      (item.type === "ingredient" || item.type === "raw")
    ) {
      targetEntity.buffer.push(item.name);
    } else if (
      targetEntity &&
      (targetEntity.kind === "mixer" || targetEntity.kind === "oven" || targetEntity.kind === "prep") &&
      hasAdjacentBelt(targetEntity)
    ) {
      if (item.type === "ingredient" || item.type === "raw") {
        targetEntity.buffer.push(item.name);
      }
    } else if (!claimedCells.has(`${item.col},${item.row}`)) {
      claimedCells.add(`${item.col},${item.row}`);
      nextItems.push(item);
    }
  });

  factoryState.itemsOnBelts = nextItems;
}

function findCraftableDish(buffer, dishes) {
  for (const dish of dishes) {
    const needed = getEffectiveIngredients(dish);
    if (needed.some((ing) => isRawUncooked(ing))) continue;

    const pool = [...buffer];
    const indicesToRemove = [];
    let allFound = true;

    for (const reqIng of needed) {
      const idx = pool.indexOf(reqIng);
      if (idx === -1) {
        allFound = false;
        break;
      }
      pool.splice(idx, 1);
      const originalIdx = buffer.findIndex((item, i) => item === reqIng && !indicesToRemove.includes(i));
      if (originalIdx === -1) {
        allFound = false;
        break;
      }
      indicesToRemove.push(originalIdx);
    }

    if (allFound) {
      indicesToRemove.sort((a, b) => b - a).forEach((i) => buffer.splice(i, 1));
      return dish;
    }
  }
  return null;
}

function updateMachines(dt) {
  const dishes = getChosenDishes();
  const prepDuration = getPrepDurationSeconds();
  const prepOutputCount = getPrepOutputCount();

  factoryState.entities.forEach((ent) => {
    if (ent.kind === "splitter") {
      ent.splitTimer = (ent.splitTimer || 0) + dt;
      if (ent.splitTimer < 1.4) return;
      ent.splitTimer = 0;

      const outBelts = getSplitterOutputBelts(ent);
      const freeBelts = outBelts.filter(
        (b) => !factoryState.itemsOnBelts.some((it) => it.col === b.col && it.row === b.row)
      );
      if (freeBelts.length === 0) return;

      const adjSources = getAdjacentSources(ent);
      let ingName = null;

      if (ent.buffer.length > 0) {
        ingName = ent.buffer.shift();
      } else if (adjSources.length > 0) {
        const src = adjSources[ent.splitToggle % adjSources.length];
        ingName = src.ingredient;
      }

      if (!ingName) return;

      const targetBelt = freeBelts[ent.splitToggle % freeBelts.length];
      ent.splitToggle = (ent.splitToggle + 1) % 1000000;

      factoryState.itemsOnBelts.push({
        col: targetBelt.col,
        row: targetBelt.row,
        type: isRawUncooked(ingName) ? "raw" : "ingredient",
        name: ingName,
        icon: getIngredientEmoji(ingName)
      });
      return;
    }

    if (!hasAdjacentBelt(ent)) {
      ent.isPreparing = false;
      ent.prepProgress = 0;
      ent.activeDish = null;
      return;
    }
    const outBelt = getOutputBelt(ent);
    if (!outBelt) {
      ent.isPreparing = false;
      ent.prepProgress = 0;
      ent.activeDish = null;
      return;
    }

    const beltBusy = factoryState.itemsOnBelts.some(
      (it) => it.col === outBelt.col && it.row === outBelt.row
    );

    if (ent.kind === "mixer") {
      if (beltBusy || ent.buffer.length < 2) return;

      const hasMasa = ent.buffer.includes("Masa");
      const hasHarina = ent.buffer.includes("Harina");

      if (hasMasa && hasHarina) {
        ent.buffer.splice(ent.buffer.indexOf("Masa"), 1);
        ent.buffer.splice(ent.buffer.indexOf("Harina"), 1);
        factoryState.itemsOnBelts.push({
          col: outBelt.col,
          row: outBelt.row,
          type: "raw",
          name: "Masa de Pan",
          icon: getIngredientEmoji("Masa de Pan")
        });
      }
    } else if (ent.kind === "oven") {
      if (beltBusy || ent.buffer.length < 1) return;

      const cookableIdx = ent.buffer.findIndex((ing) => Boolean(COOKED_RECIPES[ing]));
      if (cookableIdx !== -1) {
        const rawName = ent.buffer.splice(cookableIdx, 1)[0];
        const cooked = COOKED_RECIPES[rawName];
        factoryState.itemsOnBelts.push({
          col: outBelt.col,
          row: outBelt.row,
          type: "ingredient",
          name: cooked.name,
          icon: cooked.icon
        });
      }
    } else if (ent.kind === "prep") {
      if (!ent.isPreparing) {
        const matchedDish = findCraftableDish(ent.buffer, dishes);
        if (matchedDish && !beltBusy) {
          ent.activeDish = matchedDish;
          ent.isPreparing = true;
          ent.prepProgress = 0;
        }
      } else {
        ent.prepProgress += dt;
        if (ent.prepProgress >= prepDuration && !beltBusy && ent.activeDish) {
          const finishedDish = ent.activeDish;
          ent.isPreparing = false;
          ent.prepProgress = 0;
          ent.activeDish = null;

          const outBelts = getOutputBelts(ent, prepOutputCount);
          const freeOutBelts = outBelts.filter(
            (b) => !factoryState.itemsOnBelts.some((it) => it.col === b.col && it.row === b.row)
          );
          const spawnCount = Math.min(prepOutputCount, freeOutBelts.length);

          for (let i = 0; i < spawnCount; i++) {
            const targetBelt = freeOutBelts[i];
            factoryState.itemsOnBelts.push({
              col: targetBelt.col,
              row: targetBelt.row,
              type: "dish",
              name: finishedDish.name,
              icon: finishedDish.icon,
              price: finishedDish.price
            });
          }
        }
      }
    }
  });
}

function getMachineVisual(kind, active) {
  if (kind === "belt") {
    return {
      bg: "#3b424d",
      border: "#11161d",
      badgeBg: "#252a32",
      emoji: "🛤️"
    };
  }
  if (kind === "splitter") {
    return {
      bg: "#4b5563",
      border: "#1f2937",
      badgeBg: "#374151",
      emoji: "🔀"
    };
  }
  if (kind === "source") {
    return {
      bg: "#2b6e44",
      border: "#0e2918",
      badgeBg: "#1b4a2d",
      emoji: "🌾"
    };
  }
  if (kind === "mixer") {
    return {
      bg: active ? "#6d28d9" : "#433856",
      border: active ? "#2e1065" : "#991b1b",
      badgeBg: "#4c1d95",
      emoji: "🌀"
    };
  }
  if (kind === "oven") {
    return {
      bg: active ? "#b91c1c" : "#572626",
      border: active ? "#450a0a" : "#991b1b",
      badgeBg: "#7f1d1d",
      emoji: "🔥"
    };
  }
  return {
    bg: active ? "#c2410c" : "#5c392b",
    border: active ? "#431407" : "#991b1b",
    badgeBg: "#7c2d12",
    emoji: "👨‍🍳"
  };
}

function drawGridAndFactory() {
  const prepDuration = getPrepDurationSeconds();
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, GRID_COLS * TILE_SIZE, GRID_ROWS * TILE_SIZE);

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? "#e9f9ad" : "#dcf296";
      ctx.fillRect(c * TILE_SIZE, r * TILE_SIZE, TILE_SIZE, TILE_SIZE);

      ctx.strokeStyle = "rgba(58, 107, 35, 0.24)";
      ctx.lineWidth = 1;
      ctx.strokeRect(c * TILE_SIZE + 0.5, r * TILE_SIZE + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
    }
  }

  ctx.fillStyle = "#5ec43d";
  ctx.fillRect(
    receptionZone.col * TILE_SIZE,
    receptionZone.row * TILE_SIZE,
    receptionZone.w * TILE_SIZE,
    receptionZone.h * TILE_SIZE
  );
  ctx.strokeStyle = "#17420e";
  ctx.lineWidth = 3;
  ctx.strokeRect(
    receptionZone.col * TILE_SIZE + 1.5,
    receptionZone.row * TILE_SIZE + 1.5,
    receptionZone.w * TILE_SIZE - 3,
    receptionZone.h * TILE_SIZE - 3
  );
  ctx.fillStyle = "#ffffff";
  ctx.font = '20px "Press Start 2P", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    "🛎️",
    receptionZone.col * TILE_SIZE + (receptionZone.w * TILE_SIZE) / 2,
    receptionZone.row * TILE_SIZE + (receptionZone.h * TILE_SIZE) / 2 - 8
  );
  ctx.fillStyle = "#0d1f09";
  ctx.font = '8px "Press Start 2P", monospace';
  ctx.fillText(
    "RECEPCIÓN 5x8",
    receptionZone.col * TILE_SIZE + (receptionZone.w * TILE_SIZE) / 2,
    receptionZone.row * TILE_SIZE + receptionZone.h * TILE_SIZE - 12
  );
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  factoryState.entities.forEach((ent) => {
    const x = ent.col * TILE_SIZE;
    const y = ent.row * TILE_SIZE;
    const w = ent.w * TILE_SIZE;
    const h = ent.h * TILE_SIZE;
    const active =
      ent.kind === "belt" ||
      ent.kind === "source" ||
      ent.kind === "splitter" ||
      hasAdjacentBelt(ent);
    const vis = getMachineVisual(ent.kind, active);
    const emojiToDraw =
      ent.kind === "source" && ent.ingredient ? getIngredientEmoji(ent.ingredient) : vis.emoji;

    ctx.fillStyle = vis.bg;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);

    ctx.strokeStyle = vis.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);

    ctx.fillStyle = vis.badgeBg;
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${ent.w >= 3 ? 22 : ent.w === 2 ? 19 : 14}px "Press Start 2P", monospace`;
    ctx.fillText(emojiToDraw, x + w / 2, y + h / 2 - (ent.kind === "source" ? 3 : 2));

    if (ent.kind === "source" && ent.ingredient && isRawUncooked(ent.ingredient)) {
      ctx.fillStyle = "rgba(72, 187, 72, 0.24)";
      ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    }

    ctx.fillStyle = "#ffd166";
    ctx.font = `${ent.w > 1 || ent.h > 1 ? 9 : 8}px "Press Start 2P", monospace`;
    const dirSymbol = ent.kind === "splitter" ? "↕" : DIRECTIONS[ent.dir].symbol;
    if (ent.w === 1 && ent.h === 1) {
      ctx.fillText(dirSymbol, x + w - 8, y + h - 7);
    } else {
      ctx.fillText(dirSymbol, x + w / 2, y + h - 9);
    }

    if (ent.kind === "source" && ent.ingredient) {
      ctx.fillStyle = isRawUncooked(ent.ingredient) ? "#b7f58c" : "#f7fff7";
      ctx.font = '6px "Press Start 2P", monospace';
      ctx.fillText(ent.ingredient.slice(0, 5), x + w / 2, y + 7);
    }

    if (ent.kind === "prep" && ent.isPreparing) {
      const pct = Math.min(1, ent.prepProgress / prepDuration);
      const barW = w - 12;
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(x + 6, y + h - 22, barW, 6);
      ctx.fillStyle = "#9ef01a";
      ctx.fillRect(x + 6, y + h - 22, Math.floor(barW * pct), 6);

      const leftSec = Math.max(0, Math.ceil(prepDuration - ent.prepProgress));
      ctx.fillStyle = "#ffffff";
      ctx.font = '6px "Press Start 2P", monospace';
      ctx.fillText(`${leftSec}s`, x + w / 2, y + 9);
    }

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  });

  factoryState.itemsOnBelts.forEach((item) => {
    ctx.save();
    const cellX = item.col * TILE_SIZE;
    const cellY = item.row * TILE_SIZE;
    const cx = cellX + TILE_SIZE / 2;
    const cy = cellY + TILE_SIZE / 2;
    const uncooked = item.type === "raw" || isRawUncooked(item.name);

    ctx.beginPath();
    ctx.rect(cellX + 1, cellY + 1, TILE_SIZE - 2, TILE_SIZE - 2);
    ctx.clip();

    if (uncooked) {
      ctx.fillStyle = "rgba(68, 179, 58, 0.35)";
      ctx.fillRect(cellX + 4, cellY + 4, TILE_SIZE - 8, TILE_SIZE - 8);
    }

    ctx.font = '14px "Press Start 2P", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(item.icon, cx, cy + 1);
    ctx.restore();
  });

  if (factoryState.hoverCell && factoryState.selectedTool === "build") {
    const size = getMachineSize(factoryState.selectedKind);
    const valid = canPlaceAt(
      factoryState.hoverCell.col,
      factoryState.hoverCell.row,
      size.w,
      size.h,
      factoryState.selectedKind,
      factoryState.selectedIngredient
    );
    ctx.fillStyle = valid ? "rgba(255, 209, 102, 0.35)" : "rgba(255, 89, 100, 0.35)";
    ctx.fillRect(
      factoryState.hoverCell.col * TILE_SIZE,
      factoryState.hoverCell.row * TILE_SIZE,
      size.w * TILE_SIZE,
      size.h * TILE_SIZE
    );
  }

  ctx.restore();
}

function getCanvasCell(event) {
  const rect = canvasEl.getBoundingClientRect();
  const scaleX = (GRID_COLS * TILE_SIZE) / rect.width;
  const scaleY = (GRID_ROWS * TILE_SIZE) / rect.height;
  const x = (event.clientX - rect.left) * scaleX;
  const y = (event.clientY - rect.top) * scaleY;
  const col = Math.floor(x / TILE_SIZE);
  const row = Math.floor(y / TILE_SIZE);
  if (col < 0 || row < 0 || col >= GRID_COLS || row >= GRID_ROWS) return null;
  return { col, row };
}

canvasEl.addEventListener("pointermove", (event) => {
  const cell = getCanvasCell(event);
  factoryState.hoverCell = cell;
  if (factoryState.isPointerDown && cell) {
    if (factoryState.selectedTool === "build") {
      placeEntity(cell.col, cell.row);
    } else if (factoryState.selectedTool === "erase") {
      eraseAt(cell.col, cell.row);
    }
  }
});

canvasEl.addEventListener("pointerdown", (event) => {
  factoryState.isPointerDown = true;
  const cell = getCanvasCell(event);
  if (!cell) return;
  if (factoryState.selectedTool === "build") {
    placeEntity(cell.col, cell.row);
  } else if (factoryState.selectedTool === "erase") {
    eraseAt(cell.col, cell.row);
  }
});

window.addEventListener("pointerup", () => {
  factoryState.isPointerDown = false;
});

canvasEl.addEventListener("pointerleave", () => {
  factoryState.hoverCell = null;
});

rotateBtnEl.addEventListener("click", () => {
  factoryState.rotation = (factoryState.rotation + 1) % DIRECTIONS.length;
  updateStatusText();
});

outsideBtnEl.addEventListener("click", () => {
  factoryState.outsideOpen = !factoryState.outsideOpen;
  syncPlaneVisibility();
});

if (switchRegisterArrowBtnEl) {
  switchRegisterArrowBtnEl.addEventListener("click", () => {
    if (!factoryState.employee.hired) return;
    factoryState.activeRegister = factoryState.activeRegister === 1 ? 2 : 1;
    syncDoorUI();
    if (factoryState.outsideOpen) {
      renderOutsideUI();
    } else {
      factoryStatusEl.textContent =
        factoryState.activeRegister === 2
          ? `Cambiaste a CAJA 2 (${factoryState.employee.emoji} ${factoryState.employee.name} · Nv.${factoryState.employee.level}).`
          : "Cambiaste a CAJA 1.";
    }
  });
}

if (employeesModalBtnEl) {
  employeesModalBtnEl.addEventListener("click", () => {
    openEmployeesModal();
  });
}

if (closeEmployeesBtnEl) {
  closeEmployeesBtnEl.addEventListener("click", () => {
    closeEmployeesModal();
  });
}

if (employeesModalEl) {
  employeesModalEl.addEventListener("click", (event) => {
    if (event.target === employeesModalEl) {
      closeEmployeesModal();
    }
  });
}

if (tutorialBtnEl) {
  tutorialBtnEl.addEventListener("click", () => {
    openTutorialModal(0);
  });
}

if (closeTutorialBtnEl) {
  closeTutorialBtnEl.addEventListener("click", () => {
    closeTutorialModal();
  });
}

if (tutorialModalEl) {
  tutorialModalEl.addEventListener("click", (event) => {
    if (event.target === tutorialModalEl) {
      closeTutorialModal();
    }
  });
}

if (tutorialPrevBtnEl) {
  tutorialPrevBtnEl.addEventListener("click", () => {
    if (state.tutorialStep > 0) {
      state.tutorialStep -= 1;
      renderTutorialModal();
    }
  });
}

if (tutorialNextBtnEl) {
  tutorialNextBtnEl.addEventListener("click", () => {
    if (state.tutorialStep < TUTORIAL_STEPS.length - 1) {
      state.tutorialStep += 1;
      renderTutorialModal();
    } else {
      closeTutorialModal();
    }
  });
}

if (tutorialLoadSampleBtnEl) {
  tutorialLoadSampleBtnEl.addEventListener("click", () => {
    loadTutorialSampleMenu();
  });
}

if (menuModalBtnEl) {
  menuModalBtnEl.addEventListener("click", () => {
    openMenuModal();
  });
}

if (closeMenuBtnEl) {
  closeMenuBtnEl.addEventListener("click", () => {
    closeMenuModal();
  });
}

if (menuModalEl) {
  menuModalEl.addEventListener("click", (event) => {
    if (event.target === menuModalEl) {
      closeMenuModal();
    }
  });
}

if (addDishFormEl) {
  addDishFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!addDishErrorEl) return;

    const dishId = addDishSelectEl.value;
    const price = Number(addDishPriceEl.value);

    if (!dishId) {
      addDishErrorEl.textContent = "No hay más platillos disponibles para agregar.";
      return;
    }

    if (!price || price <= 0) {
      addDishErrorEl.textContent = "Ingresá un precio mayor a 0.";
      addDishPriceEl.focus();
      return;
    }

    if (price > MAX_DISH_PRICE) {
      addDishErrorEl.textContent = `El precio máximo por comida es $${MAX_DISH_PRICE}.`;
      addDishPriceEl.focus();
      return;
    }

    if (factoryState.xp < ADD_DISH_XP_COST) {
      addDishErrorEl.textContent = `Necesitás ${ADD_DISH_XP_COST} XP para agregar un platillo (tenés ${factoryState.xp} XP).`;
      return;
    }

    const menuItem = MENU_ITEMS.find((m) => m.id === dishId);
    if (!menuItem || state.selectedItems.has(dishId)) return;

    factoryState.xp -= ADD_DISH_XP_COST;
    state.selectedItems.set(dishId, price);
    syncXpUI();
    addDishPriceEl.value = "";
    addDishErrorEl.textContent = "";
    renderMenu();
    updateCounter();
    renderSourcesList();
    updateSourceCounterUI();
    renderMenuModal();
    if (factoryState.outsideOpen) {
      renderOutsideUI();
    }
    outsideFeedbackEl.textContent = `Agregaste ${menuItem.icon} ${menuItem.name} ($${price}) al menú por ${ADD_DISH_XP_COST} XP.`;
  });
}

if (upgradesBtnEl) {
  upgradesBtnEl.addEventListener("click", () => {
    openUpgradesModal();
  });
}

if (closeUpgradesBtnEl) {
  closeUpgradesBtnEl.addEventListener("click", () => {
    closeUpgradesModal();
  });
}

if (upgradesModalEl) {
  upgradesModalEl.addEventListener("click", (event) => {
    if (event.target === upgradesModalEl) {
      closeUpgradesModal();
    }
  });
}

toggleOpenBtnEl.addEventListener("click", () => {
  if (factoryState.restaurantOpen) {
    closeRestaurantQueue();
  } else {
    openRestaurantQueue();
  }
});

document.querySelectorAll(".machine-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    factoryState.selectedTool = "build";
    factoryState.selectedKind = btn.dataset.machine;
    syncToolButtons();
    updateStatusText();
  });
});

toolBuildBtnEl.addEventListener("click", () => {
  factoryState.selectedTool = "build";
  syncToolButtons();
  updateStatusText();
});

toolEraseBtnEl.addEventListener("click", () => {
  factoryState.selectedTool = "erase";
  syncToolButtons();
  updateStatusText();
});

recipesInfoBtnEl.addEventListener("click", () => {
  openRecipesModal();
});

closeRecipesBtnEl.addEventListener("click", () => {
  closeRecipesModal();
});

recipesModalEl.addEventListener("click", (event) => {
  if (event.target === recipesModalEl) {
    closeRecipesModal();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeRecipesModal();
    closeTutorialModal();
    closeEmployeesModal();
    closeUpgradesModal();
    closeMenuModal();
    return;
  }
  if (factoryScreenEl.classList.contains("hidden")) return;
  if (event.key === "r" || event.key === "R") {
    factoryState.rotation = (factoryState.rotation + 1) % DIRECTIONS.length;
    updateStatusText();
  } else if (event.key === "i" || event.key === "I") {
    if (recipesModalEl.classList.contains("hidden")) {
      openRecipesModal();
    } else {
      closeRecipesModal();
    }
  }
});

let lastFrameTime = performance.now();
function gameLoop(now) {
  const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  if (!factoryScreenEl.classList.contains("hidden")) {
    factoryState.spawnTimer += dt;
    if (factoryState.spawnTimer >= 1.2) {
      factoryState.spawnTimer = 0;
      spawnFromSources();
    }

    const moveInterval = getBeltMoveInterval();
    factoryState.moveTimer += dt;
    while (factoryState.moveTimer >= moveInterval) {
      factoryState.moveTimer -= moveInterval;
      moveBelts();
    }

    updateMachines(dt);
    updateOutsideQueue(dt);
    if (!factoryState.outsideOpen) {
      drawGridAndFactory();
    }
  }

  requestAnimationFrame(gameLoop);
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInputEl.value.trim();

  if (!name) {
    errorMsgEl.textContent = "Por favor, escribí un nombre para tu restaurante.";
    nameInputEl.focus();
    return;
  }

  if (state.selectedItems.size === 0) {
    errorMsgEl.textContent = "Elegí al menos 1 comida y asignale un precio.";
    return;
  }

  for (const [id, price] of state.selectedItems.entries()) {
    if (!price || price <= 0) {
      const dish = MENU_ITEMS.find((m) => m.id === id);
      errorMsgEl.textContent = `Asigná un precio válido a ${dish ? dish.name : "la comida elegida"}.`;
      return;
    }
    if (price > MAX_DISH_PRICE) {
      const dish = MENU_ITEMS.find((m) => m.id === id);
      errorMsgEl.textContent = `El precio máximo por comida es $${MAX_DISH_PRICE} (${dish ? dish.name : "comida"}).`;
      return;
    }
  }

  errorMsgEl.textContent = "";
  state.restaurantName = name;
  showSummary();
});

editBtnEl.addEventListener("click", () => {
  summaryPanelEl.classList.add("hidden");
  formEl.classList.remove("hidden");
  nameInputEl.focus();
});

startRestaurantBtnEl.addEventListener("click", () => {
  resetFactory();
  openFactory();
});

updateCounter();
renderMenu();
requestAnimationFrame(gameLoop);