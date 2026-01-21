let prices = {
    pizza: 250,
    burger: 180,
    momos: 220
};

let cart = {};

function login() {
    let u = username.value;
    let p = password.value;

    if (u === "admin" && p === "123") {
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong credentials");
    }
}

function changeQty(item, val) {
    cart[item] = Math.max((cart[item] || 0) + val, 0);
    document.getElementById(item).innerText = cart[item];
    updateCount();

    if (val > 0) alert(item + " added to cart 🍕");
}

function updateCount() {
    let total = Object.values(cart).reduce((a,b)=>a+b,0);
    document.getElementById("count").innerText = total;
}

function viewCart() {
    if (Object.keys(cart).length === 0) {
        alert("🛒 Cart is empty");
        return;
    }

    let bill = "";
    let total = 0;

    for (let i in cart) {
        if (cart[i] > 0) {
            bill += `${i} x ${cart[i]} = ₹${cart[i]*prices[i]}\n`;
            total += cart[i]*prices[i];
        }
    }

    let tax = total * 0.05;
    let final = total + tax;

    alert(
        bill +
        `\nTax: ₹${tax}\nTotal: ₹${final}\n\n🛵 Order arriving in 25 mins\nDelivery Partner: Anupam Kumar 🕒`
    );
}
