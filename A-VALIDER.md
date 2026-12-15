# Site LYSOA — points à valider avec LYSOA

Ce fichier est un document de travail : **ne pas le mettre en ligne** (le `.htaccess` bloque de toute façon son accès).
Sur le site, ces points n'apparaissent plus : ils sont repérés dans le code par un commentaire `<!-- À VALIDER : … -->`.
Pour les retrouver : rechercher « À VALIDER » dans les fichiers HTML.

## 1. Chiffres et affirmations affichés sur le site

| Point | Affiché actuellement | Pages concernées | À faire |
|---|---|---|---|
| Part de salariés en situation de handicap | « 55 % » | Accueil (×4), À propos (×3) | Confirmer le chiffre, ou le retirer |
| « Première EA habilitée CDD Tremplin en Martinique » | « 1ʳᵉ EA CDD Tremplin » | Accueil (×4), À propos (×4) | Confirmer, ou reformuler sans « première » |
| Année de fondation | « 2018 » | Accueil (×4), À propos (×4) | Confirmer (l'INSEE indique 2018 ; 2019 circule aussi) |
| Nombre de clients | « 40+ clients » a été **retiré** et remplacé par « Local · Martinique » | Clients | Donner un chiffre vérifié si on veut le remettre |
| Locaux accessibles | « Locaux adaptés aux personnes en situation de handicap » | Contact | Confirmer |
| Photo de l'équipe | Visuel d'attente (logo + « Une équipe engagée à Fort-de-France ») | À propos | Fournir une photo (avec l'accord des personnes) |

## 2. Informations légales

| Point | Affiché actuellement | Page | À faire |
|---|---|---|---|
| **SIRET** | 848 282 834 00018 | Pied de page (toutes les pages), Mentions légales | **Deux numéros circulent** : 848 282 834 00018 (site actuel) et 844 524 116 00036 (hébergeur et INSEE). Vérifier sur annuaire-entreprises.data.gouv.fr, puis corriger en haut de `script.js` **et** dans le code des pages (rechercher « 848 282 834 00018 ») |
| Forme juridique | « association déclarée » (d'après l'INSEE) | Mentions légales | Confirmer |
| Capital social | Ligne retirée | Mentions légales | À ajouter seulement s'il s'agit d'une société |
| N° de TVA intracommunautaire | Ligne retirée | Mentions légales | À ajouter si LYSOA en a un |
| Directrice de la publication | « Mme Cindy Rilos » | Mentions légales | Ajouter sa fonction (présidente, directrice…) |
| Hébergeur | « o2switch (o2switch.fr), France » | Mentions légales | Ajouter raison sociale, adresse postale et téléphone (obligatoire) |
| Référent données personnelles | Adresse e-mail de LYSOA | Politique de confidentialité | Indiquer le nom ou la fonction de la personne |
| Durées de conservation | 3 ans (contacts, devis), 2 ans (candidatures non retenues) | Politique de confidentialité | Faire valider par LYSOA |
| Dates | « 15 décembre 2026 » | Politique de confidentialité, Déclaration d'accessibilité | Mettre la date réelle de mise en ligne |

## 3. Avant la mise en ligne sur o2switch

- Créer l'adresse e-mail **site@lysoa-ea.com** dans le cPanel (expéditeur des messages du formulaire, sinon risque de spam).
- Envoyer un vrai message test depuis le formulaire, avec et sans CV.
- Remplir les **redirections 301** dans `.htaccess` avec la liste des anciennes adresses du site et de ses articles.
- Publier les vraies offres d'emploi (modèle en commentaire dans `candidats.html`) et les premiers articles (modèle dans `actualites.html`).
- Repasser **WAVE** (wave.webaim.org) sur chaque page une fois en ligne.
- Ne pas mettre en ligne ce fichier `A-VALIDER.md`.
