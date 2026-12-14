# Rustine

Application de gestion d'un atelier associatif de réparation de vélos (ECF)

## Stack
- Front : Vue 3 + TypeScript (Vite)
- Back : API Fastify en TypeScript
- Données : fichiers JSON validés par Zod
- Docker Compose

## Lancer le projet
Prérequis : Docker Desktop.

    docker compose up --build

- Front : http://localhost:5173
- API : http://localhost:3000/api/health

## État d'avancement
- [x] Initialisation du projet (front, back, Docker)