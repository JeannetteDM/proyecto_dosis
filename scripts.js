

/*
*Clase 9!! ejercicio 2: MENÚ
*/

let btnMenu = document.querySelector('#btn-menu');
let nav = document.querySelector('header nav');
let icon = btnMenu.querySelectorAll('#btn-menu i');

btnMenu.addEventListener('click', function() {
    nav.classList.toggle('oculto');
    
    icons.forEach(icon => {
    icon.classList.toggle('oculto');
    });
});