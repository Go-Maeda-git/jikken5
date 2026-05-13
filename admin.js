let adminMenuData = loadMenuData();

const adminTableWrap = document.getElementById("adminTableWrap");
const saveAdminChanges = document.getElementById("saveAdminChanges");
const resetSample = document.getElementById("resetSample");
const adminMessage = document.getElementById("adminMessage");
const addMenuForm = document.getElementById("addMenuForm");

function renderAdminTable() {
  const rows = adminMenuData
    .map(
      (item) => `
      <tr data-id="${item.id}">
        <td>${item.name}</td>
        <td><input type="text" data-field="category" value="${item.category}" /></td>
        <td><input type="number" min="1" data-field="price" value="${item.price}" /></td>
        <td><input type="number" min="1" data-field="calories" value="${item.calories}" /></td>
        <td><input type="number" min="0" data-field="popularityScore" value="${item.popularityScore}" /></td>
        <td>
          <select data-field="available">
            <option value="true" ${item.available ? "selected" : ""}>はい</option>
            <option value="false" ${!item.available ? "selected" : ""}>いいえ</option>
          </select>
        </td>
      </tr>`
    )
    .join("");

  adminTableWrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>メニュー名</th>
          <th>カテゴリ</th>
          <th>値段</th>
          <th>カロリー</th>
          <th>人気度</th>
          <th>販売中</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function collectTableValues() {
  const rows = [...adminTableWrap.querySelectorAll("tbody tr")];
  rows.forEach((row) => {
    const id = row.dataset.id;
    const target = adminMenuData.find((item) => item.id === id);
    if (!target) {
      return;
    }

    const category = row.querySelector("[data-field='category']").value.trim();
    const price = Number(row.querySelector("[data-field='price']").value);
    const calories = Number(row.querySelector("[data-field='calories']").value);
    const popularityScore = Number(row.querySelector("[data-field='popularityScore']").value);
    const available = row.querySelector("[data-field='available']").value === "true";

    target.category = category || target.category;
    target.price = Math.max(1, price);
    target.calories = Math.max(1, calories);
    target.popularityScore = Math.max(0, popularityScore);
    target.available = available;
  });
}

saveAdminChanges.addEventListener("click", () => {
  collectTableValues();
  saveMenuData(adminMenuData);
  adminMessage.textContent = "変更を保存しました。利用者画面に反映されます。";
  renderAdminTable();
});

resetSample.addEventListener("click", () => {
  adminMenuData = structuredClone(SAMPLE_MENU);
  saveMenuData(adminMenuData);
  adminMessage.textContent = "サンプルデータに戻しました。";
  renderAdminTable();
});

addMenuForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("newName").value.trim();
  const category = document.getElementById("newCategory").value.trim();
  const price = Number(document.getElementById("newPrice").value);
  const calories = Number(document.getElementById("newCalories").value);
  const popularityScore = Number(document.getElementById("newPopularity").value);
  const available = document.getElementById("newAvailable").value === "true";

  if (!name || !category || price <= 0 || calories <= 0 || popularityScore < 0) {
    adminMessage.textContent = "入力値を確認してください。";
    return;
  }

  adminMenuData.push({
    id: `m${Date.now()}`,
    name,
    category,
    price,
    calories,
    popularityScore,
    totalRating: 0,
    ratingCount: 0,
    available,
    lowTags: {}
  });

  saveMenuData(adminMenuData);
  adminMessage.textContent = `「${name}」を追加しました。`;
  addMenuForm.reset();
  document.getElementById("newPopularity").value = "0";
  renderAdminTable();
});

renderAdminTable();
