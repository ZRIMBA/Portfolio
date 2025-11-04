
const nav = document.getElementById('navigue');
const menu = document.getElementById('menu');
const closeMenu = document.getElementById('close-menu');

menu.addEventListener('click', function() {
    nav.classList.remove('max-md:-translate-x-[1200px]');
    nav.classList.add('max-md:-translate-x-0');
});
closeMenu.addEventListener('click', function() {
    nav.classList.remove('max-md:-translate-x-0');
    nav.classList.add('max-md:-translate-x-[1200px]');
});

