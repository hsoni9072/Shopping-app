const cartItems = document.getElementById("cart-items");
const billSummary = document.getElementById("bill-summary");

// Get Cart Data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Cart
function displayCart() {

    cartItems.innerHTML = "";
    if(cart.length === 0){

    cartItems.innerHTML = `

        <div style="text-align:center;padding:50px;background:white;border-radius:10px;">

            <h2>🛒 Your Cart is Empty</h2>

            <br>

            <a href="index.html">

                <button>Continue Shopping</button>

            </a>

        </div>

    `;

    billSummary.innerHTML = "";

    return;

}

    let subtotal = 0;

    cart.forEach((product, index) => {

        subtotal += product.price * product.quantity;

        cartItems.innerHTML += `

        <div class="cart-card">

            <img src="${product.thumbnail}" alt="${product.title}">

            <div class="details">

                <h2>${product.title}</h2>

                <p><strong>Brand:</strong> ${product.brand}</p>

                <p><strong>Price:</strong> $${product.price}</p>

                <p><strong>Quantity:</strong> ${product.quantity}</p>

                <button onclick="increaseQuantity(${index})">+</button>

                <button onclick="decreaseQuantity(${index})">-</button>

                <button class="remove" onclick="removeItem(${index})">
                    Remove
                </button>

            </div>

        </div>

        `;

    });

    displayBill(subtotal);

}

// Show Bill Summary
function displayBill(subtotal){

    const shipping = subtotal > 0 ? 10 : 0;

    const discount = subtotal * 0.10;

    const gst = subtotal * 0.18;

    const total = subtotal - discount + shipping + gst;

    billSummary.innerHTML = `

        <h2>Bill Summary</h2>

        <hr><br>

        <p>Subtotal : $${subtotal.toFixed(2)}</p>

        <p>Discount : $${discount.toFixed(2)}</p>

        <p>Shipping : $${shipping.toFixed(2)}</p>

        <p>GST : $${gst.toFixed(2)}</p>

        <hr><br>

        <h3>Total : $${total.toFixed(2)}</h3>

    `;

}

// Initial Load
displayCart();
function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    displayCart();

}
function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    displayCart();

}
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    displayCart();

}
updateCartCount();

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    document.getElementById("cart-count").innerText = totalItems;

}