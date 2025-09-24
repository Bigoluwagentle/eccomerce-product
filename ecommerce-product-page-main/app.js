const plus = document.querySelector("#plus");
const count = document.querySelector("#count");
const minus = document.getElementById("minus");
const addToCart = document.getElementById("addToCart");
const li = document.getElementById("li");
const cart = document.querySelector("#cart");
const wrapper = document.querySelector("#wrapper");
const emptyCart = document.getElementById("emptyCart");
const fillCart = document.querySelector("#fillCart");
const quantity = document.querySelector(".quantity");
const price = document.querySelector("#price");
const iconDelete = document.querySelector("#delete");
const product = document.querySelector("#product");
const smallProduct = document.querySelectorAll("main #imageContainer > nav img");
const containerProduct = document.querySelector("#containerProduct");
const smallProductContainer = document.querySelectorAll("#container section aside #article1 + article > img");
const menu = document.querySelector("#menu");

let counter = 0;

menu.onclick = function(){
    document.querySelector("#mobile").style.display = "block";
}
document.querySelector("#closes").onclick = function(){
    document.querySelector("#mobile").style.display = "none";
}

plus.onclick = function(){
    counter++;
    count.textContent = counter;
    li.style.display = "none";
    wrapper.style.display = "none";
}

minus.onclick = function(){
    li.style.display = "none";
    wrapper.style.display = "none";
    if(counter > 0){
        counter--;
        count.textContent = counter;
    }
    
}
addToCart.onclick = function(){
    li.style.display = "block";
    li.textContent = counter;
}
cart.onclick = function(){
    wrapper.style.display = "block";
    quantity.textContent = counter;
    price.textContent = "$" + 125 * counter;
    if(counter === 0){
        emptyCart.style.display = "flex";
        fillCart.style.display = "none"
        
    }else{
        emptyCart.style.display = "none";
        fillCart.style.display = "flex"
    }
}
iconDelete.onclick = function(){
    wrapper.style.display = "none";
    counter = 0;
    li.style.display = "none";
    count.textContent = 0;
}

smallProduct.forEach(item => {
    item.onclick = function(){
        product.src = item.src;
    }
});

smallProductContainer.forEach(items => {
    items.onclick = function(){
        containerProduct.src = items.src;
    }
});
product.onclick = function(){
    document.querySelector("#container").style.display = "flex";
}
document.getElementById("close").onclick = function(){
    document.querySelector("#container").style.display = "none";
}