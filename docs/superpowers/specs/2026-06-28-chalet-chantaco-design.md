# Chalet Chantaco — Application d'accueil invités

**Date :** 2026-06-28  
**Stack :** React + Vite, Decap CMS, Netlify  
**URL cible :** chalet-chantaco.netlify.app

---

## Objectif

PWA mobile-first pour accueillir les invités du Chalet Chantaco (22 Allée des Fragons, Lot 232 Khelus, 33470 Gujan-Mestras). Remplace le livret PDF papier par une expérience interactive, personnalisée avec le prénom de l'invité. Contenu entièrement modifiable par le propriétaire via un admin visuel sans toucher au code.

---

## Architecture

```
GitHub repo
  └── Netlify (auto-deploy)
        ├── App React + Vite  (/)
        ├── Decap CMS admin   (/admin)
        └── Netlify Identity  (auth admin)
```

### Structure fichiers

```
chalet-chantaco/
├── public/
│   ├── admin/
│   │   └── config.yml          ← config Decap CMS
│   └── images/                 ← photos chalet
├── src/
│   ├── data/                   ← JSON générés par Decap CMS
│   │   ├── services.json
│   │   ├── adresses.json
│   │   ├── sejour.json
│   │   └── histoire.json
│   ├── pages/
│   │   ├── Home.jsx            ← accueil + modal prénom + menu
│   │   ├── Sejour.jsx          ← votre séjour (4 sous-sections)
│   │   ├── Adresses.jsx        ← nos adresses (4 catégories)
│   │   ├── Services.jsx        ← services à la carte
│   │   └── Histoire.jsx        ← notre histoire + contact
│   ├── components/
│   │   ├── GuestNameModal.jsx  ← modal première visite
│   │   ├── WeatherWidget.jsx   ← météo Open-Meteo (Gujan-Mestras)
│   │   ├── ServiceCard.jsx     ← carte service avec bouton WhatsApp
│   │   ├── AddressCard.jsx     ← carte adresse recommandée
│   │   └── NavTile.jsx         ← tuile menu principal
│   └── App.jsx                 ← React Router routes
├── netlify.toml
└── vite.config.js
```

---

## Fonctionnalités

### Écran d'accueil (Home)

- Photo hero du chalet (plein écran)
- Overlay sombre en bas avec texte centré :
  - "BIENVENUE AU CHALET CHANTACO" (lettres espacées, petit)
  - "[PRÉNOM INVITÉ]" (grand, gras)
