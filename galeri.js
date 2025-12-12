let menu = document.querySelector('#menu-icon');
let navlist = document.querySelector('.navlist');

menu.onclik = () => {
    menu.classList.toggle('bx-x');
    navlist.classList.toggle('open');
};