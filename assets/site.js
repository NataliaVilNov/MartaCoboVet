const toggle = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
const mobile = matchMedia('(max-width: 760px)');
function closeMenu(restoreFocus = false) {
  nav.hidden = mobile.matches;
  toggle.setAttribute('aria-expanded', 'false');
  if (restoreFocus) toggle.focus();
}
closeMenu();
mobile.addEventListener('change', () => closeMenu());
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = !open;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) closeMenu(true);
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
// Preserve legacy links; the destination itself contains English without JavaScript.
if (new URLSearchParams(location.search).get('lang') === 'en' && document.documentElement.lang === 'es') {
  const english = document.querySelector('link[hreflang="en"]');
  if (english) location.replace(new URL(english.href).pathname.split('/').pop());
}
