# Task Manager API - ASP.NET Core & Angular

Application web de gestion de tâches développée avec **ASP.NET Core**, **C#**, **SQL Server** et **Angular**.

Ce projet permet de créer, afficher, filtrer, terminer et supprimer des tâches depuis une interface web connectée à une API RESTful.

---

## Fonctionnalités

* Création d’une tâche
* Affichage de la liste des tâches
* Suppression d’une tâche
* Marquage d’une tâche comme terminée
* Filtrage par statut
* Filtrage par priorité
* Communication entre Angular et ASP.NET Core via HTTP
* Documentation de l’API avec Swagger
* Persistance des données avec SQL Server

---

## Technologies utilisées

### Backend

* ASP.NET Core Web API
* C#
* Entity Framework Core
* SQL Server
* Swagger

### Frontend

* Angular
* TypeScript
* HTML
* CSS
* HttpClient

---

## Architecture du projet

```text
TaskManagementProject
│
├── backend
│   └── TaskManagerAPI
│       ├── Controllers
│       ├── Data
│       ├── DTOs
│       ├── Models
│       ├── Services
│       ├── Program.cs
│       └── appsettings.json
│
└── frontend
    └── task-manager-ui
        └── src
            └── app
                ├── models
                ├── services
                ├── pages
                ├── app.component.ts
                ├── app.routes.ts
                └── app.config.ts
```

---

## Description du projet

Le projet est composé de deux parties principales :

### Backend ASP.NET Core

Le backend expose une API RESTful permettant de gérer les tâches.

Les principales opérations disponibles sont :

| Méthode | Endpoint                   | Description                             |
| ------- | -------------------------- | --------------------------------------- |
| GET     | `/api/tasks`               | Récupérer toutes les tâches             |
| GET     | `/api/tasks/{id}`          | Récupérer une tâche par son identifiant |
| POST    | `/api/tasks`               | Créer une nouvelle tâche                |
| PUT     | `/api/tasks/{id}`          | Modifier une tâche existante            |
| DELETE  | `/api/tasks/{id}`          | Supprimer une tâche                     |
| PATCH   | `/api/tasks/{id}/complete` | Marquer une tâche comme terminée        |

### Frontend Angular

Le frontend permet à l’utilisateur de :

* consulter la liste des tâches ;
* ajouter une nouvelle tâche ;
* filtrer les tâches par statut ou priorité ;
* supprimer une tâche ;
* marquer une tâche comme terminée.

---

## Modèle de données

Une tâche contient les informations suivantes :

| Champ         | Description                                      |
| ------------- | ------------------------------------------------ |
| `id`          | Identifiant unique de la tâche                   |
| `title`       | Titre de la tâche                                |
| `description` | Description optionnelle                          |
| `status`      | Statut de la tâche : ToDo, InProgress, Completed |
| `priority`    | Priorité : Low, Medium, High                     |
| `dueDate`     | Date limite optionnelle                          |
| `createdAt`   | Date de création                                 |
| `updatedAt`   | Date de dernière modification                    |

---

## Installation et lancement du projet

### Prérequis

Avant de lancer le projet, il faut installer :

* .NET SDK
* Node.js
* Angular CLI
* SQL Server
* Git

---

## Lancer le backend

Depuis la racine du projet :

```bash
cd backend/TaskManagerAPI
dotnet run
```

L’API sera disponible sur une adresse similaire à :

```text
http://localhost:5070
```

Swagger sera disponible ici :

```text
http://localhost:5070/swagger
```

---

## Lancer le frontend

Depuis la racine du projet :

```bash
cd frontend/task-manager-ui
npm install
ng serve
```

L’application Angular sera disponible ici :

```text
http://localhost:4200
```

---

## Configuration de la base de données

La chaîne de connexion se trouve dans :

```text
backend/TaskManagerAPI/appsettings.json
```

Exemple :

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=TaskManagerDb;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

Pour créer la base de données avec Entity Framework Core :

```bash
cd backend/TaskManagerAPI
dotnet ef database update
```

---

## Exemple de création de tâche

Requête :

```http
POST /api/tasks
```

Body JSON :

```json
{
  "title": "Réviser ASP.NET Core",
  "description": "Comprendre les controllers, services et DTOs",
  "status": "ToDo",
  "priority": "High",
  "dueDate": "2026-06-20T10:00:00"
}
```

---

## Objectif pédagogique

Ce projet a été réalisé pour mettre en pratique :

* la conception d’une API RESTful ;
* l’architecture orientée services ;
* la séparation entre modèles, DTOs, services et contrôleurs ;
* l’utilisation d’Entity Framework Core avec SQL Server ;
* la consommation d’une API depuis Angular ;
* la gestion des opérations CRUD ;
* la documentation d’API avec Swagger.

---

## Améliorations possibles

* Authentification avec JWT
* Gestion des utilisateurs
* Modification complète d’une tâche depuis l’interface
* Recherche par titre
* Pagination
* Tests unitaires
* Dockerisation du projet
* Déploiement sur Azure

---

## Auteur

**Evrad FONOC**

Projet développé dans le cadre d’un apprentissage full-stack autour d’ASP.NET Core, C#, SQL Server et Angular.
