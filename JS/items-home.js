async function products() {
    let response = await fetch("products.json");
    let data = await response.json();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let slideProducts = document.querySelector(".slide-product .products");
    let slideProducts_2 = document.querySelector(".slide-product-2 .products");
    let slideProducts_3 = document.querySelector(".slide-product-3 .products");
    let slideProducts_4 = document.querySelector(".slide-product-4 .products");

    data.forEach(product => {
        if (product.old_price) {

            let isInCart = cart.some(cartItem => cartItem.id === product.id)

            let percentDisc = Math.floor((product.old_price - product.price) / product.old_price * 100)

            slideProducts.innerHTML += `
            
            <div class="swiper-slide product">
                        <span class="sale-present">%${percentDisc}</span>
                        <div class="img-product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href="#">${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old-price">$${product.old_price}</p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${isInCart ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>

                    </div>
            `
        }


        if (product.category === "electronics") {

            let isInCart = cart.some(cartItem => cartItem.id === product.id)

            let oldPriceOrNot = product.old_price ? `<p class="old-price">$${product.old_price}</p>` : "";

            let percentDisc = Math.floor((product.old_price - product.price) / product.old_price * 100)
            
            let percentDiscOrNot = product.old_price ? `<span class="sale-present">%${percentDisc}</span>` : "";


            slideProducts_2.innerHTML += `
            
            <div class="swiper-slide product">
                        ${percentDiscOrNot}
                        <div class="img-product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href="#">${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${oldPriceOrNot}
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${isInCart ? "active" : ""} "data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>

                    </div>
            `
        }


        if (product.category === "appliances") {

            let isInCart = cart.some(cartItem => cartItem.id === product.id)

            let oldPriceOrNot = product.old_price ? `<p class="old-price">$${product.old_price}</p>` : "";

            let percentDisc = Math.floor((product.old_price - product.price) / product.old_price * 100)

            let percentDiscOrNot = product.old_price ? `<span class="sale-present">%${percentDisc}</span>` : "";


            slideProducts_3.innerHTML += `
            
            <div class="swiper-slide product">
                        ${percentDiscOrNot}
                        <div class="img-product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href="#">${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${oldPriceOrNot}
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${isInCart ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>

                    </div>
            `
        }


        if (product.category === "mobiles") {

            let isInCart = cart.some(cartItem => cartItem.id === product.id)

            let oldPriceOrNot = product.old_price ? `<p class="old-price">$${product.old_price}</p>` : "";
            
            let percentDisc = Math.floor((product.old_price - product.price) / product.old_price * 100)

            let percentDiscOrNot = product.old_price ? `<span class="sale-present">%${percentDisc}</span>` : "";


            slideProducts_4.innerHTML += `
            
            <div class="swiper-slide product">
                        ${percentDiscOrNot}
                        <div class="img-product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href="#">${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${oldPriceOrNot}
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${isInCart ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>

                    </div>
            `
        }
    })


    

}

products()