# Rustine

Application de gestion d'un atelier associatif de réparation de vélos.
Projet réalisé dans le cadre de l'ECF 1 CDA.

## Stack
- **Front** : Vue 3 + TypeScript (Vite), Tailwind CSS, Naive UI
- **Back** : API Fastify en TypeScript, architecture routes → controllers → services → repositories
- **Données** : fichiers JSON validés par Zod (à la lecture et à chaque entrée de l'API)
- **Docker Compose**

## Lancer le projet

docker compose up --build

- Application : http://localhost:5173
- API : http://localhost:3000

## Comptes de démo
Mot de passe pour les trois comptes : `rustine123`

| Rôle | Email | Accès |
|---|---|---|
| Responsable | responsable@rustine.fr | Gestion complète du stock |
| Mécanicien | mecanicien@rustine.fr | Consultation du stock |
| Client | client@rustine.fr | Espace client (prise de rendez-vous à venir) |

## Ce qui est fait
- [x] Initialisation du projet (front, back, Docker, git)
- [x] Gestion du stock de pièces : ajout, modification, suppression
  - Règles métier : prix et quantité positifs, pas de doublon de nom (lors de l'ajout et à la modification)
  - Validation côté front et côté back
- [x] Connexion par rôle
  - Mots de passe hachés avec bcrypt
  - Token envoyé à chaque appel à l'API
  - Pages protégées côté front (gardes de navigation)
  - API protégée côté back 
- [x] 3 pages : Login / stock (permission diférente selon rôle) / client. 
- [x] Bouton de déconnexion comme unique composant - utilisable sur deux pages

## Ce qui manque
- Prise de rendez-vous (avec la règle des 3 postes maximum par créneau)
- Suivi des réparations (diagnostic, devis, restitution)
- Gestion des prestations

## Limites connues
- Les sessions sont gardées en mémoire : un redémarrage du serveur oblige à se reconnecter. Pas d'utilisationd de JWT.
- Une panne serveur lors de la connexion renvoie une erreur 401 au lieu d'une erreur 500.
- Pas d'inscription : les comptes sont créés directement dans `back/data/users.json`.
- Style de base de naive UI, peu de temps consacré au style. 

## Décisions
- Un doublon de nom de pièce est refusé plutôt que fusionné -> Pour ajouter du stock, on modifie la quantité.
- Identifiants générés avec `randomUUID`, à cause du fait qu'un fichier JSON n'ayant pas d'auto-incrément.
- Token aléatoire gardé côté serveur plutôt qu'un JWT, pour rester simple dans le cadre du MVP et du temps disponible