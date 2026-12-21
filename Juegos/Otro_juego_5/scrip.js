const MAX_DISHES = 4;
const INITIAL_BUDGET = 3000;
const PREP_TIME_SECONDS = 10;
const TILE_SIZE = 28;
const GRID_COLS = 60;
const GRID_ROWS = 18;

const MACHINE_COSTS = {
  belt: 5,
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

const state = {
  restaurantName: "",
  selectedItems: new Map()
};

const setupScreenEl = document.getElementById("setup-screen");
const formEl = document.getElementById("setup-form");
const nameInputEl = document.getElementById("restaurant-name");
const menuGridEl = document.getElementById("menu-grid");
const selectedCountEl = document.getElementById("selected-count");
const errorMsgEl = document.getElementById("error-msg");
const summaryPanelEl = document.getElementById("summary-panel");
const summaryNameEl = document.getElementById("summary-name");
const summaryMenuEl = document.getElementById("summary-menu");
const editBtnEl = document.getElementById("edit-btn");
const startRestaurantBtnEl = document.getElementById("start-restaurant-btn");

const factoryScreenEl = document.getElementById("factory-screen");
const factoryRestNameEl = document.getElementById("factory-rest-name");
const factoryMoneyEl = document.getElementById("factory-money");
const factoryServedEl = document.getElementById("factory-served");
const factorySourceCountEl = document.getElementById("factory-source-count");
const rotateBtnEl = document.getElementById("rotate-btn");
const rotateArrowEl = document.getElementById("rotate-arrow");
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
  col: GRID_COLS - 5,
  row: GRID_ROWS - 3,
  w: 5,
  h: 3
};

const factoryState = {
  grid: Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null)),
  entities: [],
  itemsOnBelts: [],
  money: INITIAL_BUDGET,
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
          step="1"
          class="dish-price-input"
          placeholder="Precio"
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
        if (priceInput.value !== "" && currentVal > 0) {
          state.selectedItems.set(item.id, currentVal);
          errorMsgEl.textContent = "";
          renderMenu();
        } else {
          priceInput.focus();
          errorMsgEl.textContent = `Escribí un precio para ${item.name}.`;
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
      price: state.selectedItems.get(item.id)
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
  return { w: 1, h: 1 };
}

function getMachineCost(kind) {
  return MACHINE_COSTS[kind] ?? 0;
}

