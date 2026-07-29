const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('navLinks');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuIcon.classList.toggle('bx-menu-alt-right');
    menuIcon.classList.toggle('bx-x');
});

// Close mobile menu after clicking a link
document.querySelectorAll('.links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuIcon.classList.add('bx-menu-alt-right');
        menuIcon.classList.remove('bx-x');
    });
});
