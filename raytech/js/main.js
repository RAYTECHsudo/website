/* RAYTECH — main.js */

// LOADER — triple fallback
function hideLoader(){
  const l = document.getElementById('loader');
  if(l) l.classList.add('hidden');
}
window.addEventListener('load', () => setTimeout(hideLoader, 600));
document.addEventListener('DOMContentLoaded', () => setTimeout(hideLoader, 900));
setTimeout(hideLoader, 1800);

// NAVBAR
const nav = document.getElementById('navbar');
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  btt.classList.toggle('visible', window.scrollY > 500);
});

// HAMBURGER
const ham = document.getElementById('hamburger');
const nl  = document.getElementById('nav-links');
ham.addEventListener('click', () => {
  ham.classList.toggle('active');
  nl.classList.toggle('open');
});
nl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  ham.classList.remove('active');
  nl.classList.remove('open');
}));

// THEME
const tt = document.getElementById('theme-toggle');
const ti = document.getElementById('theme-icon');
const th = localStorage.getItem('rt-theme') || 'dark';
document.documentElement.setAttribute('data-theme', th);
ti.className = th === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
tt.addEventListener('click', () => {
  const c = document.documentElement.getAttribute('data-theme');
  const n = c === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', n);
  localStorage.setItem('rt-theme', n);
  ti.className = n === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
});

// BACK TO TOP
btt.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// ACTIVE NAV
const secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if(window.scrollY >= s.offsetTop - 130) cur = s.id; });
  nl.querySelectorAll('a').forEach(a => {
    a.style.color = '';
    if(a.getAttribute('href') === '#'+cur) a.style.color = 'var(--blue)';
  });
});

// CONTACT FORM
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const s = document.getElementById('form-status');
  s.textContent = 'Message sent! RAYTECH will respond within 24 hours.';
  e.target.reset();
  setTimeout(() => s.textContent = '', 5000);
});

// YEAR
document.getElementById('year').textContent = new Date().getFullYear();
