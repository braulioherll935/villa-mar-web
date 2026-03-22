const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});
function openMenu()  { document.getElementById('mobMenu').classList.add('open'); }
function closeMenu() { document.getElementById('mobMenu').classList.remove('open'); }
