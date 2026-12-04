# PhytoShop

Petite boutique en ligne, cinq produits. **Phytopower**, une sucette bleue à 0,20 €, slogan « Le goût de la force ». **Phytoboomer**, un robot humanoïde à 499,99 €, slogan « Un robot au boulot, des grands-parents au repos ! ». **Phytovite**, des baskets blanches et bleues à 99,99 €, éclair jaune fluo et grandes ailes bleues et blanches, slogan « Phytovite va plus vite que l’ombre ». **Phytofresh**, un caleçon anti-transpirant bleu et jaune fluo à 14,99 €, slogan « Garde la fraîcheur, même dans le feu de l’action ». **Phytogame**, une tour PC gamer blanche et bleue à 899,99 €, slogan « Pas de lag, que des frags ».

Le dépôt GitHub et le service Render s’appellent `phytoshop`. Le nom affiché de la boutique est PhytoShop.

Le projet sert de base aux stagiaires : on le personnalise dans GitHub Codespaces, puis on le publie sur Render. Le site affiche un en-tête, les cinq produits, une fiche chacun, un panier (ajout, retrait, quantité, total) enregistré dans le navigateur, et une étape de commande. Il n’y a pas de backend.

## Pourquoi TypeScript sans framework

Le code est en **TypeScript** avec **Vite** (serveur de développement et build) et **Vitest** (tests). Pas de React ni d’autre framework.

Pour un premier projet, le navigateur reste visible : une page est une fonction qui renvoie du HTML, un clic met à jour le panier, puis on réaffiche. Moins de notions d’un coup (pas de JSX, pas de hooks). Les données du catalogue sont dans un seul fichier. La logique du total est isolée et testée, en centimes, pour que 0,20 € × 3 fasse exactement 0,60 €. Si l’équipe passe plus tard à un framework, le découpage données / calculs / affichage se réutilise.

## Ouvrir le projet dans Codespaces

Les postes Windows du bureau n’ont pas les droits d’installation. Tout se fait dans le navigateur.

1. Ouvrez le dépôt GitHub `phytoshop`.
2. Cliquez sur le bouton vert **Code**.
3. Onglet **Codespaces**, puis **Create codespace on main** (ou sur votre branche).
4. Attendez la fin de la création. Le conteneur installe Node.js 22 LTS et lance `npm install`.
5. Quand l’éditeur est prêt, ouvrez un terminal et lancez :

```bash
npm run dev
```

6. Une notification propose le port **5173**. Cliquez sur **Ouvrir dans le navigateur**. Sinon : panneau **Ports**, ligne 5173, icône de globe.

Le site se recharge quand vous enregistrez un fichier.

## Scripts

| Commande         | Rôle                                           |
| ---------------- | ---------------------------------------------- |
| `npm run dev`    | Site local (Vite, port 5173)                   |
| `npm run build`  | Vérifie les types et produit le dossier `dist` |
| `npm test`       | Lance les tests                                |
| `npm run lint`   | ESLint                                         |
| `npm run format` | Prettier                                       |

## Structure

```text
.devcontainer/devcontainer.json   Codespaces : Node 22, npm install, port 5173
render.yaml                       Déploiement Render (site statique, nom phytoshop)
index.html                        Page unique
public/images/                    Photos et illustrations (WebP + PNG de repli)
src/config.ts                     Décor de saison (`seasonalTheme`)
src/promo-codes.ts                Codes promo (Phytonoël10, −10 %)
src/i18n/                         Textes FR, EN, ES et 中文
src/data/products.ts              Le catalogue : nom, prix, image, lien Stripe
src/cart.ts                       Calculs du panier (testés, en centimes)
src/checkout.ts                   Liens Stripe et commande simulée
src/ui.ts                         HTML des pages
src/main.ts                       Clics, panier, navigation
src/style.css                     Apparence
```

Les adresses (`/`, `/produit/phytopower`, `/produit/phytoboomer`, `/produit/phytovite`, `/produit/phytofresh`, `/produit/phytogame`, `/meilleures-ventes`, `/panier`, `/commande`) sont gérées dans le navigateur. Au rafraîchissement, Render renvoie `index.html` (règle dans `render.yaml`).

## Changer les produits

Ouvrez `src/data/products.ts`. Le tableau `products` contient Phytopower, Phytoboomer, Phytovite, Phytofresh et Phytogame. Pour un produit de plus, copiez un bloc, collez-le à la suite, et changez `id`, textes, prix et image. La grille du catalogue s’adapte toute seule.

