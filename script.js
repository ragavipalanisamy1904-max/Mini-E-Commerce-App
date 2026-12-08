
// Product details
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    icon: "🎧"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1999,
    icon: "⌚"
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 2499,
    icon: "👟"
  },
  {
    id: 4,
    name: "Backpack",
    price: 999,
    icon: "🎒"
  },
  {
    id: 5,
    name: "Camera",
    price: 3999,
    icon: "📷"
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 799,
    icon: "🕶️"
  }
];

// Shopping cart
let cart = [];

// HTML elements
const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");

// Display products dynamically
function displayProducts() {
  productList.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const icon = document.createElement("div");
    icon.className = "product-icon";
    icon.textContent = product.icon;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `₹${product.price}`;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    button.addEventListener("click", () => addToCart(product.id));

    card.append(icon, name, price, button);
    productList.appendChild(card);
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find(item => item.id === id);

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Remove product from cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Update cart and total price
function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Your cart is empty.";
    cartItems.appendChild(empty);
  }

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("span");
    details.textContent =
      `${item.icon} ${item.name} × ${item.quantity}`;

    const amount = document.createElement("strong");
    amount.textContent = `₹${item.price * item.quantity}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      removeFromCart(item.id);
    });

    row.append(details, amount, removeBtn);
    cartItems.appendChild(row);
  });

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = count;
  totalPrice.textContent = total.toLocaleString("en-IN");

  checkoutBtn.disabled = cart.length === 0;
}

// Show checkout preview
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  const orderDetails = document.getElementById("orderDetails");
  const orderTotal = document.getElementById("orderTotal");

  orderDetails.textContent = cart.map(item =>
    `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`
  ).join(" | ");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  orderTotal.textContent =
    `Total Amount: ₹${total.toLocaleString("en-IN")}`;

  checkoutModal.classList.remove("hidden");
});

// Close checkout preview
document.getElementById("closeModal").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

// Confirm demo order
document.getElementById("confirmBtn").addEventListener("click", () => {
  if (cart.length === 0) return;

  alert("Your demo order has been placed successfully!");

  cart = [];
  updateCart();
  checkoutModal.classList.add("hidden");
});

// Close modal by clicking outside
checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) {
    checkoutModal.classList.add("hidden");
  }
});

// Initial display
displayProducts();
updateCart();
    
