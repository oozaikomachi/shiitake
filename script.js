{\rtf1\ansi\ansicpg932\cocoartf2761
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 /* =========================\
   \uc0\u12480 \u12511 \u12540 \u12487 \u12540 \u12479 \
========================= */\
\
// \uc0\u12524 \u12471 \u12500 \
const recipes = [\
  \{\
    id: 1,\
    title: "\uc0\u21407 \u26408 \u26894 \u33592 \u12398 \u12496 \u12479 \u12540 \u37284 \u27833 \u28988 \u12365 ",\
    category: "\uc0\u21644 \u39135 ",\
    difficulty: "\uc0\u31777 \u21336 ",\
    time: 15,\
    description: "\uc0\u26894 \u33592 \u12398 \u26088 \u21619 \u12434 \u12471 \u12531 \u12503 \u12523 \u12395 \u27005 \u12375 \u12416 \u23450 \u30058 \u12524 \u12471 \u12500 \u12290 ",\
    ingredients: ["\uc0\u26894 \u33592 ", "\u12496 \u12479 \u12540 ", "\u37284 \u27833 "],\
    steps: [\
      "\uc0\u26894 \u33592 \u12398 \u30707 \u12389 \u12365 \u12434 \u20999 \u12427 ",\
      "\uc0\u12501 \u12521 \u12452 \u12497 \u12531 \u12391 \u28988 \u12367 ",\
      "\uc0\u12496 \u12479 \u12540 \u12392 \u37284 \u27833 \u12434 \u21152 \u12360 \u12427 "\
    ]\
  \},\
  \{\
    id: 2,\
    title: "\uc0\u26894 \u33592 \u12383 \u12387 \u12407 \u12426 \u28810 \u12365 \u36796 \u12415 \u12372 \u39151 ",\
    category: "\uc0\u21644 \u39135 ",\
    difficulty: "\uc0\u26222 \u36890 ",\
    time: 45,\
    description: "\uc0\u25147 \u12375 \u27713 \u12434 \u27963 \u12363 \u12375 \u12383 \u39321 \u12426 \u39640 \u12356 \u19968 \u21697 \u12290 ",\
    ingredients: ["\uc0\u31859 ", "\u20094 \u29157 \u26894 \u33592 ", "\u20154 \u21442 ", "\u37284 \u27833 "],\
    steps: [\
      "\uc0\u26894 \u33592 \u12434 \u25147 \u12377 ",\
      "\uc0\u26448 \u26009 \u12434 \u20999 \u12427 ",\
      "\uc0\u28810 \u39151 \u22120 \u12391 \u28810 \u12367 "\
    ]\
  \}\
];\
\
// \uc0\u21830 \u21697 \
const products = [\
  \{\
    id: 1,\
    name: "\uc0\u22823 \u20998 \u30476 \u29987  \u21407 \u26408 \u29983 \u26894 \u33592 ",\
    category: "\uc0\u29983 \u26894 \u33592 ",\
    price: 980,\
    producer: "\uc0\u20304 \u34276 \u21407 \u26408 \u22290 \u65288 \u31481 \u30000 \u24066 \u65289 "\
  \},\
  \{\
    id: 2,\
    name: "\uc0\u20094 \u29157 \u26894 \u33592  \u19978 \u12393 \u12435 \u12371 ",\
    category: "\uc0\u20094 \u29157 \u26894 \u33592 ",\
    price: 1980,\
    producer: "\uc0\u23665 \u30000 \u26894 \u33592 \u22290 \u65288 \u26085 \u30000 \u24066 \u65289 "\
  \}\
];\
\
// \uc0\u29983 \u29987 \u32773 \
const producers = [\
  \{\
    id: 1,\
    name: "\uc0\u20304 \u34276 \u21407 \u26408 \u22290 ",\
    area: "\uc0\u22823 \u20998 \u30476 \u31481 \u30000 \u24066 ",\
    history: "\uc0\u21407 \u26408 \u26685 \u22521 \u27508 32\u24180 ",\
    message: "\uc0\u23665 \u12392 \u21521 \u12365 \u21512 \u12356 \u12289 \u19968 \u26412 \u19968 \u26412 \u32946 \u12390 \u12390 \u12356 \u12414 \u12377 \u12290 "\
  \},\
  \{\
    id: 2,\
    name: "\uc0\u23665 \u30000 \u26894 \u33592 \u22290 ",\
    area: "\uc0\u22823 \u20998 \u30476 \u26085 \u30000 \u24066 ",\
    history: "\uc0\u21407 \u26408 \u26685 \u22521 \u27508 25\u24180 ",\
    message: "\uc0\u39321 \u12426 \u12392 \u26088 \u21619 \u12434 \u22823 \u20999 \u12395 \u12375 \u12390 \u12356 \u12414 \u12377 \u12290 "\
  \}\
];\
\
/* =========================\
   \uc0\u29366 \u24907 \u31649 \u29702 \
========================= */\
let cart = [];\
let userPoints = 0;\
let growthStage = 0;\
let days = 0;\
let humidity = 0;\
let temperature = 0;\
\
/* =========================\
   \uc0\u12524 \u12471 \u12500 \u34920 \u31034 \
========================= */\
function renderRecipes(list) \{\
  const grid = document.getElementById("recipeGrid");\
  grid.innerHTML = "";\
\
  list.forEach(r => \{\
    const card = document.createElement("div");\
    card.className = "recipe-card";\
    card.innerHTML = `\
      <h3>$\{r.title\}</h3>\
      <p>$\{r.description\}</p>\
      <p>\uc0\u35519 \u29702 \u26178 \u38291 \u65306 $\{r.time\}\u20998  / \u38627 \u26131 \u24230 \u65306 $\{r.difficulty\}</p>\
      <button class="btn btn-secondary">\uc0\u35443 \u32048 </button>\
    `;\
    card.querySelector("button").onclick = () => openRecipeModal(r);\
    grid.appendChild(card);\
  \});\
\}\
\
function openRecipeModal(recipe) \{\
  const modal = document.getElementById("recipeModal");\
  const detail = document.getElementById("recipeDetails");\
\
  detail.innerHTML = `\
    <h2>$\{recipe.title\}</h2>\
    <p>$\{recipe.description\}</p>\
    <h4>\uc0\u26448 \u26009 </h4>\
    <ul>$\{recipe.ingredients.map(i => `<li>$\{i\}</li>`).join("")\}</ul>\
    <h4>\uc0\u20316 \u12426 \u26041 </h4>\
    <ol>$\{recipe.steps.map(s => `<li>$\{s\}</li>`).join("")\}</ol>\
  `;\
\
  modal.classList.add("active");\
\}\
\
/* =========================\
   \uc0\u21830 \u21697  & \u12459 \u12540 \u12488 \
========================= */\
function renderProducts(list) \{\
  const grid = document.getElementById("productGrid");\
  grid.innerHTML = "";\
\
  list.forEach(p => \{\
    const card = document.createElement("div");\
    card.className = "product-card";\
    card.innerHTML = `\
      <h3>$\{p.name\}</h3>\
      <p>$\{p.producer\}</p>\
      <p>\'a5$\{p.price.toLocaleString()\}</p>\
      <button class="btn btn-primary">\uc0\u29987 \u22320 \u30452 \u36865 \u12391 \u27880 \u25991 </button>\
    `;\
    card.querySelector("button").onclick = () => addToCart(p);\
    grid.appendChild(card);\
  \});\
\}\
\
function addToCart(product) \{\
  cart.push(product);\
  document.getElementById("cartBadge").textContent = cart.length;\
\}\
\
function renderCart() \{\
  const items = document.getElementById("cartItems");\
  items.innerHTML = "";\
\
  if (cart.length === 0) \{\
    items.innerHTML = `<p class="empty-message">\uc0\u12459 \u12540 \u12488 \u12395 \u21830 \u21697 \u12364 \u12354 \u12426 \u12414 \u12379 \u12435 </p>`;\
    return;\
  \}\
\
  let subtotal = 0;\
\
  cart.forEach(p => \{\
    subtotal += p.price;\
    const div = document.createElement("div");\
    div.textContent = `$\{p.name\} \'a5$\{p.price\}`;\
    items.appendChild(div);\
  \});\
\
  document.getElementById("cartSubtotal").textContent = `\'a5$\{subtotal\}`;\
  document.getElementById("cartTotal").textContent = `\'a5$\{subtotal\}`;\
  document.getElementById("earnPoints").textContent = `$\{Math.floor(subtotal / 100) * 5\}P`;\
\}\
\
/* =========================\
   \uc0\u12509 \u12452 \u12531 \u12488 \
========================= */\
function updatePoints(amount) \{\
  userPoints += amount;\
  document.getElementById("userPointsBadge").textContent = userPoints;\
  document.getElementById("currentPoints").textContent = userPoints;\
\}\
\
/* =========================\
   \uc0\u29983 \u29987 \u32773 \
========================= */\
function renderProducers() \{\
  const grid = document.getElementById("producersGrid");\
  grid.innerHTML = "";\
\
  producers.forEach(p => \{\
    const card = document.createElement("div");\
    card.className = "producer-card";\
    card.innerHTML = `\
      <h3>$\{p.name\}</h3>\
      <p>$\{p.area\}</p>\
      <button class="btn btn-secondary">\uc0\u35443 \u32048 </button>\
    `;\
    card.querySelector("button").onclick = () => openProducerModal(p);\
    grid.appendChild(card);\
  \});\
\}\
\
function openProducerModal(p) \{\
  const modal = document.getElementById("producerModal");\
  const detail = document.getElementById("producerDetails");\
\
  detail.innerHTML = `\
    <h2>$\{p.name\}</h2>\
    <p>$\{p.area\}</p>\
    <p>$\{p.history\}</p>\
    <blockquote>$\{p.message\}</blockquote>\
  `;\
\
  modal.classList.add("active");\
\}\
\
/* =========================\
   AR\uc0\u32946 \u25104 \u12471 \u12511 \u12517 \u12524 \u12540 \u12471 \u12519 \u12531 \
========================= */\
function updateGrowth() \{\
  growthStage = Math.min(growthStage + 1, 5);\
  days += 7;\
  humidity = Math.min(humidity + 15, 100);\
  temperature = 10 + Math.floor(Math.random() * 10);\
\
  document.getElementById("progressFill").style.width = `$\{growthStage * 20\}%`;\
  document.getElementById("progressText").textContent = `\uc0\u25104 \u38263 \u27573 \u38542 : $\{growthStage\} / 5`;\
  document.getElementById("humidityValue").textContent = `$\{humidity\}%`;\
  document.getElementById("temperatureValue").textContent = `$\{temperature\}\'b0C`;\
  document.getElementById("daysValue").textContent = `$\{days\}\uc0\u26085 `;\
\}\
\
document.getElementById("waterBtn").onclick = updateGrowth;\
document.getElementById("timelapseBtn").onclick = updateGrowth;\
document.getElementById("resetBtn").onclick = () => \{\
  growthStage = days = humidity = temperature = 0;\
  updateGrowth();\
\};\
\
/* =========================\
   \uc0\u12514 \u12540 \u12480 \u12523 \u21046 \u24481 \
========================= */\
document.querySelectorAll(".modal-close").forEach(btn => \{\
  btn.onclick = () => btn.closest(".modal").classList.remove("active");\
\});\
\
document.getElementById("cartBtn").onclick = () => \{\
  renderCart();\
  document.getElementById("cartModal").classList.add("active");\
\};\
\
document.getElementById("pointsBtn").onclick = () => \{\
  document.getElementById("pointsModal").classList.add("active");\
\};\
\
/* =========================\
   \uc0\u21021 \u26399 \u21270 \
========================= */\
document.addEventListener("DOMContentLoaded", () => \{\
  renderRecipes(recipes);\
  renderProducts(products);\
  renderProducers();\
  updatePoints(0);\
\});\
}