function updateStatusText() {
  syncRotateArrowUI();
  const dir = DIRECTIONS[factoryState.rotation].symbol;
  if (factoryState.selectedTool === "erase") {
    factoryStatusEl.textContent = "Modo BORRAR: clic o arrastrá para quitar.";
    return;
  }
  if (factoryState.selectedKind === "source") {
    const ing = factoryState.selectedIngredient || "Ingrediente";
    const used = hasSourceForIngredient(ing) ? "1/1 puesta" : "0/1 disponible";
    factoryStatusEl.textContent = `Fuente (${getIngredientEmoji(ing)} ${ing}) ${dir} · ${used}.`;
  } else if (factoryState.selectedKind === "belt") {
    factoryStatusEl.textContent = `Cinta 1x1 ${dir} ($5) · Lleva ingred. y platos.`;
  } else if (factoryState.selectedKind === "mixer") {
    factoryStatusEl.textContent = `Mezclador 2x2 ${dir} ($100) · Masa+Harina=Masa de Pan.`;
  } else if (factoryState.selectedKind === "oven") {
    factoryStatusEl.textContent = `Fundidor 2x2 ${dir} ($120) · Cocina lo crudo antes de usar.`;
  } else if (factoryState.selectedKind === "prep") {
    factoryStatusEl.textContent = `Preparador 3x3 ${dir} ($150) · ${PREP_TIME_SECONDS}s · Solo cocina lo cocido.`;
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
  factoryState.money = INITIAL_BUDGET;
  factoryState.servedCount = 0;
  factoryState.spawnTimer = 0;
  factoryState.moveTimer = 0;
  factoryState.nextEntityId = 1;
  syncMoneyUI();
  syncRotateArrowUI();
  factoryServedEl.textContent = "Entregados: 0";
  updateSourceCounterUI();
}

function openFactory() {
  document.body.classList.add("in-factory");
  setupScreenEl.classList.add("hidden");
  factoryScreenEl.classList.remove("hidden");
  recipesModalEl.classList.add("hidden");
  factoryRestNameEl.textContent = state.restaurantName;
  syncMoneyUI();
  syncRotateArrowUI();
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
    isPreparing: false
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
      if (item.type === "dish" && !isRawUncooked(item.name)) {
        factoryState.money += item.price || 100;
        factoryState.servedCount += 1;
        syncMoneyUI();
        factoryServedEl.textContent = `Entregados: ${factoryState.servedCount}`;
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

  factoryState.entities.forEach((ent) => {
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
        if (ent.prepProgress >= PREP_TIME_SECONDS && !beltBusy && ent.activeDish) {
          const finishedDish = ent.activeDish;
          ent.isPreparing = false;
          ent.prepProgress = 0;
          ent.activeDish = null;
          factoryState.itemsOnBelts.push({
            col: outBelt.col,
            row: outBelt.row,
            type: "dish",
            name: finishedDish.name,
            icon: finishedDish.icon,
            price: finishedDish.price
          });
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
  ctx.font = '18px "Press Start 2P", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    "🛎️",
    receptionZone.col * TILE_SIZE + (receptionZone.w * TILE_SIZE) / 2,
    receptionZone.row * TILE_SIZE + (receptionZone.h * TILE_SIZE) / 2 - 6
  );
  ctx.fillStyle = "#0d1f09";
  ctx.font = '7px "Press Start 2P", monospace';
  ctx.fillText(
    "RECEPCIÓN",
    receptionZone.col * TILE_SIZE + (receptionZone.w * TILE_SIZE) / 2,
    receptionZone.row * TILE_SIZE + receptionZone.h * TILE_SIZE - 10
  );
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  factoryState.entities.forEach((ent) => {
    const x = ent.col * TILE_SIZE;
    const y = ent.row * TILE_SIZE;
    const w = ent.w * TILE_SIZE;
    const h = ent.h * TILE_SIZE;
    const active = ent.kind === "belt" || ent.kind === "source" || hasAdjacentBelt(ent);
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
    ctx.font = `${ent.w >= 3 ? 22 : ent.w === 2 ? 19 : 13}px "Press Start 2P", monospace`;
    ctx.fillText(emojiToDraw, x + w / 2, y + h / 2 - (ent.kind === "source" ? 3 : 2));

    if (ent.kind === "source" && ent.ingredient && isRawUncooked(ent.ingredient)) {
      ctx.fillStyle = "rgba(72, 187, 72, 0.24)";
      ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    }

    ctx.fillStyle = "#ffd166";
    ctx.font = `${ent.w > 1 ? 10 : 8}px "Press Start 2P", monospace`;
    const dirSymbol = DIRECTIONS[ent.dir].symbol;
    if (ent.w === 1 && ent.h === 1) {
      ctx.fillText(dirSymbol, x + w - 8, y + h - 7);
    } else {
      ctx.fillText(dirSymbol, x + w / 2, y + h - 10);
    }

    if (ent.kind === "source" && ent.ingredient) {
      ctx.fillStyle = isRawUncooked(ent.ingredient) ? "#b7f58c" : "#f7fff7";
      ctx.font = '6px "Press Start 2P", monospace';
      ctx.fillText(ent.ingredient.slice(0, 5), x + w / 2, y + 7);
    }

    if (ent.kind === "prep" && ent.isPreparing) {
      const pct = Math.min(1, ent.prepProgress / PREP_TIME_SECONDS);
      const barW = w - 12;
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(x + 6, y + h - 22, barW, 6);
      ctx.fillStyle = "#9ef01a";
      ctx.fillRect(x + 6, y + h - 22, Math.floor(barW * pct), 6);

      const leftSec = Math.max(0, Math.ceil(PREP_TIME_SECONDS - ent.prepProgress));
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

window.addEventListener("keydown", (event) => {
  if (!factoryScreenEl.classList.contains("hidden")) {
    const key = event.key.toLowerCase();
    if (key === "r") {
      factoryState.rotation = (factoryState.rotation + 1) % DIRECTIONS.length;
      updateStatusText();
    } else if (key === "i") {
      if (recipesModalEl.classList.contains("hidden")) {
        openRecipesModal();
      } else {
        closeRecipesModal();
      }
    } else if (key === "escape" && !recipesModalEl.classList.contains("hidden")) {
      closeRecipesModal();
    }
  }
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

document.querySelectorAll(".machine-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    factoryState.selectedTool = "build";
    factoryState.selectedKind = btn.dataset.machine;
    syncToolButtons();
    renderSourcesList();
    updateStatusText();
  });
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

startRestaurantBtnEl.addEventListener("click", () => {
  resetFactory();
  openFactory();
});

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const cleanName = nameInputEl.value.trim();

  if (!cleanName) {
    errorMsgEl.textContent = "Ingresá un nombre para tu restaurante.";
    nameInputEl.focus();
    return;
  }

  if (state.selectedItems.size === 0) {
    errorMsgEl.textContent = "Elegí al menos 1 plato y poné su precio.";
    return;
  }

  if (state.selectedItems.size > MAX_DISHES) {
    errorMsgEl.textContent = `Solo podés elegir hasta ${MAX_DISHES} platillos.`;
    return;
  }

  const priceInputs = menuGridEl.querySelectorAll(".dish-price-input");
  for (const input of priceInputs) {
    if (input.value !== "" && Number(input.value) <= 0) {
      errorMsgEl.textContent = "El precio debe ser mayor a 0.";
      input.focus();
      return;
    }
  }

  state.restaurantName = cleanName;
  errorMsgEl.textContent = "";
  showSummary();
});

editBtnEl.addEventListener("click", () => {
  summaryPanelEl.classList.add("hidden");
  formEl.classList.remove("hidden");
  nameInputEl.focus();
});

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.25, (now - lastTime) / 1000);
  lastTime = now;

  if (!factoryScreenEl.classList.contains("hidden")) {
    factoryState.spawnTimer += dt;
    factoryState.moveTimer += dt;

    if (factoryState.spawnTimer >= 1.4) {
      factoryState.spawnTimer = 0;
      spawnFromSources();
    }

    if (factoryState.moveTimer >= 0.35) {
      factoryState.moveTimer = 0;
      moveBelts();
    }

    updateMachines(dt);
    drawGridAndFactory();
  }

  requestAnimationFrame(loop);
}

updateCounter();
renderMenu();
requestAnimationFrame(loop);