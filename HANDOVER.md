# Reprise / installation
Version candidate 0.1.0-bêta. Décompresser l'archive : les fichiers index.html, style.css, theory.js, app.js, sw.js, manifest.json, icônes et .nojekyll sont à la racine.
1. Créer un dépôt GitHub vide.
2. Importer les fichiers extraits à la racine, pas le ZIP. Inclure les documents et tests ; .github/workflows/qa.yml est optionnel pour servir le site, mais nécessaire au CI. Ne pas imbriquer index.html dans un dossier.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save. Attendre la publication, ouvrir le lien GitHub Pages. Un dépôt public rend le code public ; aucune donnée personnelle incluse.
4. Safari iPhone : Partager > Sur l'écran d'accueil. PWA hors ligne prévue mais non validée sur appareil.
5. Pour les évolutions, créer dev depuis main. Tests sur dev ; revue utilisateur ; fusion vers main seulement après validation. Taguer la version stable initiale après validation. Pour retour arrière, restaurer le commit stable et incrémenter le nom du cache SW si nécessaire.
Le zip constitue une sauvegarde autonome ; aucun outil de compilation requis pour l'application. Tests : voir TESTS.md. Dépôt et hébergement à créer par Guillaume ; pas d'action effectuée sur son compte.
