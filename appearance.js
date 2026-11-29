// A non-sensitive preference shared by the house and its subdomains.
const key = 'dewilvis_theme';
const allowed = ['light', 'dark', 'system'];
const media = matchMedia('(prefers-color-scheme: dark)');
function read() {
  const value = document.cookie.split('; ').find(part => part.startsWith(key + '='))?.slice(key.length + 1);
  return allowed.includes(value) ? value : 'light';
}
export function applyAppearance() {
  const choice = read();
  document.documentElement.dataset.theme = choice === 'system' ? (media.matches ? 'dark' : 'light') : choice;
  document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === choice)));
}
export function chooseAppearance(choice) {
  if (!allowed.includes(choice)) return;
  const domain = /(^|\.)dewilvis\.be$/.test(location.hostname) ? '; Domain=dewilvis.be' : '';
  document.cookie = `${key}=${choice}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}${domain}`;
  applyAppearance();
}
media.addEventListener('change', applyAppearance);
window.addEventListener('pageshow', applyAppearance);
applyAppearance();
