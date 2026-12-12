var swiper = new Swiper('.slide-swp', {
        pagination: {
            el: '.swiper-pagination',
            dynamicBullests : true,
            clickable: true
        },
        autoplay: {
            delay: 2000,
        },
        loop: true
    });


/* slide swiper products */

// var swiper = new Swiper('.slide-product', {
//         slidesPerView: 5,
//         spaceBetween: 20,
//         navigation: {
//             nextEl: '.swiper-button-next',
//             prevEl: '.swiper-button-prev'
//         },
        
//     });

// /* slide swiper products ( 2 ) */

// var swiper = new Swiper('.slide-product-2', {
//         slidesPerView: 5,
//         spaceBetween: 20,
//         navigation: {
//             nextEl: '.swiper-button-next',
//             prevEl: '.swiper-button-prev'
//         },
        
//     });



// /* slide swiper products ( 3 ) */

// var swiper = new Swiper('.slide-product-3', {
//         slidesPerView: 5,
//         spaceBetween: 20,
//         navigation: {
//             nextEl: '.swiper-button-next',
//             prevEl: '.swiper-button-prev'
//         },
        
//     });



// /* slide swiper products ( 4 ) */

// var swiper = new Swiper('.slide-product-4', {
//         slidesPerView: 5,
//         spaceBetween: 20,
//         navigation: {
//             nextEl: '.swiper-button-next',
//             prevEl: '.swiper-button-prev'
//         },
        
//     });


var productsBreakpoints = {
        0: {
            slidesPerView: 1,
            spaceBetween: 10
        },
        480: {
            slidesPerView: 2,
            spaceBetween: 12
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 15
        },
        992: {
            slidesPerView: 4,
            spaceBetween: 18
        },
        1200: {
            slidesPerView: 5,
            spaceBetween: 20
        }
    };


/* slide swiper products */

var swiper = new Swiper('.slide-product', {
        slidesPerView: 5,
        spaceBetween: 20,
        breakpoints: productsBreakpoints,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },

    });

/* slide swiper products ( 2 ) */

var swiper = new Swiper('.slide-product-2', {
        slidesPerView: 5,
        spaceBetween: 20,
        breakpoints: productsBreakpoints,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },

    });



/* slide swiper products ( 3 ) */

var swiper = new Swiper('.slide-product-3', {
        slidesPerView: 5,
        spaceBetween: 20,
        breakpoints: productsBreakpoints,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },

    });



/* slide swiper products ( 4 ) */

var swiper = new Swiper('.slide-product-4', {
        slidesPerView: 5,
        spaceBetween: 20,
        breakpoints: productsBreakpoints,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },

    });
