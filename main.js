// PARALLAX EFFECT

let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let nouvil = document.querySelector('.nouvil');
let main = document.querySelector('.main');

window.onscroll = function () {

let value = window.scrollY;

stars.style.left = value + 'px';
moon.style.top = value * 4 + 'px';
mountains3.style.top = value * 2 + 'px';
mountains4.style.top = value * 1.5 + 'px';
river.style.top = value + 'px';
boat.style.top = value + 'px';
boat.style.left = value * 3 + 'px';

nouvil.style.fontSize = value + 'px';

if (value >= 67) {

    nouvil.style.fontSize = '67px';
    nouvil.style.position = 'fixed';

    if (value >= 478) {
        nouvil.style.display = 'none';
    } else {
        nouvil.style.display = 'block';
    }

    if (value >= 127) {
        main.style.background = 'linear-gradient(#376281,#10001f)';
    } else {
        main.style.background = 'linear-gradient(#200016,#10001f)';
    }

} else {

    nouvil.style.position = 'absolute';
    nouvil.style.display = 'block';
    main.style.background = 'transparent';

}

};

// HAMBURGER MENU

let menuBtn = document.getElementById('menu-btn');
let navMenu = document.getElementById('nav-menu');

menuBtn.addEventListener('click', function () {

navMenu.classList.toggle('active');

menuBtn.classList.toggle('active');

let isOpen = navMenu.classList.contains('active');

menuBtn.setAttribute('aria-expanded', isOpen);

});

// CLOSE MENU AFTER CLICKING A LINK

let navLinks = document.querySelectorAll('#nav-menu a');

navLinks.forEach(function (link) {

link.addEventListener('click', function () {

    navMenu.classList.remove('active');
    menuBtn.classList.remove('active');

    menuBtn.setAttribute('aria-expanded', 'false');

});

});

// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener('click', function (event) {

if (
    !menuBtn.contains(event.target) &&
    !navMenu.contains(event.target)
) {

    navMenu.classList.remove('active');
    menuBtn.classList.remove('active');

    menuBtn.setAttribute('aria-expanded', 'false');

}

});