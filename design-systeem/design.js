const feedback = document.querySelector('.demo-feedback');
document.querySelectorAll('.demo-action').forEach(button => {
  button.addEventListener('click', () => { feedback.textContent = `Je koos: ${(button.getAttribute('aria-label') || button.textContent).trim()}.`; });
});
const form = document.querySelector('#demo-form');
const nameInput = document.querySelector('#demo-name');
const error = document.querySelector('#name-error');
const result = document.querySelector('#form-result');
nameInput.addEventListener('blur', () => {
  if (!nameInput.value.trim()) { error.hidden = false; nameInput.setAttribute('aria-invalid', 'true'); }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!nameInput.value.trim()) {
    error.hidden = false;
    nameInput.setAttribute('aria-invalid', 'true');
    result.textContent = '';
    nameInput.focus();
    return;
  }
  error.hidden = true;
  nameInput.removeAttribute('aria-invalid');
  result.textContent = `Bedankt, ${nameInput.value.trim()}. Dit is een voorbeeld; er wordt niets verstuurd.`;
});
nameInput.addEventListener('input', () => {
  if (nameInput.value.trim()) { error.hidden = true; nameInput.removeAttribute('aria-invalid'); }
  result.textContent = '';
});

const houseMenu = document.querySelector('#house-menu');
const menuOpeners = document.querySelectorAll('#open-house-menu, #open-menu-example');
const closeHouseMenu = document.querySelector('#close-house-menu');
let menuTrigger;
menuOpeners.forEach(button => button.addEventListener('click', () => {
  menuTrigger = button;
  houseMenu.showModal();
  window.lockDialogScroll(houseMenu);
  closeHouseMenu.focus();
}));
closeHouseMenu.addEventListener('click', () => houseMenu.close());
houseMenu.addEventListener('close', () => menuTrigger?.focus());
const moduleMenu = document.querySelector('#module-menu');
document.querySelectorAll('.context-option').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.context-option').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  moduleMenu.hidden = button.dataset.context !== 'recipes';
}));
document.querySelectorAll('#module-menu .module-link').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('#module-menu .module-link').forEach(option => option.removeAttribute('aria-current'));
  button.setAttribute('aria-current', 'page');
  document.querySelectorAll('#module-menu .module-link span').forEach(label => label.remove());
  const label = document.createElement('span');
  label.textContent = 'Huidige pagina';
  button.append(label);
}));

document.querySelector('.next-save').addEventListener('click', event => {
  const button = event.currentTarget;
  const status = button.closest('.save-sample').querySelector('.next-save-status');
  button.disabled = true;
  button.textContent = 'Bezig met bewaren…';
  status.textContent = 'Bezig met bewaren.';
  setTimeout(() => {
    button.textContent = '✓ Bewaard';
    status.textContent = 'Bewaard. Dit was een voorbeeld.';
    setTimeout(() => { button.disabled = false; button.textContent = 'Recept bewaren'; }, 2000);
  }, 1200);
});

