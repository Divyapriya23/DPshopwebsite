const products = [
["pic1.png","Lady Sandal",50],
["pic2.png","Lady Sandal",50],
["pic3.png","Lady Sandal",150],
["pic4.png","Lady Sandal",70],
["pic5.png","Men Sandal",150],
["pic6.png","Men Sandal",150],
["pic7.png","Men Sandal",80],
["pic8.png","Men Sandal",250],
["pic9.png","Backpack",150],
["pic10.png","Backpack",550],
["pic11.png","Travel Bag",250],
["pic12.png","Shoulder Bag",250],
["pic13.png","Shoulder Bag",150],
["pic14.png","Bracelet",150],
["pic16.png","Bracelet",90],
["pic17.png","Bracelet",95],
["pic18.png","Earrings",50],
["pic19.png","Earrings",75],
["pic20.png","Earrings",150],
["pic21.png","Earrings",90],
["pic22.png","Watch",150],
["pic23.png","Watch",250],
["pic24.png","Watch",150],
["pic25.png","Watch",250],
["pic26.png","Tops",50],
["pic27.png","Kurthi",150],
["pic28.png","Shirt",550],
["pic29.png","Shirt",150],
["pic30.png","Sun Glass",450],
["pic31.png","Sun Glass",450],
["pic32.png","Lady Sandal",850]
];

let cart = [];

const container = document.getElementById("product-container");

products.forEach(p => {
    container.innerHTML += `
    <div class="card">
        <img src="${p[0]}" alt="">
        <div class="title">${p[1]}</div>
        <div class="box">
            <div>$${p[2]}</div>
            <button class="btn" onclick="addToCart('${p[1]}',${p[2]})">Add</button>
            <button class="buy" onclick="buyNow('${p[1]}',${p[2]})">Buy</button>
        </div>
    </div>`;
});

function addToCart(name, price){
    cart.push({name,price});
    updateCart();
}

function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

function updateCart(){
    document.getElementById("cart-count").innerText = cart.length;
    let itemsHTML = "";
    let total = 0;

    cart.forEach((item,i)=>{
        total += item.price;
        itemsHTML += `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>$${item.price}</span>
            <button onclick="removeItem(${i})">❌</button>
        </div>`;
    });

    document.getElementById("cart-items").innerHTML = itemsHTML;
    document.getElementById("cart-total").innerText = total;
}

function toggleCart(){
    document.getElementById("cart-panel").classList.toggle("open");
}

function buyNow(name,price){
    addToCart(name,price);
    toggleCart();
}

function scrollToProducts(){
    document.getElementById("products").scrollIntoView({behavior:"smooth"});
}
