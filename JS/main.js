let categoryBtn = document.querySelector(".category-btn");
let categoryNavList = document.querySelector(".category-nav-list");
let cart = document.querySelector(".cart");
let closeCart = document.querySelector(".cart .top-cart .close-cart");
let closeMenu = document.querySelector(".bottom-header .container .nav .nav-links .close-cart");
let openMenu = document.querySelector(".bottom-header .container .nav .open-menu");
let cartIcon = document.querySelector(".top-header .header-icons .icon .cart-shopping");
let navLinks = document.querySelector(".bottom-header .container .nav .nav-links");
let shopMore = document.querySelector(".trans-bg");



async function productsCart() {
    let response = await fetch("products.json");
    let data = await response.json();
    console.log(data)
    
    let addToCartButton = document.querySelectorAll(".product .icons .btn-add-cart");
    
    addToCartButton.forEach(button => {
        button.addEventListener("click", (e) => {
            let productId = e.currentTarget.getAttribute("data-id")
            let selectedProduct = data.find(product => product.id == productId);
            let allMatchingButtons = document.querySelectorAll(`.product .icons .btn-add-cart[data-id="${productId}"]`)

            allMatchingButtons.forEach(btn => {
                btn.classList.add("active");
                btn.innerHTML = ` <i class="fa-solid fa-cart-shopping"></i> item in cart `;
            })

            addToCart(selectedProduct)
        })
    })

}
productsCart()
function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({...product, quantity: 1})
    localStorage.setItem("cart", JSON.stringify(cart))

    updateCart()
}


function updateCart() {
    let cartItems = document.querySelector(".cart #cart-items")
    let checkoutItems = document.querySelector(".checkout #checkout-items")

        let itemsInput = document.querySelector("#items")
        let totalPriceInput = document.querySelector("#total-price")
        let countItemsInput = document.querySelector("#count-items")

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalCartItems = document.querySelector(".cart .bottom-cart .total .price-cart-total");
    let subtotalCheckOutItems = document.querySelector(".checkout .bottom-summary .subtotal-chekout");
    let totalCheckOutItems = document.querySelector(".checkout .bottom-summary .total-chekout");
    let total_price = 0;
    let total_count = 0;

    if (checkoutItems) {
        checkoutItems.innerHTML = "";


        itemsInput.value = "";
        totalPriceInput.value = "";
        countItemsInput.value = "";
    }

    cartItems.innerHTML = "";
    cart.forEach((item, i) => {
        let totalPrice = item.price * item.quantity;
        total_price += totalPrice;
        total_count += item.quantity;

        // Check Out Inputs
        if (checkoutItems) {
            
            itemsInput.value += item.name + "   ---   " + "price : " + totalPrice + "   ---   " + "count : " + item.quantity + "\n";
    
            totalPriceInput.value = total_price + 20;
            countItemsInput.value = total_count;
            
            console.log(itemsInput.value)
        }

        cartItems.innerHTML += `
        <div class="item-cart">
                <img src="${item.img}" alt="">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price-cart">$${totalPrice}</p>
                    <div class="quantity-control">
                        <button class="decrease-quantity" data-index="${i}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="increase-quantity" data-index="${i}">+</button>
                    </div>
                </div>

                <button class="delete-item" data-index="${i}"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `

        if (checkoutItems) {
            checkoutItems.innerHTML += `
            <div class="item-cart">
    
                                <div class="image-name">
                                    <img src="${item.img}" alt="">
    
                                    <div class="content">
                                        <h4>${item.name}</h4>
                                        <p class="price-cart">$${totalPrice}</p>
                                        <div class="quantity-control">
                                            <button class="decrease-quantity" data-index="${i}">-</button>
                                            <span class="quantity">${item.quantity}</span>
                                            <button class="increase-quantity" data-index="${i}">+</button>
                                        </div>
                                    </div>
                                </div>
    
                                <button class="delete-item" data-index="${i}"><i class="fa-solid fa-trash-can"></i></button>
    
                            </div>
            `
            
        }

    });


    let cartItemsLength = document.querySelector(".cart .top-cart h3 .count-item-cart");
    let countItemsLength = document.querySelector(".top-header .header-icons .icon .count-item-header");
    totalCartItems.innerHTML = `$ ${total_price}`
    cartItemsLength.innerHTML = total_count;
    countItemsLength.innerHTML = total_count;
    
    if (checkoutItems) {
        subtotalCheckOutItems.innerHTML = `$ ${total_price}`
        totalCheckOutItems.innerHTML = `$ ${total_price + 20}`
    }



    

    let increaseBtn = document.querySelectorAll(".increase-quantity");
    let decreaseBtn = document.querySelectorAll(".decrease-quantity");
    
    
    increaseBtn.forEach(button => {
        button.addEventListener("click", (e) => {
            let itemIndex = e.target.getAttribute("data-index");
            cart[itemIndex].quantity += 1;
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCart()
        })
    });

    decreaseBtn.forEach(button => {
        button.addEventListener("click", (e) => {
            let itemIndex = e.target.getAttribute("data-index");
            cart[itemIndex].quantity > 1 ? cart[itemIndex].quantity -= 1 : "";
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCart()
        })
    })


    let deleteButtons = document.querySelectorAll(".delete-item")

    deleteButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            let itemIndex = e.currentTarget.getAttribute("data-index");
            removeFromCart(itemIndex)
        });
    })

}





function removeFromCart(i) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let removeProduct = cart.splice(i, 1)[0]
    localStorage.setItem("cart", JSON.stringify(cart))
    updateCart()
    updateButtonsState(removeProduct.id)
}





function updateButtonsState(productId) {
    let allMatchingButtons = document.querySelectorAll(`.product .icons .btn-add-cart[data-id="${productId}"]`);

    allMatchingButtons.forEach(button => {
        button.classList.remove("active");
        button.innerHTML = ` <i class="fa-solid fa-cart-shopping"></i> add to cart `;
    })
}

updateCart()















categoryBtn.onclick = function () {
    categoryNavList.classList.toggle("active")
}



cartIcon.onclick = function () {
    cart.classList.add("active")
}



closeCart.onclick = function () {
    cart.classList.remove("active")
}



openMenu.onclick = function () {
    navLinks.classList.add("active")
}


closeMenu.onclick = function () {
    navLinks.classList.remove("active")
}


shopMore.onclick = function () {
    window.location.href = "../index.html";
}





