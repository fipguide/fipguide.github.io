## Objet

Un guide pratique pour des textes français homogènes : trait d’union, tirets, formulations inclusives, espaces (p. ex. monnaie), ponctuation des listes et notes techniques pour les rédacteurs.

**Standard :** français de France, vouvoiement
**Ton :** aimable et factuel, d’allure officielle mais clairement issu d’un projet communautaire

## Principes de base

1. **Lisibilité** avant l’effet de style
2. **Cohérence** dans toutes les publications
3. **Accessibilité** (vérifier la compatibilité avec les lecteurs d’écran)

## 1. Ton et adresse

**Attitude :** aimable et factuel. Le guide doit paraître fiable et officiel, tout en restant clairement l’œuvre d’une communauté, pour la communauté.

- Vouvoiement lorsque le lecteur est interpellé (« Veuillez vous informer de la situation actuelle avant le départ »)
- Le texte courant s’adresse aussi directement au lecteur (« vous pouvez acheter le billet au guichet »)
- Phrases courtes, voix active, pas de jargon
- Signaler clairement les informations non confirmées (« Nous supposons … », « n’est pas encore officiellement confirmé »)
- Pas de point d’exclamation, pas de langage familier

## 2. Langage inclusif

**Standard :** formulations épicènes, sans point médian

- `le personnel`, `les agents`, `les voyageurs`, `les titulaires`, `les personnes`
- Privilégier les termes collectifs ou la fonction plutôt que le genre

**Règles :**

- Pas de point médian (`agent·e·s`), pas de parenthèses ni de barres obliques
- Éviter les doublets lourds (« les agents et les agentes ») dans les phrases courantes
- Rester cohérent dans tout le document

## 3. Terminologie et orthographe

- Toujours utiliser les termes et les titres conformes à `translation.yaml`
- Noms d’opérateurs et de produits dans leur graphie d’origine (`ŽRS`, `Navigo Easy`, `OV-pas`)
- Catégories de trains entre accents graves : `ICE`, `RER`
- Majuscules pour les produits FIP : `Coupon FIP`, `Billet FIP 50`, `Carte FIP`

## 4. Titres et structure

- Titres en minuscules (seule la première lettre en majuscule), sans point final
- Niveau 2 pour les sections principales, niveau 3 pour les sous-sections, sans sauter de niveau
- L’ordre et les titres des sections suivent l’archétype de la page
- Encadrés avec parcimonie : `warning` pour les restrictions, `important` pour les remarques essentielles, `tip` pour les recommandations

## 5. Listes

- Titres : pas de point final
- Listes de mots-clés : pas de point à la fin
- Listes de phrases : chaque élément se termine par un point
- Cohérence : une seule forme par liste

## 6. Liens, sources et notes de bas de page

- Le texte du lien décrit la destination (« aperçu des réductions de la ŽRS »), jamais « ici » ou « lien »
- Sources en note de bas de page directement après la ponctuation : `…suspendu.[^1]`
- Texte de la note : `Éditeur : titre`
- Liens internes relatifs (`/operator/zrs`), liens externes avec l’URL complète

## 7. Abréviations

- « p. ex. » avec points et espace insécable : `p. ex. Paris, Lyon` ; privilégier « par exemple » dans le texte courant
- « c.-à-d. » pour « c’est-à-dire », avec parcimonie
- Pas de points dans les sigles (`FIP`, `SNCF`, `RER`)
- « etc. » sans points de suspension ; ne pas combiner avec « p. ex. »

## 8. Nombres, monnaie, unités

- Espace insécable fine entre le nombre et l’unité : `3,20 €`, `50 km`, `50 %` (U+202F)
- Virgule décimale, espace insécable fine comme séparateur de milliers : `3,20`, `1 000` (U+202F)
- Pourcentage : espace avant le signe : `50 %`
- Plages : tiret demi-cadratin sans espace (`10–20`) ou « de 10 à 20 »
- Nombres de un à neuf en lettres dans le texte courant, à partir de 10 en chiffres ; toujours en chiffres avec unités, prix et heures

