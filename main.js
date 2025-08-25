var products = [
    {
        id: 1,
        name: "Cotton T-Shirt",
        category: "shirts",
        price: 25.99,
        src:'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/Q97348s.jpg?im=Resize,width=750'
    },
    {
        id: 2,
        name: "Blue Jeans",
        category: "pants",
        price: 59.99,
        src:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz2P48IIjxHhxyaDLy1ToExd_qdw3ny4cib0sCFa3aiDtRhQ21t2h46znJgezctuFdan4&usqp=CAU'
    },
    {
        id: 3,
        name: "Summer Dress",
        category: "dresses",
        price: 79.99,
        src:'https://tse1.mm.bing.net/th/id/OIP.SaOtHn77Cnt9VlXtjihjugHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
        id: 4,
        name: "Sneakers",
        category: "shoes",
        price: 89.99,
        src:'https://cdn.media.amplience.net/i/mrpricegroup/01_103997249_SI_00'
    }
];

var cart = [];
var nextProductId = 5;

function addNewProduct() {
    var name = document.getElementById('productName').value;
    var category = document.getElementById('productCategory').value;
    var price = parseFloat(document.getElementById('productPrice').value);
    var imageUrl = document.getElementById('productIcon').value;

    if (!name || !category || !price || !imageUrl) {
        alert('Please fill all required fields!');
        return;
    }

    var newProduct = { id: nextProductId++, name: name, category: category, price: price, src: imageUrl };
    products.push(newProduct);
    displayProducts();
    document.getElementById('productForm').reset();
    alert('Product added successfully!');
}

function displayProducts() {
    var grid = document.getElementById('productsGrid');
    var html = '';

    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        html += '<div class="product-card">' +
                    '<div class="product-image">' +
                        '<img src="' + product.src + '" alt="' + product.name + '">' +
                    '</div>' +
                    '<div class="product-name">' + product.name + '</div>' +
                    '<div class="product-category">' + product.category + '</div>' +
                    '<div class="product-price">$' + product.price.toFixed(2) + '</div>' +
                    '<div class="product-actions">' +
                        '<button class="btn" onclick="addToCart(' + product.id + ')">Add to Cart</button>' +
                        '<button class="btn btn-danger" onclick="deleteProduct(' + product.id + ')">Delete</button>' +
                    '</div>' +
                '</div>';
    }

    grid.innerHTML = html;
}

function deleteProduct(id) {
    var index = -1;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { index = i; break; }
    }
    if (index !== -1) {
        products.splice(index, 1);
        displayProducts();
        alert("Product deleted successfully!");
    } else {
        alert("Product not found!");
    }
}

function addToCart(id) {
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { product = products[i]; break; }
    }
    if (!product) return alert("Product not found!");

    var size = prompt("Choose size: S, M, L, XL") || "M";
    var color = prompt("Choose color: Red, Blue, Black") || "Default";

    var cartItem = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === size && cart[i].color === color) { cartItem = cart[i]; break; }
    }

    if (cartItem) { cartItem.quantity += 1; }
    else { cart.push({ id: product.id, name: product.name, category: product.category, price: product.price, src: product.src, quantity: 1, size: size, color: color }); }

    updateCart();
    alert(product.name + " added to cart!");
}

function updateCart() {
    var cartContainer = document.getElementById("cartItems");
    var totalContainer = document.getElementById("cartTotal");
    var cartCount = document.getElementById("cartCount");

    if (!cartContainer || !totalContainer || !cartCount) return;

    cartContainer.innerHTML = "";
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;
        cartContainer.innerHTML += '<div class="cart-item">' +
                                        '<img src="' + item.src + '" alt="' + item.name + '" width="50">' +
                                        '<span>' + item.name + ' (' + item.size + ', ' + item.color + ') x ' + item.quantity + '</span>' +
                                        '<span>$' + (item.price * item.quantity).toFixed(2) + '</span>' +
                                        '<button onclick="changeQuantity(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\', -1)">−</button>' +
                                        '<button onclick="changeQuantity(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\', 1)">+</button>' +
                                        '<button onclick="removeFromCart(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\')">❌</button>' +
                                    '</div>';
    }

    totalContainer.textContent = "Total: $" + total.toFixed(2);
    var count = 0;
    for (var i = 0; i < cart.length; i++) { count += cart[i].quantity; }
    cartCount.textContent = count;
}

function changeQuantity(id, size, color, delta) {
    var item = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === size && cart[i].color === color) { item = cart[i]; break; }
    }
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) removeFromCart(id, size, color);
    updateCart();
}

