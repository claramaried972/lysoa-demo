# Filtre des offres d'emploi (retiré le 16 décembre 2026)

La recherche et les filtres par type de contrat de la page Candidats ont été retirés à la demande de la direction,
en attendant d'avoir plusieurs offres publiées. Ce fichier contient tout le code retiré pour pouvoir le réintégrer.

## Pour le remettre

1. **HTML** : coller le bloc ci-dessous dans `candidats.html`, juste avant `<div class="g2 job-list" id="job-list">`
   (le bloc « aucun résultat » se colle juste après la fermeture de cette liste).
2. **CSS** : coller les règles dans `style.css` et `mobile.css` (dans la règle `@media` mobile existante).
3. **JavaScript** : coller le bloc dans `script.js`, avant « Actualités : état vide ».
4. Chaque offre (`<article class="offre">`) doit avoir un `data-type` : `cdd`, `cdi` ou `spont` (plusieurs possibles, séparés par un espace).

## HTML (candidats.html)

```html
    <div class="job-toolbar">
      <div class="job-search">
        <label for="job-search" class="sr-only">Rechercher une offre</label>
        <span class="job-search-ico" aria-hidden="true">🔍</span>
        <input type="search" id="job-search" placeholder="Rechercher un poste (mot-clé, métier…)" autocomplete="off">
      </div>
      <div class="job-filters" role="group" aria-label="Filtrer par type de contrat">
        <button type="button" class="job-chip active" data-filter="all" aria-pressed="true"><span class="dot d-all" aria-hidden="true"></span>Toutes <span class="job-chip-count" data-count="all"></span></button>
        <button type="button" class="job-chip" data-filter="cdd" aria-pressed="false"><span class="dot d-or" aria-hidden="true"></span>CDD Tremplin <span class="job-chip-count" data-count="cdd"></span></button>
        <button type="button" class="job-chip" data-filter="cdi" aria-pressed="false"><span class="dot d-v" aria-hidden="true"></span>CDI <span class="job-chip-count" data-count="cdi"></span></button>
        <button type="button" class="job-chip" data-filter="spont" aria-pressed="false"><span class="dot d-w" aria-hidden="true"></span>Spontanée <span class="job-chip-count" data-count="spont"></span></button>
      </div>
      <p class="job-result-info ahl" id="job-result-info" aria-live="polite"></p>
    </div>

    <div class="job-empty" id="job-empty" hidden>
      <p>Aucune offre ne correspond à votre recherche.</p>
      <button type="button" class="btn btn-g" id="job-reset">Réinitialiser les filtres</button>
    </div>
```

## CSS (style.css)

