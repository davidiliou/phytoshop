# PhytoShop

Petite boutique en ligne avec **exactement deux plantes**. Le projet sert de base aux stagiaires : on le personnalise dans GitHub Codespaces, puis on le publie sur Render.

Le site affiche un en-tête, les deux produits, une fiche par plante, un panier (ajout, retrait, quantité, total) enregistré dans le navigateur, et une étape de commande. Il n’y a pas de backend.

## Pourquoi TypeScript sans framework

Le code est en **TypeScript** avec **Vite** (serveur de développement et build) et **Vitest** (tests). Pas de React ni d’autre framework.

Pour un premier projet, le navigateur reste visible : une page est une fonction qui renvoie du HTML, un clic met à jour le panier, puis on réaffiche. Moins de notions d’un coup (pas de JSX, pas de hooks). Les données des plantes sont dans un seul fichier. La logique du total est isolée et testée. Si l’équipe passe plus tard à un framework, le découpage données / calculs / affichage se réutilise.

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
render.yaml                       Déploiement Render (site statique)
index.html                        Page unique
public/images/                    Illustrations (à remplacer par vos photos)
src/data/products.ts              Les 2 produits : noms, prix, images, liens Stripe
src/cart.ts                       Calculs du panier (testés)
src/checkout.ts                   Liens Stripe et commande simulée
src/ui.ts                         HTML des pages
src/main.ts                       Clics, panier, navigation
src/style.css                     Apparence
```

Les adresses (`/`, `/produit/monstera`, `/panier`, `/commande`) sont gérées dans le navigateur. Au rafraîchissement, Render renvoie `index.html` (règle dans `render.yaml`).

## Changer les produits

Ouvrez `src/data/products.ts`.

- `name`, `shortDescription`, `description` : textes affichés.
- `priceCents` : prix en **centimes**. `2800` = 28,00 €. `1450` = 14,50 €.
- `image` : chemin sous `public/`. Exemple : mettez `photo.jpg` dans `public/images/`, puis `image: '/images/photo.jpg'`.
- `id` : identifiant stable, sans espace (`monstera`, `lavande`). L’adresse de la fiche est `/produit/` + cet id.

Gardez deux produits pour la démo. Un exercice plus bas propose d’en ajouter un troisième.

## Liens Stripe (mode test)

Sans lien, le bouton **Confirmer la commande simulée** affiche une page de confirmation. Rien n’est payé : le site marche tel quel.

Pour brancher un vrai paiement de test :

1. Créez un compte sur [Stripe](https://dashboard.stripe.com/register) et restez en **mode test** (interrupteur en haut à droite).
2. **Produits** → créez la plante → **Payment Link** → copiez l’URL. Elle ressemble à `https://buy.stripe.com/test_…`.
3. Collez-la dans `stripePaymentLink` de la plante correspondante. Laissez `''` si vous n’avez pas encore le lien.
4. Rechargez le site. Sur la commande, un bouton **Payer sur Stripe (mode test)** s’ouvre dans un nouvel onglet.
5. Carte de test Stripe : `4242 4242 4242 4242`, une date future, un CVC quelconque.

Un Payment Link concerne **un article**. Il ne reprend pas automatiquement le total du panier ni la quantité choisie ici (la quantité réglable se configure dans Stripe). La commande simulée, elle, utilise bien les quantités du panier. Tant qu’une plante du panier n’a pas de lien valide, la confirmation simulée reste le chemin principal.

## Déployer sur Render

1. Compte sur [Render](https://render.com) et autorisation d’accès au dépôt GitHub.
2. **New** → **Blueprint**.
3. Choisissez le dépôt `phytoshop`. Render lit `render.yaml`.
4. Vérifiez la commande de build `npm ci && npm run build` et le dossier publié `dist`.
5. Lancez le déploiement. L’URL du site statique s’affiche en fin de build.

Chaque push sur la branche suivie par Render redéploie le site.

## Git, en bref

Ne commitez pas directement sur `main`.

```bash
git checkout -b prenom/ajout-plante
# modifier les fichiers
git status
git add src/data/products.ts
git commit -m "Ajoute une fiche basilic"
git push -u origin prenom/ajout-plante
```

Sur GitHub : **Compare & pull request**, décrivez le changement, puis ouvrez la PR. Un relecteur commente. Après accord, la PR est fusionnée dans `main`.

## Idées d’exercices

1. Ajouter une troisième plante (id, texte, prix, image) et vérifier la fiche, le panier et le total.
2. Changer les couleurs dans `:root` au début de `src/style.css`.
3. Ajouter un champ `origine` dans les données et l’afficher sur la fiche.
4. Coller un Payment Link de test et contrôler que le bouton Stripe n’apparaît que pour cette plante.
5. Afficher un message si le panier dépasse 100 €.
