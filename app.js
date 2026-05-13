const sortDescriptions = {
  popular: "人気度が高い順に表示します。",
  cheap: "値段が安い順に表示します。",
  calorieEfficiency: "1円当たりのカロリーが高い順に表示します。",
  highRated: "評価点が高い順に表示します。"
};

let menuData = loadMenuData();
let currentSort = "popular";

const tabButtons = document.getElementById("tabButtons");
const sortDescription = document.getElementById("sortDescription");
const menuGrid = document.getElementById("menuGrid");
const menuSelect = document.getElementById("menuSelect");
const ratingSelect = document.getElementById("rating");
const lowTagContainer = document.getElementById("lowTagContainer");
const reviewForm = document.getElementById("reviewForm");
const formMessage = document.getElementById("formMessage");

function sortMenu(items, type) {
  const cloned = [...items].filter((item) => item.available);
  if (type === "popular") {
    return cloned.sort((a, b) => b.popularityScore - a.popularityScore);
  }
  if (type === "cheap") {
    return cloned.sort((a, b) => a.price - b.price);
  }
  if (type === "calorieEfficiency") {
    return cloned.sort((a, b) => caloriePerYen(b) - caloriePerYen(a));
  }
  return cloned.sort((a, b) => toDisplayRating(b) - toDisplayRating(a));
}

function topLowTags(item) {
  const entries = Object.entries(item.lowTags || {});
  if (!entries.length) {
    return [];
  }
  return entries.sort((a, b) => b[1] - a[1]).slice(0, 3);
}

function renderMenu() {
  const sorted = sortMenu(menuData, currentSort);
  sortDescription.textContent = sortDescriptions[currentSort];

  menuGrid.innerHTML = sorted
    .map((item) => {
      const rating = toDisplayRating(item).toFixed(2);
      const perYen = caloriePerYen(item).toFixed(2);
      const tags = topLowTags(item);
      return `
      <article class="card">
        <h3>${item.name}</h3>
        <p class="meta">カテゴリ: ${item.category}</p>
        <p class="meta">値段: ${item.price}円</p>
        <p class="meta">カロリー: ${item.calories}kcal</p>
        <p class="meta">1円当たり: ${perYen}kcal</p>
        <p class="meta">人気度: ${item.popularityScore}</p>
        <p class="meta">評価: ${rating} (${item.ratingCount}件)</p>
        <div class="low-tags">
          ${
            tags.length
              ? tags
                  .map(([tag, count]) => `<span class="low-tag">${tag}: ${count}</span>`)
                  .join("")
              : "<span class='low-tag'>低評価タグなし</span>"
          }
        </div>
      </article>`;
    })
    .join("");
}

function renderSelectOptions() {
  menuSelect.innerHTML = menuData
    .filter((item) => item.available)
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join("");
}

function renderLowTagCheckboxes() {
  lowTagContainer.innerHTML = LOW_RATING_TAGS
    .map(
      (tag, idx) => `
      <label class="tag-item">
        <input type="checkbox" name="lowTag" value="${tag}" id="lowTag${idx}" />
        <span>${tag}</span>
      </label>`
    )
    .join("");
}

function setTabState() {
  [...tabButtons.querySelectorAll(".tab")].forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.sort === currentSort);
  });
}

tabButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button.tab");
  if (!button) {
    return;
  }
  currentSort = button.dataset.sort;
  setTabState();
  renderMenu();
});

reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const itemId = menuSelect.value;
  const rating = Number(ratingSelect.value);
  const selectedTags = [...document.querySelectorAll("input[name='lowTag']:checked")].map(
    (el) => el.value
  );

  const item = menuData.find((menu) => menu.id === itemId);
  if (!item) {
    formMessage.textContent = "対象メニューが見つかりません。";
    return;
  }

  item.totalRating += rating;
  item.ratingCount += 1;
  item.popularityScore += 1;

  if (rating <= 2) {
    selectedTags.forEach((tag) => {
      item.lowTags[tag] = (item.lowTags[tag] || 0) + 1;
    });
  }

  saveMenuData(menuData);
  reviewForm.reset();
  ratingSelect.value = "3";
  formMessage.textContent = `「${item.name}」に評価を登録しました。`;
  renderMenu();
});

renderLowTagCheckboxes();
renderSelectOptions();
setTabState();
renderMenu();