```css
/* Offres d'emploi — toolbar de filtres */
.job-toolbar{background:#fff;border:1px solid var(--bord);border-radius:18px;padding:18px 20px;margin-bottom:24px;display:grid;grid-template-columns:1.2fr 1.6fr auto;gap:18px;align-items:center;box-shadow:0 4px 14px -8px rgba(13,46,40,.1);}
.job-search{position:relative;}
.job-search-ico{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:14px;color:var(--ts);pointer-events:none;}
.job-search input{width:100%;padding:11px 14px 11px 38px;border:1.5px solid var(--bord);border-radius:11px;font-family:'Atkinson Hyperlegible',sans-serif;font-size:14px;color:var(--nuit);background:var(--fond);transition:border-color .25s,background .25s,box-shadow .25s;}
.job-search input:focus{outline:none;border-color:var(--vert);background:#fff;box-shadow:0 0 0 4px rgba(26,140,101,.12);}
.job-filters{display:flex;gap:8px;flex-wrap:wrap;}
.job-chip{display:inline-flex;align-items:center;gap:8px;background:var(--fond);border:1.5px solid transparent;border-radius:999px;padding:8px 14px;font-size:14px;font-weight:600;color:var(--ts);cursor:pointer;font-family:inherit;transition:transform .22s ease,box-shadow .22s ease,background-color .22s ease,border-color .22s ease,color .22s ease;}
.job-chip:hover{background:#fff;border-color:var(--bord);color:var(--nuit);}
.job-chip.active{background:var(--nuit);color:#fff;border-color:var(--nuit);box-shadow:0 6px 16px -8px rgba(13,46,40,.4);}
.job-chip .dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;}
.job-chip .d-all{background:var(--nuit);}
.job-chip .d-or{background:var(--orange);}
.job-chip .d-v{background:var(--vert);}
.job-chip .d-w{background:#A0A8B8;}
.job-chip.active .dot{box-shadow:0 0 0 2px rgba(255,255,255,.25);}
.job-chip-count{background:rgba(13,46,40,.08);color:var(--ts);padding:2px 7px;border-radius:999px;font-size:14px;font-weight:700;}
.job-chip.active .job-chip-count{background:rgba(255,255,255,.18);color:#fff;}
.job-result-info{font-size:14px;color:var(--ts);white-space:nowrap;}
.job-result-info strong{color:var(--nuit);font-weight:800;}
.job-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:48px 20px;background:#fff;border:1.5px dashed var(--bord);border-radius:18px;text-align:center;color:var(--ts);font-family:'Atkinson Hyperlegible',sans-serif;font-size:14px;}
@media (max-width:960px){
  .job-toolbar{grid-template-columns:1fr;}
  .job-result-info{justify-self:start;}
}
  .job-toolbar{grid-template-columns:1fr;padding:14px;}
  .job-filters{gap:6px;}
  .job-chip{padding:6px 11px;font-size:14px;}
.offre[hidden],.job-empty[hidden]{display:none!important;}
```

## CSS (mobile.css, dans la règle @media mobile)

```css
  .job-toolbar{padding:14px;gap:12px;border-radius:14px;}
  .job-search input{font-size:14px;padding:12px 14px 12px 40px;}
  .job-filters{gap:6px;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none;margin:0 -14px;padding:0 14px;}
  .job-filters::-webkit-scrollbar{display:none;}
  .job-chip{flex-shrink:0;padding:9px 13px;font-size:14px;}
```

## JavaScript (script.js)

```js
/* ── Filtre des offres d'emploi (page Candidats) ─────────── */
(function(){
  const list = document.getElementById('job-list');
  if(!list) return;
  const search = document.getElementById('job-search');
  const chips = document.querySelectorAll('.job-chip');
  const info = document.getElementById('job-result-info');
  const empty = document.getElementById('job-empty');
  const reset = document.getElementById('job-reset');
  const cards = () => list.querySelectorAll('.offre');
  let filter = 'all';

  // Compteurs calculés à partir des offres réellement présentes
  document.querySelectorAll('[data-count]').forEach(c => {
    const type = c.dataset.count;
    c.textContent = [...cards()].filter(o => type === 'all' || o.dataset.type.split(' ').includes(type)).length;
  });

  function apply(){
    const q = (search.value || '').toLowerCase().trim();
    let visible = 0;
    cards().forEach(card => {
      const types = (card.dataset.type || '').split(' ');
      const txt = ((card.dataset.text || '') + ' ' + card.textContent).toLowerCase();
      const show = (filter === 'all' || types.includes(filter)) && (!q || txt.includes(q));
      card.hidden = !show;
      if(show) visible++;
    });
    info.textContent = visible === 0 ? 'Aucune offre trouvée' : visible + (visible > 1 ? ' offres correspondent' : ' offre correspond');
    empty.hidden = visible !== 0;
  }
  chips.forEach(chip => chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    chips.forEach(c => { const on = c === chip; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    apply();
  }));
  search.addEventListener('input', apply);
  if(reset) reset.addEventListener('click', () => {
    search.value = ''; filter = 'all';
    chips.forEach(c => { const on = c.dataset.filter === 'all'; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    apply(); search.focus();
  });
  apply();
})();
```