- `name`, `shortDescription`, `description` : textes affichés.
- `priceCents` : prix en **centimes**. `20` = 0,20 €. `49999` = 499,99 €. On évite les nombres à virgule : 499,99 + 3 × 0,20 doit faire 500,59 €, pas un centime à côté.
- `image` : chemin sous `public/`. Exemple : mettez `photo.jpg` dans `public/images/`, puis `image: '/images/photo.jpg'`. Les cinq produits sont servis en WebP (320, 640 et 1024 px). Phytopower, Phytoboomer et Phytofresh ont un PNG de repli, Phytovite et Phytogame un JPG. La photo des Phytovite est affichée en entier (`object-fit: contain`) pour garder les ailes.
- `id` : identifiant stable, sans espace (`phytopower`, `phytoboomer`, `phytovite`, `phytofresh`, `phytogame`). L’adresse de la fiche est `/produit/` + cet id.
- `promo` : `null` désactive l’offre. Phytopower : `buy: 4`, `free: 1`. Phytoboomer : `percentOff: 20` et `giftName` (un cadeau par robot). Phytovite : `percentOff: 20`, sans cadeau (99,99 € → 79,99 €). Phytofresh : `buy: 2`, `free: 1` (3 = 29,98 €, 6 = 59,96 €). Phytogame : `giftName` seulement (899,99 €, une souris gamer par tour).

Les avis sont dans `src/data/reviews.ts` (prénom, note, date, texte en quatre langues). Ce sont des avis fictifs : la fiche l’indique.

## Langues

Le sélecteur **FR / EN / ES / 中文** est dans la navigation. Le français est la langue de départ. Le choix est enregistré dans le navigateur.

Les textes affichés sont dans `src/i18n/fr.ts`, `en.ts`, `es.ts` et `zh.ts`. Les noms PhytoShop, Phytopower, Phytoboomer, Phytovite, Phytofresh, Phytogame et le code Phytonoël10 ne se traduisent pas. Les prix restent en euros, avec la présentation de la langue choisie.

## Décor de Noël

Dans `src/config.ts`, `seasonalTheme` vaut `'noel'` ou `null`.

- `'noel'` : neige, guirlandes lumineuses, sapins, cadeaux et branches sur les côtés, bonnet sur le logo. Le décor reste dans les marges, derrière les cartes, ne capte pas les clics, et ne bouge plus si le visiteur demande moins d’animations. Sur un écran étroit, les côtés disparaissent pour ne pas gêner.
- `null` : aucun décor. Le reste du site ne change pas.

## Liens Stripe (mode test)

Sans lien, le bouton **Confirmer la commande simulée** affiche une page de confirmation. Rien n’est payé : le site marche tel quel.

Pour brancher un vrai paiement de test :

1. Créez un compte sur [Stripe](https://dashboard.stripe.com/register) et restez en **mode test** (interrupteur en haut à droite).
2. **Produits** → créez Phytopower → **Payment Link** → copiez l’URL. Elle ressemble à `https://buy.stripe.com/test_…`.
3. Collez-la dans `stripePaymentLink`. Laissez `''` si vous n’avez pas encore le lien.
4. Rechargez le site. Sur la commande, un bouton **Payer sur Stripe (mode test)** s’ouvre dans un nouvel onglet.
5. Carte de test Stripe : `4242 4242 4242 4242`, une date future, un CVC quelconque.

Un Payment Link concerne **un article**. Il ne reprend pas automatiquement le total du panier, la quantité choisie ici, ni le code promo (Phytonoël10, −10 %). Ces réductions apparaissent seulement sur la commande simulée. Tant qu’un article du panier n’a pas de lien valide, la confirmation simulée reste le chemin principal.

Les codes se règlent dans `src/promo-codes.ts`.

## Déployer sur Render

1. Compte sur [Render](https://render.com) et autorisation d’accès au dépôt GitHub.
2. **New** → **Blueprint**.
3. Choisissez le dépôt `phytoshop`. Render lit `render.yaml`. Le service s’appelle `phytoshop`.
4. Vérifiez la commande de build `npm ci && npm run build` et le dossier publié `dist`.
5. Lancez le déploiement. L’URL du site statique s’affiche en fin de build.

Chaque push sur la branche suivie par Render redéploie le site.

## Git, en bref

Ne commitez pas directement sur `main`.

```bash
git checkout -b prenom/deuxieme-produit
# modifier les fichiers
git status
git add src/data/products.ts
git commit -m "Ajoute un deuxième produit"
git push -u origin prenom/deuxieme-produit
```

Sur GitHub : **Compare & pull request**, décrivez le changement, puis ouvrez la PR. Un relecteur commente. Après accord, la PR est fusionnée dans `main`.

## Idées d’exercices

1. Ajouter un troisième produit dans `src/data/products.ts` (id, texte, prix en centimes, image) et vérifier la fiche, le panier et le total.
2. Changer les bleus dans `:root` au début de `src/style.css`.
3. Ajouter un champ `format` (par exemple « sachet de 10 ») et l’afficher sur la fiche.
4. Coller un Payment Link de test et contrôler que le bouton Stripe apparaît.
5. Afficher un message si le panier dépasse 1,00 €.
