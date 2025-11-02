const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-menu ul');

toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});
