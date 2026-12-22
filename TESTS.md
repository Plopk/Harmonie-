# Rapport de tests — bêta 01
## Réalisé
- Syntaxe JS (Node) : theory.js, app.js, sw.js.
- test-theory.cjs : 353 questions uniques ; correspondance qualité/demi-tons pour chaque question ; cinq tirages de choix par question (quatre options distinctes, bonne réponse présente) ; cinq exemples indépendants ; trois cycles complets, aucune répétition immédiate.
- test-flow.cjs : DOM simulé, 100 enchaînements degré/qualité, mauvaises réponses, transition automatique, navigation tableau et retour ; pas un test navigateur.
## Non réalisé / limitation
- test-browser.cjs préparé pour Chromium/WebKit, trois tailles mobiles. Tentative locale Chromium échouée au lancement, binaire système manquant ; WebKit Playwright absent. Aucun résultat de rendu ni absence de régression navigateur déclaré.
- Installation iPhone, hors ligne et rendu Safari réel non vérifiés.
- Pas de données métier persistées, donc pas de migration ni sauvegarde de progression.
## Reproduction
node test-theory.cjs et node test-flow.cjs. Pour navigateur : npm install, npx playwright install --with-deps chromium webkit, node test-browser.cjs. Le workflow GitHub Actions exécute ces commandes et conserve les captures disponibles.
