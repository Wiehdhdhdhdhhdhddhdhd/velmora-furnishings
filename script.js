alert("Script Loaded");
// Velmora Furnishings

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let existing = cart.find(item => item.name === name);

if(existing){
    existing.quantity++;
}else{
    cart.push({
        name: name,
        price: price,
        quantity: 1
    });
}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

alert(name + " added to cart!");

}

function buyOnWhatsApp(name) {

    let message =
    "Hello Velmora Furnishings,%0A%0AI want to order:%0A" + name;

    window.open(
        "https://wa.me/447716323858?text=" + message,
        "_blank"
    );
}

// Search

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let cards = document.querySelectorAll(".card");

        cards.forEach(function(card){

            if(card.innerText.toLowerCase().includes(value)){
                card.style.display = "";
            }else{
                card.style.display = "none";
            }

        });

    });
}

function addToWishlist(product){

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

if(!wishlist.includes(product)){
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(product + " added to Wishlist ❤️");
}else{
    alert("Already in Wishlist ❤️");
}
}
function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(function(item){
total += Number(item.quantity || 1);
});

let badge = document.getElementById("cartCount");

if(badge){
badge.innerText = total;
}

}

updateCartCount();
function updateWishlistCount(){

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let badge = document.getElementById("wishlistCount");

if(badge){
badge.innerText = wishlist.length;
}

}

updateWishlistCount();