function removeFromCart(id, size, color) {
    var newCart = [];
    for (var i = 0; i < cart.length; i++) {
        if (!(cart[i].id === id && cart[i].size === size && cart[i].color === color)) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;
    updateCart();
}

function addToCart(id) {
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { product = products[i]; break; }
    }
    if (!product) return alert("Product not found!");

    var size = prompt("Choose size: S, M, L, XL") || "M";
    var color = prompt("Choose color: Red, Blue, Black") || "Default";

    // Check stock
    var inCartQty = 0;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === size && cart[i].color === color) {
            inCartQty = cart[i].quantity;
            break;
        }
    }
    var stockAvailable = product.stock[size] || 0;
    if (inCartQty >= stockAvailable) {
        return alert("Sorry! No more stock for " + product.name + " in size " + size + " and color " + color);
    }

    var cartItem = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === size && cart[i].color === color) { cartItem = cart[i]; break; }
    }

    if (cartItem) { cartItem.quantity += 1; }
    else { cart.push({ id: product.id, name: product.name, category: product.category, price: product.price, src: product.src, quantity: 1, size: size, color: color }); }

    updateCart();
}

function updateCart() {
    var cartContainer = document.getElementById("cartItems");
    var totalContainer = document.getElementById("cartTotal");
    var cartCount = document.getElementById("cartCount");

    if (!cartContainer || !totalContainer || !cartCount) return;

    cartContainer.innerHTML = "";
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;
        cartContainer.innerHTML += '<div class="cart-item">' +
                                        '<img src="' + item.src + '" width="50">' +
                                        '<span>' + item.name + ' (' + item.size + ', ' + item.color + ') x ' + item.quantity + '</span>' +
                                        '<span>$' + (item.price * item.quantity).toFixed(2) + '</span>' +
                                        '<button onclick="changeQuantity(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\', -1)">−</button>' +
                                        '<button onclick="changeQuantity(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\', 1)">+</button>' +
                                        '<button onclick="changeItemDetails(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\')">Change</button>' +
                                        '<button onclick="removeFromCart(' + item.id + ', \'' + item.size + '\', \'' + item.color + '\')">❌</button>' +
                                    '</div>';
    }

    totalContainer.textContent = "Total: $" + total.toFixed(2);
    var count = 0;
    for (var i = 0; i < cart.length; i++) { count += cart[i].quantity; }
    cartCount.textContent = count;
}

function changeQuantity(id, size, color, delta) {
    var item = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === size && cart[i].color === color) { item = cart[i]; break; }
    }
    if (!item) return;
    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { product = products[i]; break; }
    }
    if (!product) return;

    if (delta > 0 && item.quantity >= product.stock[size]) return alert("Stock limit reached!");
    item.quantity += delta;
    if (item.quantity <= 0) removeFromCart(id, size, color);
    updateCart();
}

function changeItemDetails(id, oldSize, oldColor) {
    var item = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === oldSize && cart[i].color === oldColor) { item = cart[i]; break; }
    }
    if (!item) return;

    var newSize = prompt("Choose new size: S, M, L, XL", item.size) || item.size;
    var newColor = prompt("Choose new color: Red, Blue, Black", item.color) || item.color;

    var product = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { product = products[i]; break; }
    }
    if (!product) return;

    if (item.quantity > (product.stock[newSize] || 0)) return alert("Stock limit exceeded for this size/color!");

    item.size = newSize;
    item.color = newColor;
    updateCart();
}

function removeFromCart(id, size, color) {
    var newCart = [];
    for (var i = 0; i < cart.length; i++) {
        if (!(cart[i].id === id && cart[i].size === size && cart[i].color === color)) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;
    updateCart();
}

function checkout() {
    if (cart.length === 0) return alert("Your cart is empty!");
    
    var total = 0;
    var summary = "You bought:\n";
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;
        summary += "- " + item.name + " (" + item.size + ", " + item.color + ") x " + item.quantity + "\n";
    }
    summary += "Total: $" + total.toFixed(2);

    if (confirm(summary + "\n\nConfirm purchase?")) {
        alert("Thanks for your purchase!");
        cart = [];
        updateCart();
        toggleCart();
    }
}
function toggleCart() {
    var panel = document.getElementById("cartPanel");
    if (!panel) return;

    // Toggle display
    if (panel.style.display === "block") {
        panel.style.display = "none";
    } else {
        panel.style.display = "block";
    }
}
