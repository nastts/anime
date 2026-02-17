$('.totoro').on('click', function () {
    anime({
        targets: '.totoro',
        duration: 4000,
        loop: true,
        rotate: 2520,
    })
})
$('.fire').on('click', function () {
    anime({
        targets: '.fire',
        duration: 2000,
        loop: false,
        scale: 5,
        easing: 'easeInOutBounce',
    })
})
$('.chernushka').on('click', function () {
    anime({
        targets: '.chernushka',
        duration: 2000,
        loop: false,
        delay: anime.stagger(50),
        translateY: 325,
        easing: 'easeInOutQuint'
    })
})



