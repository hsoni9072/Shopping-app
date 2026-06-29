// API URL
const api = "https://dummyjson.com/products?limit=194";

// Product Container
const productsContainer = document.getElementById("products");
let allProducts = [];

// Fetch Products
async function fetchProducts() {

    try {

        const response = await fetch(api);

        const data = await response.json();

        allProducts = data.products;

displayProducts(allProducts);

    }

    catch(error){

        console.log(error);

    }

}

// Display Products
function displayProducts(products){

    productsContainer.innerHTML = "";

    products.forEach(product => {

        productsContainer.innerHTML += `

        <div class="card">

            <img src="${product.thumbnail}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p><b>Brand:</b> ${product.brand}</p>

            <p><b>Category:</b> ${product.category}</p>

            <p><b>Price:</b> $${product.price}</p>

            <p>⭐ ${product.rating}</p>

            <button onclick="viewProduct(${product.id})">
    View Details
</button>

<button onclick="addToCart(${product.id})">
    Add To Cart
</button>

        </div>

        `;

    });

}

fetchProducts();
updateCartCount();

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    document.getElementById("cart-count").innerText = totalItems;

}
function viewProduct(id){

    window.location.href = `product.html?id=${id}`;

}
async function addToCart(id) {

    try {

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        const product = await response.json();

        // Get existing cart or create an empty array
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check if product already exists
        const existingProduct = cart.find(item => item.id === product.id);

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            product.quantity = 1;

            cart.push(product);

        }

        // Save updated cart
       localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

alert("Product Added To Cart");

    }

    catch(error){

        console.log(error);

    }

}
const searchBox = document.getElementById("search");

searchBox.addEventListener("input", function(){

    const searchText = this.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>

        product.title.toLowerCase().includes(searchText)

    );

    displayProducts(filteredProducts);

});