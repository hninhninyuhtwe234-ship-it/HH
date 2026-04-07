const navToggle=document.querySelector('.nav-toggle');
const navClose=document.querySelector('.nav-close');
const navBar=document.querySelector('.s-bar');

navToggle.addEventListener('click',()=>{
    navBar.classList.add('active')
})
navClose.addEventListener('click',()=>{
    navBar.classList.remove('active')
})