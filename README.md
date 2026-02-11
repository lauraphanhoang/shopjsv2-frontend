


# ShopJS v2 — Frontend (Next.js)

Frontend **Shop.js v2** : boutique en ligne avec catalogue produits, panier, authentification, paiement (création de commande) et interface admin (gestion des commandes).
Deploiement sur Vercel : [shopjsv2-frontend.vercel.app](https://shopjsv2-frontend-eight.vercel.app/)

## Stack
- **Next.js (App Router)**
- **React**
- **TailwindCSS**
- **Zustand** (state management : panier + auth)
- **API ShopJS v2 Backend** (Node/Express + Mongo)

---

## Fonctionnalités
### Côté utilisateur
- `/` : page d’accueil
- `/products` : liste des produits + recherche + boutons `+` / `-` pour gérer les quantités dans le panier
- `/products/[id]` : fiche produit + gestion quantité panier
- `/cart` : résumé panier (quantités, noms, prix) + bouton vers paiement
- `/payment` : page protégée (auth requise) + saisie adresse + création de commande

### Côté authentification
- `/users/signup` : création de compte
- `/users/login` : connexion

### Côté admin
- `/admin` : page protégée (admin requis)
- Liste des commandes

## Installation

```bash
yarn install

yarn dev
```


## Backend

- Backend repository: [shopjsv2-backend](https://github.com/lauraphanhoang/shopjsv2-backend)
