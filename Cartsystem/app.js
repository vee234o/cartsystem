"use strict";
console.log("App is running");
const products = [];
const cart = [];
let nextProductId = 1;
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const addButton = document.getElementById("addProduct");
const searchInput = document.getElementById("searchInput");
const sortProducts = document.getElementById("sortProducts");
const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
function displayProducts() {
    productsContainer.innerHTML = "";
    let filteredProducts = [...products];
    const searchText = searchInput.value.trim().toLowerCase();
    if (searchText !== "") {
        filteredProducts = filteredProducts.filter(product => product.name.toLowerCase().includes(searchText));
    }
    if (sortProducts.value === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }
    if (sortProducts.value === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";
        const title = document.createElement("h3");
        title.textContent = product.name;
        const price = document.createElement("p");
        price.textContent = `Price: ₦${product.price.toLocaleString()}`;
        const addCartButton = document.createElement("button");
        addCartButton.textContent = "Add to Cart";
        addCartButton.addEventListener("click", () => {
            const existingItem = cart.find(item => item.product.id === product.id);
            if (existingItem) {
                existingItem.quantity++;
            }
            else {
                cart.push({
                    product,
                    quantity: 1
                });
            }
            displayCart();
        });
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(addCartButton);
        productsContainer.appendChild(card);
    });
}
addButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const price = Number(priceInput.value);
    if (name === "" || price <= 0) {
        alert("Please enter a valid product name and price.");
        return;
    }
    const newProduct = {
        id: nextProductId++,
        name,
        price
    };
    products.push(newProduct);
    displayProducts();
    nameInput.value = "";
    priceInput.value = "";
    nameInput.focus();
});
searchInput.addEventListener("input", () => {
    displayProducts();
});
sortProducts.addEventListener("change", () => {
    displayProducts();
});
function displayCart() {
    cartContainer.innerHTML = "";
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        totalPrice.textContent = "0";
        cartCount.textContent = "0";
        return;
    }
    let totalItems = 0;
    cart.forEach((item, index) => {
        totalItems += item.quantity;
        const card = document.createElement("div");
        card.className = "cart-card";
        const title = document.createElement("h3");
        title.textContent = item.product.name;
        const price = document.createElement("p");
        price.textContent =
            `Price: ₦${item.product.price.toLocaleString()}`;
        const quantity = document.createElement("p");
        quantity.textContent =
            `Quantity: ${item.quantity}`;
        const subTotal = document.createElement("p");
        subTotal.textContent =
            `Subtotal: ₦${(item.product.price * item.quantity).toLocaleString()}`;
        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.addEventListener("click", () => {
            item.quantity++;
            displayCart();
        });
        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";
        decreaseButton.addEventListener("click", () => {
            item.quantity--;
            if (item.quantity <= 0) {
                cart.splice(index, 1);
            }
            displayCart();
        });
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            cart.splice(index, 1);
            displayCart();
        });
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(quantity);
        card.appendChild(subTotal);
        card.appendChild(increaseButton);
        card.appendChild(decreaseButton);
        card.appendChild(removeButton);
        cartContainer.appendChild(card);
    });
    cartCount.textContent = totalItems.toString();
    calculateTotal();
}
function calculateTotal() {
    let total = 0;
    cart.forEach(item => {
        total += item.product.price * item.quantity;
    });
    totalPrice.textContent = total.toLocaleString();
}
displayProducts();
displayCart();
