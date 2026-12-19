"use strict";

const STORAGE_KEY = "stylesync_wardrobe_v1";
const OUTFIT_KEY = "stylesync_outfits_v1";
let wardrobe = loadWardrobe();
let outfitCount = Number(localStorage.getItem(OUTFIT_KEY)) || 0;
let toastTimer;

function loadWardrobe() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}

function saveWardrobe() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wardrobe));
    renderAll();
  } catch {
    showToast("Browser storage is full. Remove an item and try again.");
  }
}

function saveOutfitCount() {
  localStorage.setItem(OUTFIT_KEY, String(outfitCount));
  $("outfitCount").textContent = outfitCount;
}

const $ = id => document.getElementById(id);

function safeImageURL(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function getIcon(category) {
  return ({Top:"👕",Bottom:"👖",Shoes:"👟",Outerwear:"🧥",Accessory:"🕶️"})[category] || "✦";
}

function navigate(page) {
  document.querySelectorAll(".page").forEach(section => section.classList.toggle("active-page", section.id === page));
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  $("currentPage").textContent = page.toUpperCase();
  $("sidebar").classList.remove("open");
}

document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
$("menuToggle").addEventListener("click", () => $("sidebar").classList.toggle("open"));

function openModal() { $("addModal").classList.remove("hidden"); $("itemName").focus(); }
function closeModal() { $("addModal").classList.add("hidden"); $("itemForm").reset(); }
$("openAdd").addEventListener("click", openModal);
$("closeModal").addEventListener("click", closeModal);
$("addModal").addEventListener("click", event => { if (event.target === $("addModal")) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

$("itemForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("itemName").value.trim();
  const imageInput = $("itemImage").value.trim();
  if (!name) return showToast("Please enter an item name.");
  if (wardrobe.length >= 500) return showToast("Wardrobe limit reached.");
  const image = imageInput ? safeImageURL(imageInput) : "";
  if (imageInput && !image) return showToast("Please enter a valid HTTP or HTTPS image URL.");

  const item = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    name,
    category: $("itemCategory").value,
    color: $("itemColor").value,
    occasion: $("itemOccasion").value,
    image,
    createdAt: Date.now()
  };
  wardrobe.unshift(item);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wardrobe));
  } catch {
    wardrobe.shift();
    return showToast("Storage full. Remove some items and try again.");
  }
  closeModal();
  renderAll();
  showToast("Added to your wardrobe!");
});

function deleteItem(id) {
  const item = wardrobe.find(entry => entry.id === id);
  if (!item || !confirm(`Remove "${item.name}" from your wardrobe?`)) return;
  wardrobe = wardrobe.filter(entry => entry.id !== id);
  saveWardrobe();
  showToast("Item removed.");
}

function addItemImage(container, item) {
  if (!item.image) {
    container.textContent = getIcon(item.category);
    return;
  }
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;
  img.loading = "lazy";
  img.referrerPolicy = "no-referrer";
  img.addEventListener("error", () => {
    img.remove();
    container.textContent = getIcon(item.category);
  });
  container.appendChild(img);
}

function createItemCard(item, deletable = true) {
  const card = createElement("article", "item-card");
  const imageContainer = createElement("div", "item-image");
  addItemImage(imageContainer, item);
  const info = createElement("div", "item-info");
  info.appendChild(createElement("h3", "", item.name));
  const meta = createElement("div", "item-meta");
  meta.append(createElement("span", "", item.category), createElement("span", "", item.color));
  info.appendChild(meta);
  if (deletable) {
    const remove = createElement("button", "delete-btn", "✕ Remove item");
    remove.type = "button";
    remove.addEventListener("click", () => deleteItem(item.id));
    info.appendChild(remove);
  }
  card.append(imageContainer, info);
  return card;
}

function renderWardrobe() {
  const container = $("wardrobeItems");
  const search = $("searchInput").value.toLowerCase().trim();
  const category = $("categoryFilter").value;
  container.replaceChildren();
  const filtered = wardrobe.filter(item =>
    (item.name.toLowerCase().includes(search) || item.color.toLowerCase().includes(search)) &&
    (category === "all" || item.category === category)
  );
  if (!filtered.length) {
    container.appendChild(createElement("div", "empty-state",
      wardrobe.length ? "No matching items found." : "Your wardrobe is empty. Add your first clothing item!"));
    return;
  }
  filtered.forEach(item => container.appendChild(createItemCard(item)));
}
$("searchInput").addEventListener("input", renderWardrobe);
$("categoryFilter").addEventListener("change", renderWardrobe);

