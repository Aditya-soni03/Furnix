// ----------------------------
// CREATE DEFAULT DATABASE
// ----------------------------

if (!localStorage.getItem("userDB")) {
    localStorage.setItem("userDB", JSON.stringify([]));
}

if (!localStorage.getItem("orderDB")) {
    localStorage.setItem("orderDB", JSON.stringify([]));
}

if (!localStorage.getItem("addressDB")) {
    localStorage.setItem("addressDB", JSON.stringify([]));
}

if (!localStorage.getItem("wishlistDB")) {
    localStorage.setItem("wishlistDB", JSON.stringify([]));
}

if (!localStorage.getItem("cart")) {
    localStorage.setItem("cart", JSON.stringify([]));
}


// ----------------------------
// FUNCTIONS TO USE DATABASE
// ----------------------------

// Add New User
function addUser(userObj) {
    let db = JSON.parse(localStorage.getItem("userDB"));
    db.push(userObj);
    localStorage.setItem("userDB", JSON.stringify(db));
}

// Add Order
function addOrder(orderObj) {
    let db = JSON.parse(localStorage.getItem("orderDB"));
    db.push(orderObj);
    localStorage.setItem("orderDB", JSON.stringify(db));
}

// Add Address
function saveAddress(addressObj) {
    let db = JSON.parse(localStorage.getItem("addressDB"));
    db.push(addressObj);
    localStorage.setItem("addressDB", JSON.stringify(db));
}

// Add to Wishlist
function addWishlist(item) {
    let db = JSON.parse(localStorage.getItem("wishlistDB"));
    db.push(item);
    localStorage.setItem("wishlistDB", JSON.stringify(db));
}

// Add to Cart
function addToCart(item) {
    let db = JSON.parse(localStorage.getItem("cart"));
    db.push(item);
    localStorage.setItem("cart", JSON.stringify(db));
}