## 9. Dates et heures

- Date : `3 septembre 2026` (mois en toutes lettres, « 1er » pour le premier jour du mois) ; dans les tableaux `03/09/2026`
- Heure : format 24 heures avec « h » : `14 h 30`
- Changement de service : `changement de service 2026/2027`
- Périodes : tiret demi-cadratin sans espace : `lun.–ven.`, `2026–2027`

## 10. Trait d’union et composés

**Règle :** pas de trait d’union entre une abréviation et un nom. On écrit « billet FIP », « Coupon FIP », « personnel SNCF ». Le trait d’union est réservé aux mots composés usuels (« grande vitesse », « porte-bagages »).

**Exemples :**

- `Coupon FIP`, `Billet FIP 50`
- `personnel SNCF`
- `train à grande vitesse`

**Remarque :** utiliser le trait d’union insécable (U+2011) dans le CMS pour éviter les retours à la ligne dans des termes tels que `OV‑pas`.

## 11. Tirets : trait d’union vs. tiret

| Tiret               | Caractère | Unicode | Usage              | Exemple                               |
| ------------------- | --------- | ------- | ------------------ | ------------------------------------- |
| Trait d’union       | `-`       | U+002D  | Mots composés      | `porte-bagages`, `grand-père`         |
| Tiret demi-cadratin | `–`       | U+2013  | Plages et liaisons | `1999–2005`, `Paris–Lyon`             |
| Tiret d’incise      | `–`       | U+2013  | Incises            | « Le projet – une incise – continue » |

**Remarque :** le tiret cadratin (—) n’est pas utilisé. Les incises se marquent avec un tiret demi-cadratin entouré d’espaces.

## 12. Guillemets et apostrophes

- Guillemets : « … » avec espaces insécables fines à l’intérieur ; imbriqués : “…”
- Pas de guillemets droits `"` dans le texte courant
- Apostrophe : utiliser l’apostrophe typographique ’ (U+2019) plutôt que l’apostrophe droite ' (U+0027) dans les contenus en français
- Noms de produits et termes étrangers en italique (`_Navigo Easy_`) ou inchangés

## 13. Ponctuation et espaces

- Espace insécable avant `:` (U+00A0) ; espace insécable fine avant `;`, `?` et `!` (U+202F) ; pas d’espace avant `,` et `.`
- Traits d’union : pas d’espace avant ni après
- Incises : tiret demi-cadratin avec espaces (`texte – incise – texte`)
- Une seule espace après un point

## 14. Notes techniques

- Espace insécable : U+00A0 — HTML : `&nbsp;` — avant `:` et dans « p. ex. »
- Espace insécable fine : U+202F — HTML : `&#8239;` — pour les nombres, unités, monnaies, `;` `?` `!` et les guillemets « »
- Trait d’union insécable : U+2011 — empêche un retour à la ligne au trait d’union
- Tiret demi-cadratin : U+2013 — pour les plages et les incises
- Les espaces insécables (« p. ex. », `FIP 50`, nombre + unité ou monnaie, avant `:` `;` `?` `!` et dans les guillemets « ») sont insérées automatiquement par `layouts/_partials/content.html` ; une espace normale suffit dans le Markdown
- CMS : vérifier les caractères Unicode
- Accessibilité : tester avec des lecteurs d’écran

## 15. Exemples : avant → après

| Avant       | Après      |
| ----------- | ---------- |
| Billet-FIP  | billet FIP |
| 1999 - 2005 | 1999–2005  |
| 10€         | 10 €       |
| 50%         | 50 %       |
| ex.         | p. ex.     |

## 16. Référence rapide

| Règle           | Exemple            |
| --------------- | ------------------ |
| Produit FIP     | `Coupon FIP`       |
| Genre (épicène) | `le personnel`     |
| Monnaie         | `3,20 €` (U+202F)  |
| Pourcentage     | `50 %` (U+202F)    |
| Date            | `3 septembre 2026` |
| Heure           | `14 h 30`          |
| Plage           | `10–20`            |
| Guillemets      | « français »       |