function renderDashboard() {
  $("totalCount").textContent = wardrobe.length;
  $("topCount").textContent = wardrobe.filter(item => item.category === "Top").length;
  $("bottomCount").textContent = wardrobe.filter(item => item.category === "Bottom").length;
  $("outfitCount").textContent = outfitCount;
  const recent = $("recentItems");
  recent.replaceChildren();
  if (!wardrobe.length) {
    recent.appendChild(createElement("div", "empty-state", "Your wardrobe is waiting for its first piece. Add some clothes to get started."));
    return;
  }
  wardrobe.slice(0, 4).forEach(item => recent.appendChild(createItemCard(item, false)));
}

function renderAll() { renderWardrobe(); renderDashboard(); }

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const neutralColors = ["Black","White","Grey","Beige","Brown","Navy"];
function colorScore(items) {
  const colors = items.map(item => item.color);
  const unique = [...new Set(colors)];
  if (unique.length === 1) return 2;
  let score = 0;
  if (colors.some(color => neutralColors.includes(color))) score += 3;
  if (unique.length <= 3) score += 2; else score -= 2;
  const bold = ["Red","Orange","Yellow","Purple","Pink"];
  if (colors.filter(color => bold.includes(color)).length > 2) score -= 3;
  return score;
}

function matchesOccasion(item, occasion) {
  return occasion === "Any" || item.occasion === "Any" || item.occasion === occasion;
}

function generateOutfit() {
  if (wardrobe.length < 2) {
    showToast("Add at least two clothing items first.");
    navigate("wardrobe");
    return;
  }
  const occasion = $("occasion").value;
  const mood = $("styleMood").value;
  const eligible = wardrobe.filter(item => matchesOccasion(item, occasion));
  const tops = eligible.filter(item => item.category === "Top");
  const bottoms = eligible.filter(item => item.category === "Bottom");
  if (!tops.length || !bottoms.length) {
    showToast("Add at least one top and one bottom for this occasion.");
    return;
  }
  const shoes = eligible.filter(item => item.category === "Shoes");
  const outerwear = eligible.filter(item => item.category === "Outerwear");
  const accessories = eligible.filter(item => item.category === "Accessory");
  let bestOutfit = null, bestScore = -Infinity;

  for (let attempt = 0; attempt < 100; attempt++) {
    const selected = [shuffle(tops)[0], shuffle(bottoms)[0]];
    if (shoes.length && Math.random() < .8) selected.push(shuffle(shoes)[0]);
    if (outerwear.length && Math.random() < .4) selected.push(shuffle(outerwear)[0]);
    if (accessories.length && Math.random() < .5) selected.push(shuffle(accessories)[0]);
    let score = colorScore(selected);
    if (new Set(selected.map(item => item.id)).size !== selected.length) score -= 10;
    if (mood === "Minimal") {
      score += selected.length === 2 ? 3 : 0;
      score += selected.every(item => neutralColors.includes(item.color)) ? 4 : 0;
    }
    if (mood === "Bold") score += selected.filter(item => !neutralColors.includes(item.color)).length * 2;
    if (mood === "Comfort") score += selected.length === 2 ? 4 : 0;
    if (score > bestScore) { bestScore = score; bestOutfit = selected; }
  }
  displayOutfit(bestOutfit, occasion, mood);
}

function displayOutfit(items, occasion, mood) {
  const container = $("outfitItems");
  container.replaceChildren();
  items.forEach(item => {
    const piece = createElement("div", "outfit-piece");
    const image = createElement("div", "item-image");
    addItemImage(image, item);
    const info = createElement("p");
    info.appendChild(createElement("strong", "", item.name));
    info.appendChild(document.createElement("br"));
    info.appendChild(createElement("small", "", item.category));
    piece.append(image, info);
    container.appendChild(piece);
  });
  const titles = {Casual:"Your everyday look.",Formal:"Smart and sophisticated.",Party:"Ready for the spotlight.",Sport:"Move in style.",Any:"A fresh style combination."};
  $("outfitTitle").textContent = titles[occasion] || "Your new look.";
  $("outfitDescription").textContent = `${mood} style · ${occasion} occasion. This combination was selected from your wardrobe with colour coordination in mind.`;
  $("regenerateBtn").classList.remove("hidden");
  outfitCount++;
  saveOutfitCount();
  showToast("Your outfit is ready!");
}

$("generateBtn").addEventListener("click", generateOutfit);
$("regenerateBtn").addEventListener("click", generateOutfit);
renderAll();
saveOutfitCount();
