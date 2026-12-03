/**
 * read-more.js
 * Handles collapsible Read More / Show Less sections in the Garuda Puranam lore
 * so mobile readers never face an endless scroll.
 */
import { UI_TEXT, getInitialLanguage } from './language.js';

function getCurrentLang() {
  const activeBtn = document.querySelector('.lang-btn.active');
  return (activeBtn && activeBtn.getAttribute('data-lang')) || getInitialLanguage();
}

document.querySelectorAll('.read-more-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const box = targetId ? document.getElementById(targetId) : null;
    if (!box) return;

    const isHidden = box.classList.toggle('hidden');
    const expanded = !isHidden;
    const key = expanded ? 'readLessBtn' : 'readMoreBtn';
    const lang = getCurrentLang();

    btn.setAttribute('aria-expanded', String(expanded));
    btn.setAttribute('data-i18n', key);
    btn.textContent = (UI_TEXT[lang] && UI_TEXT[lang][key]) || UI_TEXT.hi[key];
  });
});