// De weergave geldt alleen voor deze designpagina.
const themeKey = 'dewilvis-design-system-theme';
const themeMedia = matchMedia('(prefers-color-scheme: dark)');
let themeChoice = 'light';
try { const saved = localStorage.getItem(themeKey); if (['light', 'dark', 'system'].includes(saved)) themeChoice = saved; } catch {}
function applyTheme() {
  const dark = themeChoice === 'system' ? themeMedia.matches : themeChoice === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelectorAll('.brand img').forEach(img => { img.src = dark ? '../ClearBG/DeWilVis-whale-white.png' : '../ClearBG/DeWilVis-whale-blue.png'; });
  document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === themeChoice)));
}
document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
  themeChoice = button.dataset.themeChoice;
  try { localStorage.setItem(themeKey, themeChoice); } catch {}
  applyTheme();
}));
themeMedia.addEventListener('change', () => { if (themeChoice === 'system') applyTheme(); });
applyTheme();
document.querySelectorAll('.context-option').forEach(button => button.addEventListener('click', () => {
  const recipes = button.dataset.context === 'recipes';
  document.querySelector('.home-utility').hidden = recipes;
  document.querySelectorAll('.recipes-utility').forEach(control => { control.hidden = !recipes; });
}));
document.querySelector('.recipes-utility[type="button"]').addEventListener('click', event => {
  event.currentTarget.title = 'Dit is een voorbeeld van de timerknop';
});
const drinkDemo = document.querySelector('.drink-demo');
const drinkSections = [...drinkDemo.querySelectorAll('.drink-demo-content section')];
const drinkPills = [...drinkDemo.querySelectorAll('.drink-pills a')];
function updateDrinkPill() {
  const threshold = drinkDemo.querySelector('.drink-demo-tools').getBoundingClientRect().bottom + 12;
  const visibleSections = drinkSections.filter(section => !section.hidden);
  if (!visibleSections.length) { drinkPills.forEach(pill => pill.removeAttribute('aria-current')); return; }
  let active = visibleSections[0];
  visibleSections.forEach(section => { if (section.getBoundingClientRect().top <= threshold) active = section; });
  drinkPills.forEach(pill => { if (pill.hash === `#${active.id}`) pill.setAttribute('aria-current', 'true'); else pill.removeAttribute('aria-current'); });
}
drinkDemo.addEventListener('scroll', updateDrinkPill, {passive:true});
drinkPills.forEach(pill => pill.addEventListener('click', event => {
  event.preventDefault();
  const target = document.getElementById(pill.hash.slice(1));
  drinkDemo.scrollTo({top:target.offsetTop - drinkDemo.querySelector('.drink-demo-tools').offsetHeight, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}));
drinkDemo.querySelector('.drink-up').addEventListener('click', () => drinkDemo.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}));
drinkDemo.querySelector('input').addEventListener('input', event => {
  const query = event.target.value.trim().toLocaleLowerCase('nl');
  drinkSections.forEach(section => { section.hidden = query !== '' && !section.textContent.toLocaleLowerCase('nl').includes(query); });
  drinkDemo.querySelector('.drink-no-results').hidden = drinkSections.some(section => !section.hidden);
  updateDrinkPill();
});
document.querySelector('.recipe-heart').addEventListener('click', event => {
  const button = event.currentTarget;
  const selected = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(selected));
  button.setAttribute('aria-label', selected ? 'Verwijder uit favorieten' : 'Bewaar als favoriet');
  button.textContent = selected ? '♥' : '♡';
});
const cookingSteps = ['Breng een grote pot water aan de kook en voeg een snuif zout toe.', 'Kook de linguine en verwarm ondertussen de tomatensaus.', 'Meng alles samen en serveer meteen.'];
let cookingStep = 0;
function renderCookingStep() {
  document.querySelector('#cook-label').textContent = `Stap ${cookingStep + 1} van ${cookingSteps.length}`;
  document.querySelector('#cook-progress').textContent = cookingSteps.map((_, index) => index === cookingStep ? '●' : '○').join(' ');
  document.querySelector('#cook-text').textContent = cookingSteps[cookingStep];
  document.querySelector('#cook-prev').disabled = cookingStep === 0;
  document.querySelector('#cook-next').disabled = cookingStep === cookingSteps.length - 1;
}
document.querySelector('#cook-prev').addEventListener('click', () => { if (cookingStep > 0) { cookingStep--; renderCookingStep(); } });
document.querySelector('#cook-next').addEventListener('click', () => { if (cookingStep < cookingSteps.length - 1) { cookingStep++; renderCookingStep(); } });
document.querySelectorAll('.saver-tabs button').forEach((button, index) => button.addEventListener('click', () => {
  document.querySelectorAll('.saver-tabs button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('.saver-card').hidden = index === 1;
  document.querySelector('.saver-empty').hidden = index !== 1;
}));
document.querySelectorAll('[data-saver-action]').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.saver-feedback').textContent = button.dataset.saverAction === 'save' ? 'Bewaard als voorbeeld.' : 'Dit is een voorbeeldkaart.';
}));

// Wisacties in beide zoekveldvarianten.
document.querySelectorAll('.saver-search').forEach(field => {
  const input = field.querySelector('input');
  const clear = field.querySelector('.search-clear');
  const update = () => { clear.hidden = !input.value; };
  input.addEventListener('input', update);
  clear.addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('input', {bubbles:true})); input.focus(); });
  update();
});
drinkDemo.querySelector('.drink-clear').addEventListener('click', () => {
  const input = drinkDemo.querySelector('input');
  input.value = '';
  input.dispatchEvent(new Event('input', {bubbles:true}));
  input.focus();
});

// Illustrate all states without performing a real request.
const feedbackPreview = document.querySelector('.feedback-preview');
function showFeedbackState(state) {
  document.querySelectorAll('[data-feedback-state]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.feedbackState === state)));
  const views = {
    loading: '<strong>Je verzameling laden…</strong><div aria-hidden="true"><div class="feedback-skeleton"></div><div class="feedback-skeleton"></div></div>',
    empty: '<strong>Nog geen ideeën gevonden.</strong><p>Probeer een andere zoekopdracht of bekijk alles.</p><button type="button" class="button button-quiet" data-feedback-reset>Toon alles</button>',
    error: '<strong>De verzameling kon niet laden.</strong><p>Controleer je verbinding en probeer het opnieuw.</p><button type="button" class="button button-quiet" data-feedback-reset>Opnieuw proberen</button>',
    loaded: '<strong>Citroenpasta voor later</strong><p>Een frisse inspiratie voor een snelle avondmaaltijd.</p><span>Recept · 12 november</span>'
  };
  feedbackPreview.innerHTML = views[state];
}
document.querySelectorAll('[data-feedback-state]').forEach(button => button.addEventListener('click', () => showFeedbackState(button.dataset.feedbackState)));
feedbackPreview.addEventListener('click', event => { if (event.target.closest('[data-feedback-reset]')) showFeedbackState('loaded'); });
showFeedbackState('loaded');

