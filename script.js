const menu = document.querySelector('.menu');
const navlist = document.querySelector('.navlist');
const body = document.querySelector('body');
menu.addEventListener('click',()=>{
    navlist.classList.toggle('navlist-active');
    body.classList.toggle('body-scroll');
    
});