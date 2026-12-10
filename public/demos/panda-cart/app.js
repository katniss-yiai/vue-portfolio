const drinks = [
  { id: "black-tea", name: "紅茶", price: 35 },
  { id: "green-tea", name: "綠茶", price: 35 },
  { id: "milk-tea", name: "奶茶", price: 55 },
  { id: "matcha", name: "抹茶", price: 65 },
  { id: "oolong", name: "烏龍茶", price: 45 },
  { id: "qing-tea", name: "青茶", price: 40 }
];

const storageKey = "panda-vending-cart-v1";
const money = amount => `NT$${amount.toLocaleString("zh-TW")}`;
const byId = id => document.getElementById(id);
const menu = byId("menu");
const items = byId("items");
const clearButton = byId("clear");
const checkoutButton = byId("checkout");
const dialog = byId("confirmation");
const status = byId("status");
let quantities = loadCart();
let confirmAction;

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return Object.fromEntries(drinks.flatMap(({ id }) => {
      const quantity = stored?.[id];
      return Number.isSafeInteger(quantity) && quantity > 0 ? [[id, quantity]] : [];
    }));
  } catch {
    return {};
  }
}

function cartSummary() {
  const lines = drinks.filter(({ id }) => quantities[id]).map(drink => ({
    ...drink,
    quantity: quantities[drink.id],
    subtotal: drink.price * quantities[drink.id]
  }));
  const cups = lines.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = lines.reduce((sum, item) => sum + item.subtotal, 0);
  const discount = subtotal >= 200 ? 20 : 0;
  return { lines, cups, subtotal, discount, total: subtotal - discount };
}

function saveAndRender(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(quantities));
  } catch {
    message += "。瀏覽器目前無法儲存購物車";
  }
  renderCart();
  status.textContent = message;
}

function changeQuantity(drink, change) {
  const quantity = (quantities[drink.id] ?? 0) + change;
  if (quantity > 0) {
    quantities[drink.id] = quantity;
  } else {
    delete quantities[drink.id];
  }
  saveAndRender(`${drink.name}已加入 ${quantity} 杯`);
}

function renderMenu() {
  menu.innerHTML = drinks.map((drink, index) => `
    <article class="drink">
      <div class="drink-image" aria-hidden="true" style="--column:${(index % 3) * 50}%; --row:${index < 3 ? 0 : 100}%"></div>
      <div class="drink-info">
        <div class="drink-heading">
          <strong class="drink-title">${drink.name}</strong>
          <span class="price">${money(drink.price)}</span>
        </div>
        <div class="drink-actions">
          <span class="quantity" id="quantity-${drink.id}"></span>
          <button type="button" data-add="${drink.id}" aria-label="加入${drink.name}一杯">加入</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const focused = document.activeElement;
  const { lines, cups, subtotal, discount, total } = cartSummary();
  items.innerHTML = lines.map(item => `
    <li class="item">
      <div><strong>${item.name}</strong><span class="item-price">${money(item.price)}／杯</span></div>
      <div class="stepper">
        <button type="button" class="secondary" data-drink="${item.id}" data-change="-1" aria-label="${item.name}減少一杯">−</button>
        <span aria-label="數量 ${item.quantity} 杯">${item.quantity}</span>
        <button type="button" class="secondary" data-drink="${item.id}" data-change="1" aria-label="${item.name}增加一杯">＋</button>
      </div>
      <strong aria-label="小計 ${money(item.subtotal)}">${money(item.subtotal)}</strong>
    </li>
  `).join("");
  for (const { id } of drinks) {
    byId(`quantity-${id}`).textContent = `已加 ${quantities[id] ?? 0} 杯`;
  }
  byId("empty").hidden = cups > 0;
  byId("cups").textContent = `${cups} 杯`;
  byId("subtotal").textContent = money(subtotal);
  byId("discount").textContent = discount ? `−${money(discount)}` : money(0);
  byId("total").textContent = money(total);
  clearButton.disabled = checkoutButton.disabled = cups === 0;
  if (focused?.dataset.drink) {
    const { drink, change } = focused.dataset;
    const replacement = items.querySelector(`[data-drink="${drink}"][data-change="${change}"]`);
    (replacement ?? menu.querySelector(`[data-add="${drink}"]`)).focus();
  }
}

function confirmDialog(title, content, buttonLabel, action) {
  byId("dialog-title").textContent = title;
  byId("dialog-content").innerHTML = content;
  byId("confirm-action").textContent = buttonLabel;
  confirmAction = action;
  dialog.returnValue = "";
  dialog.showModal();
}

menu.addEventListener("click", event => {
  const id = event.target.closest("button")?.dataset.add;
  if (id) changeQuantity(drinks.find(drink => drink.id === id), 1);
});

items.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { drink, change } = button.dataset;
  changeQuantity(drinks.find(item => item.id === drink), Number(change));
});

clearButton.addEventListener("click", () => {
  confirmDialog("清空購物車", "<p>確定要移除購物車裡的所有飲料嗎？</p>", "確認清空", () => {
    quantities = {};
    saveAndRender("購物車已清空");
  });
});

checkoutButton.addEventListener("click", () => {
  const { lines, cups, subtotal, discount, total } = cartSummary();
  const list = lines.map(item => `<li>${item.name} × ${item.quantity} · ${money(item.subtotal)}</li>`).join("");
  confirmDialog("確認訂單", `
    <ul>${list}</ul>
    <p>共 ${cups} 杯 · 折扣前 ${money(subtotal)}</p>
    <p>折扣 ${money(discount)}</p>
    <p><strong>應付金額 ${money(total)}</strong></p>
  `, "確認訂單", () => {
    quantities = {};
    saveAndRender(`訂單完成。共 ${cups} 杯，應付金額 ${money(total)}。`);
  });
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue === "confirm") {
    confirmAction();
    menu.querySelector("button").focus();
  }
});

renderMenu();
renderCart();
