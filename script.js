document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav-menu');

  btn.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
});
