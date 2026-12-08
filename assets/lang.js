{
const root = document.documentElement;
const btns = [...document.querySelectorAll('.lang button')];
const setLang = (l, save) => {
  root.lang = l;
  btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
  if (save) { try { localStorage.setItem('lmm-lang', l); } catch (e) {} }
};
btns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.l, true)));
window.addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (h === 'es' || h === 'en') setLang(h, false);
});
setLang(root.lang === 'es' ? 'es' : 'en', false);

document.querySelectorAll('.code').forEach(box => {
  const btn = box.querySelector('button');
  const pre = box.querySelector('pre');
  if (!btn || !pre) return;
  const label = btn.innerHTML;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText);
      btn.textContent = root.lang === 'es' ? 'Copiado' : 'Copied';
      btn.classList.add('ok');
    } catch (e) {
      btn.textContent = root.lang === 'es' ? 'Selecciona el texto' : 'Select the text';
    }
    setTimeout(() => { btn.innerHTML = label; btn.classList.remove('ok'); }, 1800);
  });
});
}
