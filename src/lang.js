/* ============================================================================
   DAR JELLABA — LANGUE (AR par défaut, FR au choix)
   La langue est stockée localement. « t() » rend la bonne version d'un texte
   bilingue { fr, ar }. Changer de langue reconstruit la page.
   ========================================================================== */

const KEY = 'dar-jellaba-lang';
let lang = 'ar';

export function initLang() {
  try {
    const saved = localStorage.getItem(KEY);
    lang = saved === 'fr' || saved === 'ar' ? saved : 'ar';
  } catch {
    lang = 'ar';
  }
  applyDir();
  return lang;
}

export function getLang() {
  return lang;
}

export function isRTL() {
  return lang === 'ar';
}

export function applyDir() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

/* Texte bilingue → chaîne de la langue courante */
export function t(x) {
  if (x === null || x === undefined) return '';
  if (typeof x === 'string') return x;
  return x[lang] ?? x.fr ?? '';
}

/* Champ à afficher en écriture contraire (l'accent latin en mode arabe) */
export function tAlt(x) {
  if (x === null || x === undefined) return '';
  if (typeof x === 'string') return x;
  const other = lang === 'ar' ? 'fr' : 'ar';
  return x[other] ?? x.fr ?? '';
}

/* La version d'une langue existe-t-elle ? */
export function hasAlt(x) {
  return typeof x === 'object' && x !== null && (typeof x.ar === 'string' || typeof x.fr === 'string');
}

export function setLang(next) {
  if (next !== 'ar' && next !== 'fr') return false;
  if (next === lang) return false;
  lang = next;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* stockage indisponible */
  }
  applyDir();
  return true;
}
