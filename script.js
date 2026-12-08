const products = [
  { id: 1, name: "Classic Backpack", description: "A handy bag for everyday use.", price: 899, emoji: "🎒" },
  { id: 2, name: "Wireless Headphones", description: "Enjoy your favourite music.", price: 1499, emoji: "🎧" },
  { id: 3, name: "Sports Shoes", description: "Comfort for every step.", price: 1299, emoji: "👟" },
  { id: 4, name: "Wrist Watch", description: "A simple style for every day.", price: 999, emoji: "⌚" }
];

let cart = [];
const productGrid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-art">${product.emoji}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <strong>₹${product.price.toLocaleString("en-IN")}</strong>
          <button class="add-button" onclick="addToCart(${product.id})">Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);
  if (item) item.quantity += 1;
  else cart.push({ ...products.find(product => product.id === id), quantity: 1 });
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `₹${total.toLocaleString("en-IN")}`;
  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(item => `<div class="cart-row">
        <div><strong>${item.name}</strong><br><small>₹${item.price} × ${item.quantity}</small></div>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>`).join("")
    : '<p class="empty-cart">Your cart is empty.</p>';
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  alert("This is a demo checkout. Add a secure backend and payment gateway before accepting real orders.");
});

renderProducts();
renderCart();
