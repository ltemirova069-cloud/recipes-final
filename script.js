let burger = document.querySelector('.burger-menu')
let nav = document.querySelector('.main-nav')
burger.addEventListener('click', function() {
    burger.classList.toggle('active')
    nav.classList.toggle('active')
})

$(document).ready(function () {
    if (window.innerWidth < 767)
    $('.recipes_list').bxSlider();
});