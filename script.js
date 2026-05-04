// Initialize cart
let total = localStorage.getItem("cartTotal") ? parseInt(localStorage.getItem("cartTotal")) : 0;
let cartItems = localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : [];

document.getElementById("total").textContent = total;
renderCart();

// Add to cart function
function addToCart(itemName, price){
  total += price;
  cartItems.push({name: itemName, price: price});
  localStorage.setItem("cartTotal", total);
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  renderCart();
}

// Render cart items
function renderCart(){
  const cartList = document.getElementById("cartItems");
  cartList.innerHTML = "";
  cartItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => removeItem(index);
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });
  document.getElementById("total").textContent = total;
}

// Remove item from cart
function removeItem(index){
  total -= cartItems[index].price;
  cartItems.splice(index, 1);
  localStorage.setItem("cartTotal", total);
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  renderCart();
}

// Place order
document.getElementById("placeOrder").addEventListener("click", function(){
  if(cartItems.length === 0){
    alert("Your cart is empty. Please add items before placing an order.");
    return;
  }
  alert(`Order placed successfully!\nItems: ${cartItems.map(i => i.name).join(", ")}\nTotal: ₹${total}`);
  // Clear cart
  total = 0;
  cartItems = [];
  localStorage.removeItem("cartTotal");
  localStorage.removeItem("cartItems");
  renderCart();
});

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if(name && email && message){
    alert("Message sent successfully!");
    document.getElementById("contactForm").reset();
  } else {
    alert("Please fill all fields correctly.");
  }
});
