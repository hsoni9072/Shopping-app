// Get Product ID from URL
const params = new URLSearchParams(window.location.search);

const id = params.get("id");

// Product Container
const productContainer = document.getElementById("product-details");

// Fetch Product Details
async function fetchProduct() {

    try {

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        const product = await response.json();

        productContainer.innerHTML = `

<div class="product-card">

    <img src="${product.thumbnail}" alt="${product.title}">

    <div class="details">

        <h1>${product.title}</h1>

        <p><strong>Brand:</strong> ${product.brand}</p>

        <p><strong>Category:</strong> ${product.category}</p>

        <p><strong>Price:</strong> $${product.price}</p>

        <p><strong>Discount:</strong> ${product.discountPercentage}%</p>

        <p><strong>Rating:</strong> ⭐ ${product.rating}</p>

        <p><strong>Stock:</strong> ${product.stock}</p>

        <p><strong>Description:</strong> ${product.description}</p>

        <p><strong>Shipping:</strong> ${product.shippingInformation}</p>

        <p><strong>Warranty:</strong> ${product.warrantyInformation}</p>

        <p><strong>Return Policy:</strong> ${product.returnPolicy}</p>

        <button>Add To Cart</button>

    </div>

</div>

`;

    }

    catch(error){

        console.log(error);

    }

}

// Call Function
fetchProduct();
updateCartCount();

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    document.getElementById("cart-count").innerText = totalItems;

}