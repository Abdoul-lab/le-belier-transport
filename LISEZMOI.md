# Site web LE BELIER TRANSPORT

Site statique (HTML, CSS, JavaScript), sans installation ni outil de compilation.

## Ouvrir le site
Double-cliquez sur `index.html` : le site s'ouvre dans votre navigateur.

## Contenu
- `index.html` : Accueil
- `services.html` : Services (Audit interne privé, Droit des sociétés, Fiscalité, Ressources humaines)
- `a-propos.html` : À propos (histoire, mission, valeurs, équipe)
- `contact.html` : Contact (coordonnées et formulaire)
- `merci.html` : page affichée après l'envoi du formulaire
- `mentions-legales.html` : mentions légales (obligatoires)
- `confidentialite.html` : politique de confidentialité (RGPD)
- `404.html` : page affichée quand une adresse n'existe pas
- `sitemap.xml` et `robots.txt` : fichiers destinés à Google
- `_headers` : en-têtes de sécurité appliqués par Netlify
- `assets/style.css` : couleurs et mise en page (couleurs modifiables en haut du fichier)
- `assets/main.js` : menu mobile, animations, formulaire
- `assets/fonts/` : polices Inter et Playfair Display, hébergées sur le site (aucun appel à Google)
- `assets/og-image.png` : image affichée quand le site est partagé (LinkedIn, WhatsApp…)
- `assets/apple-touch-icon.png` : icône sur l'écran d'accueil des iPhone

## À compléter
1. **Tous les textes entre crochets**, par exemple `[Adresse du cabinet]`, `[contact@exemple.com]`,
   `[Nom du dirigeant]`, `[XX]`, `[Raison sociale]`, `[SIREN]`, `[date]`.
   Pour les retrouver, cherchez le caractère `[` dans chaque fichier.
   Remplacez aussi les liens `tel:` et `mailto:` par les vrais numéros et adresses.
2. **Le nom de domaine** : remplacez partout `https://www.votre-domaine.fr` par l'adresse réelle du site
   (pages HTML, `sitemap.xml`, `robots.txt`).
3. **Les mentions légales** : vérifiez l'adresse de l'hébergeur Netlify sur sa page légale officielle,
   et complétez la mention de profession réglementée si elle s'applique.
4. **Les données structurées** (bloc `application/ld+json` en haut de `index.html`) reprennent l'adresse,
   le téléphone et l'e-mail : remplacez-les aussi.

Après chaque modification, redéposez le dossier dans Netlify (onglet **Deploys**, zone de dépôt en bas de page).

## Formulaire de contact
Le formulaire est branché sur **Netlify Forms** : il ne fonctionne qu'une fois le site en ligne sur Netlify
(en local, la page `merci.html` s'affiche mais aucun message n'est envoyé).
- Les messages apparaissent dans Netlify : **Site > Forms > contact**.
- Pour les recevoir par e-mail : **Site configuration > Notifications > Form submission notifications > Add notification > Email**.
- Anti-spam : un champ piège invisible (`bot-field`) bloque la plupart des robots.

## Mise en ligne
**Sur Netlify (recommandé)** :
1. Créez un compte sur https://app.netlify.com
2. Menu **Add new site > Deploy manually**, puis glissez-déposez le dossier du site.
3. Dans **Site configuration > Forms**, vérifiez que la détection des formulaires (« Form detection ») est activée,
   puis redéposez le dossier si elle ne l'était pas.
4. Configurez la notification e-mail (voir ci-dessus) et envoyez un message de test.
5. Pour utiliser votre nom de domaine : **Domain management > Add a domain**.

Si vous ajoutez une carte Google Maps (iframe), ajoutez `frame-src https://www.google.com;` dans la ligne
`Content-Security-Policy` du fichier `_headers`, sinon la carte sera bloquée.
La carte Google dépose des cookies : il faudrait alors ajouter un bandeau de consentement.
Un simple lien « Voir sur Google Maps » évite ce problème.

Le dossier peut être déposé tel quel sur n'importe quel hébergeur (Netlify, Vercel, GitHub Pages, OVH, Hostinger…).

## Discrétion du fondateur
Le fondateur souhaite rester discret : le site parle uniquement au nom de LE BELIER TRANSPORT.
- Ne pas ajouter de nom, de photo, de citation signée ni de parcours personnel (accueil, À propos).
- Seule mention nominative : le directeur de la publication dans `mentions-legales.html` (obligation légale).
- Adresse : utiliser une adresse de domiciliation, pas le domicile. Pas de carte Google Maps.
- E-mail générique (`contact@…`) et numéro professionnel.
- Nom de domaine : activer la protection des données du propriétaire (WHOIS) chez le registraire.
