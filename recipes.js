let burger = document.querySelector('.burger-menu')
let nav = document.querySelector('.main-nav')
burger.addEventListener('click', function() {
    burger.classList.toggle('active')
    nav.classList.toggle('active')
})

document.querySelectorAll('.recipe_card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.favorite_btn') || e.target.closest('.portion_control')) {
            return;
        }

        const id = card.dataset.id;
        if (id) {
            window.location.href = `recipe.html?id=${id}`;
        }
    });
});