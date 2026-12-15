/* ═══════════════════════════════════════════════════════════
   LYSOA — script commun à toutes les pages
   ═══════════════════════════════════════════════════════════ */

/* ── Informations centralisées ───────────────────────────────
   SIRET : à changer UNIQUEMENT ici. Il s'affiche partout où la
   page contient <span data-siret>.
   ⚠ Deux numéros circulent : 848 282 834 00018 (affiché jusqu'ici)
     et 844 524 116 00036 (indiqué par l'hébergeur et l'INSEE).
     À vérifier avec LYSOA avant la mise en ligne.            */
const LYSOA = {
  siret: '848 282 834 00018'
};

document.querySelectorAll('[data-siret]').forEach(el => { el.textContent = LYSOA.siret; });

/* ── Menu mobile ─────────────────────────────────────────── */
(function(){
  const btn = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if(!btn || !links) return;
  function setOpen(open){
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  btn.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && links.classList.contains('open')){ setOpen(false); btn.focus(); }
  });
})();

/* ── Panneau d'accessibilité ─────────────────────────────── */
(function(){
  const panel = document.getElementById('a11y-panel');
  if(!panel) return;
  const toggles = [document.getElementById('a11y-toggle'), document.getElementById('a11y-fab')].filter(Boolean);
  let textScale = 100;

  function setOpen(open, from){
    panel.classList.toggle('open', open);
    toggles.forEach(t => t.setAttribute('aria-expanded', open ? 'true' : 'false'));
    if(open){ const first = panel.querySelector('button'); if(first) first.focus(); }
    else if(from){ from.focus(); }
  }
  toggles.forEach(t => t.addEventListener('click', () => setOpen(!panel.classList.contains('open'), t)));

  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && panel.classList.contains('open')) setOpen(false, toggles.find(t => t.offsetParent) || toggles[0]);
  });
  document.addEventListener('click', e => {
    if(panel.classList.contains('open') && !e.target.closest('.a11y-panel') && !toggles.some(t => t.contains(e.target))) setOpen(false);
  });

  panel.addEventListener('click', e => {
    const b = e.target.closest('button');
    if(!b) return;
    const action = b.dataset.a11y, cls = b.dataset.a11yToggle, font = b.dataset.font;
    if(action === 'text-up' || action === 'text-down'){
      textScale = action === 'text-up' ? Math.min(textScale + 10, 140) : Math.max(textScale - 10, 90);
      document.body.style.fontSize = textScale + '%';
    } else if(cls){
      const on = document.body.classList.toggle(cls);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    } else if(font){
      const wasOn = document.body.classList.contains('font-' + font);
      ['atkinson','lexend','opendyslexic'].forEach(f => document.body.classList.remove('font-' + f));
      panel.querySelectorAll('[data-font]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      if(!wasOn){ document.body.classList.add('font-' + font); b.setAttribute('aria-pressed', 'true'); }
    } else if(action === 'reset'){
      textScale = 100;
      document.body.style.fontSize = '';
      ['a11y-contrast','a11y-grayscale','a11y-invert','a11y-light-bg','a11y-underline','a11y-readable','font-atkinson','font-lexend','font-opendyslexic'].forEach(c => document.body.classList.remove(c));
      panel.querySelectorAll('[aria-pressed]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    }
  });
})();

/* ── Cartes entièrement cliquables (le vrai lien est dans le titre) ── */
document.querySelectorAll('.card-link').forEach(card => {
  const link = card.querySelector('h2 a, h3 a, strong a');
  if(!link) return;
  card.addEventListener('click', e => {
    if(e.target.closest('a, button')) return;
    if(window.getSelection && String(window.getSelection())) return; // laisse sélectionner le texte
    link.click();
  });
});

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

/* ── Actualités : état vide affiché seulement s'il n'y a aucun article ── */
(function(){
  const list = document.getElementById('news-list'), empty = document.getElementById('news-empty');
  if(list && empty) empty.hidden = list.querySelector('article') !== null;
})();

/* ── Formulaire de contact ───────────────────────────────── */
(function(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const alertBox = document.getElementById('form-alert');
  const MAX_CV = 5 * 1024 * 1024;
  const CV_EXT = ['pdf','doc','docx','odt'];

  // Heure d'ouverture : envoyer.php refuse les envois trop rapides (robots)
  document.getElementById('cf-ouverture').value = Math.floor(Date.now() / 1000);

  // Motif pré-sélectionné depuis le lien (?motif=devis|candidature|question)
  const params = new URLSearchParams(location.search);
  const motif = (params.get('motif') || '').replace(/[^a-z]/g, '');
  const radio = motif && form.querySelector('input[name="motif"][value="' + motif + '"]');
  if(radio) radio.checked = true;

  // Erreur renvoyée par envoyer.php (?erreur=…)
  const ERREURS = {
    champs: 'Certains champs obligatoires sont vides ou incorrects. Vérifiez le formulaire.',
    fichier: 'Le CV n’a pas été accepté : il doit être au format PDF, DOC, DOCX ou ODT et peser 5 Mo au maximum.',
    robot: 'Votre message n’a pas pu être envoyé. Patientez quelques secondes avant de valider le formulaire, puis réessayez.',
    envoi: 'Une erreur technique a empêché l’envoi. Réessayez plus tard, ou écrivez-nous directement à lysoa.martinique@gmail.com.'
  };
  const err = params.get('erreur');
  if(err && ERREURS[err]) showAlert(ERREURS[err]);

  function showAlert(msg){
    alertBox.innerHTML = '';
    const p = document.createElement('p'); p.textContent = msg; alertBox.appendChild(p);
    alertBox.hidden = false;
    alertBox.focus();
  }

  function setError(field, errId, msg){
    const el = document.getElementById(errId);
    el.textContent = msg; el.hidden = !msg;
    if(field){ field.setAttribute('aria-invalid', msg ? 'true' : 'false'); field.classList.toggle('invalid', !!msg); }
  }

  function validate(){
    const errors = [];
    const motifChecked = form.querySelector('input[name="motif"]:checked');
    setError(null, 'err-motif', motifChecked ? '' : 'Choisissez le motif de votre message.');
    form.querySelectorAll('input[name="motif"]').forEach(r => r.setAttribute('aria-invalid', motifChecked ? 'false' : 'true'));
    if(!motifChecked) errors.push(form.querySelector('input[name="motif"]'));

    const nom = form.nom, email = form.email, tel = form.telephone, msg = form.message, cv = form.cv, rgpd = form.consentement;
    const add = (field, id, m) => { setError(field, id, m); if(m) errors.push(field); };
    add(nom, 'err-nom', nom.value.trim() ? '' : 'Indiquez votre nom et votre prénom.');
    add(email, 'err-email', !email.value.trim() ? 'Indiquez votre adresse e-mail.' : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'L’adresse e-mail n’est pas valide. Exemple : nom@entreprise.fr'));
    add(tel, 'err-tel', !tel.value.trim() || /^[0-9 +().-]{6,20}$/.test(tel.value.trim()) ? '' : 'Le numéro de téléphone n’est pas valide.');
    add(msg, 'err-message', msg.value.trim() ? '' : 'Écrivez votre message.');
    let cvMsg = '';
    if(cv.files && cv.files[0]){
      const f = cv.files[0], ext = f.name.split('.').pop().toLowerCase();
      if(!CV_EXT.includes(ext)) cvMsg = 'Le CV doit être au format PDF, DOC, DOCX ou ODT.';
      else if(f.size > MAX_CV) cvMsg = 'Le CV dépasse 5 Mo. Envoyez un fichier plus léger.';
    }
    add(cv, 'err-cv', cvMsg);
    add(rgpd, 'err-rgpd', rgpd.checked ? '' : 'Cochez cette case pour que nous puissions traiter votre demande.');
    return errors;
  }

  form.addEventListener('submit', e => {
    const errors = validate();
    if(errors.length){
      e.preventDefault();
      showAlert(errors.length === 1 ? 'Le formulaire contient 1 erreur. Corrigez-la puis renvoyez le message.' : 'Le formulaire contient ' + errors.length + ' erreurs. Corrigez-les puis renvoyez le message.');
      errors[0].focus();
      return;
    }
    const btn = document.getElementById('cf-submit');
    btn.disabled = true; btn.textContent = 'Envoi en cours…';
  });
})();
