# Plan — Hamza_Business (Frontend React)

## Contexte

- **Frontend** : React + TanStack Start (Vite) — c'est ce que Lovable utilise.
- **Backend** : Laravel séparé (que tu développeras en parallèle, hors Lovable).
- **Cible** : clients Sénégal & Maroc — produits alimentaires & cosmétiques marocains.
- **Devise** : FCFA (XOF), interface en français.
- **Paiements prévus** : Stripe (carte), Mobile Money (Orange Money / Wave), Paiement à la livraison.
- **Identité visuelle** : Corporate bleu (logo Hamza_Business) — palette `#1B3A6B`, `#2E5A9E`, `#F8FAFC`, `#0F1E3D`.

## Architecture choisie

Le frontend React **consomme l'API Laravel** via HTTP (JSON). Pour rester souples pendant que tu construis Laravel, je vais :
1. Centraliser les appels API dans `src/lib/api/` avec un client `fetch` configurable via `VITE_API_URL`.
2. Mettre en place une **couche de mocks** (données factices) activable par flag : ça te permet de voir tout le site fonctionner *avant* que Laravel soit prêt. Tu basculeras sur Laravel en changeant simplement `VITE_API_URL`.
3. Définir des **types TypeScript** clairs pour Product, Order, Customer, etc. Ces types serviront aussi de contrat pour ton API Laravel.

## Pages & routes à créer

### Espace public (clients)
- `/` — Accueil : hero, produits vedettes, catégories, présentation marque
- `/catalogue` — Liste produits avec filtres (catégorie, prix, recherche)
- `/produit/$slug` — Détail produit (galerie, description, ajout panier)
- `/panier` — Panier d'achat
- `/checkout` — Validation commande (livraison + paiement)
- `/commande/$id/confirmation` — Confirmation après commande
- `/mon-compte` — Espace client (commandes, infos perso)
- `/connexion` & `/inscription` — Auth client
- `/contact`, `/a-propos` — Pages institutionnelles

### Espace admin (toi)
- `/admin` — Dashboard : CA, commandes du jour, stock bas, graphiques
- `/admin/produits` — Liste + CRUD produits
- `/admin/produits/nouveau` & `/admin/produits/$id` — Formulaire produit
- `/admin/commandes` — Liste commandes + filtres par statut
- `/admin/commandes/$id` — Détail commande, changement statut
- `/admin/stocks` — Vue stocks, alertes rupture
- `/admin/clients` — Liste clients
- `/admin/connexion` — Login admin

## Composants clés

- **Layout public** : Header (logo, nav, panier, compte), Footer
- **Layout admin** : Sidebar nav, header avec profil
- **ProductCard, ProductGrid, ProductFilters**
- **CartDrawer** (panier latéral)
- **OrderStatusBadge** (En attente / Confirmée / Expédiée / Livrée / Annulée)
- **StatCard, RevenueChart, OrdersChart** (dashboard)
- **DataTable** réutilisable (produits, commandes, clients)

## Stack technique (côté frontend)

- **TanStack Router** : routing fichiers
- **TanStack Query** : cache & sync API
- **Tailwind v4 + shadcn/ui** : composants UI (déjà installés)
- **Zod** : validation formulaires
- **react-hook-form** : formulaires
- **Recharts** : graphiques dashboard
- **Zustand** : panier (state global léger persistant en localStorage)
- **Lucide icons**

## Découpage en étapes (livraisons progressives)

Je propose de construire en **5 étapes** pour qu'on puisse valider au fur et à mesure :

**Étape 1 — Fondations & design system**
- Palette de couleurs, typographie, tokens dans `styles.css`
- Layout public (header avec logo, footer)
- Page d'accueil avec hero + sections principales
- Données mock initiales (10-15 produits exemples)

**Étape 2 — Catalogue client**
- Page catalogue avec filtres
- Page détail produit
- Panier (drawer + page) avec persistance

**Étape 3 — Checkout & espace client**
- Tunnel de commande (livraison Sénégal/Maroc + choix paiement)
- Auth client (inscription/connexion)
- Espace mon compte + historique commandes

**Étape 4 — Espace admin**
- Login admin séparé
- Dashboard avec stats & graphiques
- CRUD produits (avec upload image)
- Gestion commandes (changement statuts)
- Gestion stocks

**Étape 5 — Intégration Laravel & finitions**
- Documentation des endpoints API attendus (que tu donneras à Laravel)
- Bascule des mocks vers vraies API
- Tests bout-en-bout, SEO, responsive mobile

## Détails techniques

### Contrat API attendu de Laravel
Je vais générer un fichier `API_CONTRACT.md` listant chaque endpoint que ton Laravel devra exposer :
- `GET /api/products`, `GET /api/products/{slug}`, `POST /api/admin/products`...
- `POST /api/orders`, `GET /api/orders/{id}`...
- `POST /api/auth/login`, `POST /api/auth/register`...
- Format des réponses JSON, codes d'erreur, headers d'auth (Bearer token Sanctum).

Ce document te servira de cahier des charges côté Laravel.

### Authentification
Côté React : on stocke le token JWT/Sanctum en localStorage + en-tête `Authorization: Bearer ...` sur chaque requête. Côté Laravel : tu utilises **Laravel Sanctum** (recommandé pour SPA + API).

### CORS
Ton Laravel devra autoriser l'origine du frontend dans `config/cors.php`. Je documenterai ça.

### Paiements
Pour Stripe et Mobile Money, l'intégration réelle se fera côté Laravel (sécurité des clés secrètes). Le frontend appellera ton API qui retournera une URL de redirection (Stripe Checkout) ou un statut de paiement.

## Ce que je vais livrer dans cette session

Je propose de commencer par **l'Étape 1 (fondations + accueil)** dans cette session. À la fin tu auras :
- Un site qui s'affiche avec ton identité visuelle Hamza_Business
- Logo intégré, navigation, page d'accueil convaincante
- Des données mock prêtes pour la suite
- Le squelette propre pour enchaîner sur le catalogue

On valide ensuite et on passe à l'étape 2.

---

**Tu valides ce plan ?** Si oui, je démarre l'Étape 1 immédiatement. Si tu veux ajuster (ajouter/retirer des fonctionnalités, changer l'ordre des étapes, multilingue arabe en plus, etc.), dis-moi avant qu'on lance la construction.