- Toggle FR (actif) / EN (futur) en haut à gauche
- Widget météo en haut à droite : température + heure (Open-Meteo, coordonnées Gujan-Mestras)
- Grille 2×2 de tuiles : Votre séjour / Nos adresses / Services à la carte / Notre histoire
- **Première visite** : modal "Quel est votre prénom ?" → stocké localStorage
- Fond couleur sable (#f5efe8)

### Votre séjour (4 sous-sections accordion)

**Check-in**
- Heure : à partir de 15h
- Accès : boîte à clés à côté de la porte, code envoyé par SMS la veille
- Clé : ouvre la serrure / Pass : ouvre le portail et la barrière
- Parking : 1-2 voitures devant, sinon parking entrée village

**WiFi**
- Réseau : Bbox-45PO85
- Mot de passe : oliviaairbnb

**Équipements**
- 2× lit simple 90×200 (draps non fournis)
- 2× lit double 140×200 (draps non fournis)
- Clic-clac 2 places (draps non fournis)
- Lit bébé 60×120 (sur demande)
- TV, WiFi, couverts, table 6 personnes
- Machine à laver, réfrigérateur + congélateur, four + plaque
- Cafetière Dolce Gusto, micro-onde, lave-vaisselle

**Règles**
1. Pas de tabac ni animaux sans autorisation
2. Respecter la propreté des espaces communs
3. Minimiser le bruit (tranquillité voisins)
4. Pas d'invités supplémentaires sans autorisation (+15€/invité/nuit)
5. Pas d'appareils électriques dangereux
6. Signaler immédiatement tout problème ou dommage

**Check-out**
- Heure : 11h
- Checklist : affaires, appareils éteints, poubelles, portes/fenêtres, clés boîte sécurisée, linge au sol

### Nos adresses (4 catégories)

**Restaurants**
- Escalumade — 8 Bd Pierre Dignac, Gujan-Mestras (7 km) — escalumade.com
- Bistro'50 — 50 Av. de la Plage, Gujan-Mestras (4 km) — bistro50.fr
- Les Pizzas de Mama — livraison — 05 56 66 63 28
- Kaiji Sushi — livraison — 05 56 83 91 47

**Drink & Chill**
- Co(o)rniche — 46 Av. Louis Gaume, La Teste-de-Buch (13 km) — lacoorniche.com
- Chez Bidart (huîtres) — Port de Meyran, Gujan-Mestras (5 km) — 06 49 79 64 22
- Limon — 62 Av. de la Plage, La Hume (4 km) — limonrestaurant.fr
- La Patisserie de Ma Fille — Pl. des Marquises, Arcachon (10 km)

**Shopping**
- Les Papilles qui Frétillent — 42 Cr de la République, Gujan-Mestras (7 km) — mar-sam 9h30-20h
- Leclerc — 1060 Av. de l'Europe, La Teste-de-Buch (3 km) — lun-sam 9h-20h
- Hyper U — Av. de Césarée, Gujan-Mestras (5 km) — tous les jours
- Marché local — Rue des Halles, La Teste-de-Buch (7 km) — jeu/sam/dim 7h-13h

**Activités**
- Dune du Pilat — Route de Biscarrosse, Pyla-sur-mer (20 min) — accès gratuit
- Cabanes Tchanquées — Île aux Oiseaux, navette depuis Arcachon
- Location vélo — Village Khelus (sur place)
- Navigation — 68 Av. du Général Leclerc, La Teste-de-Buch

### Services à la carte

Cartes avec photo, nom, description, prix, badge "LE PRÉFÉRÉ" optionnel.  
Bouton "Demander" → `https://wa.me/33628915314?text=Bonjour Jonathan, je suis [PRÉNOM] au Chalet Chantaco. Je souhaite commander : [NOM SERVICE]`

**Services initiaux :**
- Plateau d'huîtres du Bassin — à partir de 25€ — huîtres fraîches + pain + beurre, livraison matin — badge LE PRÉFÉRÉ
- Plateau charcuterie & fromages — 35€ — sélection locale + cornichons + pain artisanal, livraison matin

### Notre histoire

- Photo de Jonathan
- Texte : "Cher(e) voyageur(se), je suis Jonathan. Je suis ravi de vous accueillir dans mon chalet au cœur du village de Khelus, à deux pas du Bassin d'Arcachon..."
- Infos contact : 06 28 91 53 14 / jmaurat33@gmail.com / @villa_chantaco_bassin_arcachon

---

## Admin Decap CMS

URL : `/admin`  
Auth : Netlify Identity (email/mot de passe propriétaire)

Collections configurées :
- `services` — liste des services (nom, description, prix, photo, badge)
- `adresses` — par catégorie (nom, adresse, distance, tel, site web)
- `sejour` — infos statiques (wifi, codes, heures, équipements, règles)
- `histoire` — texte + photo propriétaire
- `general` — nom chalet, numéro WhatsApp, photo hero

---

## Design

**Palette**
- Hero / accents sombres : `#2d4a2a` (vert forêt landaise)
- Boutons / titres colorés : `#c1612a` (terracotta)
- Fond : `#f5efe8` (sable chaud)
- Cartes : `#ffffff`
- Texte : `#2d2d2d`

**Typographie**
- Titres : Georgia (serif)
- Corps : system-ui (sans-serif)
- Uppercase letterspaced pour labels

**Layout**
- Mobile-first, max-width 430px centré sur desktop
- Tuiles 2×2 arrondies sur l'accueil
- Cartes avec photo en haut (ratio 16:9) sur les services/adresses

---

## Déploiement

1. Créer repo GitHub `chalet-chantaco`
2. Connecter Netlify → auto-deploy sur push main
3. Activer Netlify Identity dans le dashboard
4. Activer Git Gateway (pour Decap CMS)
5. URL finale : `chalet-chantaco.netlify.app`

**Coût : 0€/mois**

---

## Hors scope (phase 1)

- Version anglaise (architecture i18n prête, contenu EN plus tard)
- Formulaire de réservation / calendrier
- Paiement en ligne pour les services
- Notifications push
