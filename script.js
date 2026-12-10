const root = document.documentElement;
const themeButton = document.querySelector('.theme');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav-links');
const links = [...nav.querySelectorAll('a')];
const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const moon = '<path d="M20.7 14.1A9 9 0 0 1 9.9 3.3 9 9 0 1 0 20.7 14.1Z"/>';
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  themeButton.querySelector('svg').innerHTML = theme === 'dark' ? sun : moon;
}
let saved; try { saved = localStorage.getItem('portfolio-theme'); } catch {}
setTheme(saved === 'light' ? 'light' : 'dark');
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next); try { localStorage.setItem('portfolio-theme',next); } catch {}
});
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Buka menu'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open ? 'Tutup menu' : 'Buka menu'); });
links.forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e => {if(e.key === 'Escape' && nav.classList.contains('open')) {closeMenu();menu.focus();}});
const sections = [...document.querySelectorAll('main section[id]')];
function updateNav() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  let current = sections[0].id;
  for (const section of sections) if (section.getBoundingClientRect().top <= 130) current = section.id;
  if(bottom) current=sections[sections.length-1].id;
  links.forEach(link => {const active = link.hash === '#' + current; link.classList.toggle('active',active); if(active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',updateNav,{passive:true});window.addEventListener('resize',updateNav);updateNav();
document.getElementById('year').textContent = new Date().getFullYear();

const mobileQuery = window.matchMedia('(max-width: 760px)');
mobileQuery.addEventListener('change', closeMenu);

const copyEmailButton = document.querySelector('.copy-email');
const emailAddress = document.getElementById('email-address');
const copyStatus = document.getElementById('copy-status');
copyEmailButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailAddress.textContent.trim());
    copyStatus.textContent = 'Alamat email berhasil disalin.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(emailAddress);
    selection.removeAllRanges(); selection.addRange(range);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) selection.removeAllRanges();
    copyStatus.textContent = copied ? 'Alamat email berhasil disalin.' : 'Alamat email dipilih. Salin secara manual.';
  }
});
