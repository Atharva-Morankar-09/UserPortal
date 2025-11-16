
# User Portal Project

A full-stack **User Portal** application with a Spring Boot backend, React frontend, and Docker setup for easy deployment.

## Project Structure

│
├── Backend/
│ └── portal/ <-- Spring Boot project (pom.xml & src)
│
├── Frontend/
│ └── user_portal/ <-- React project (package.json & src)
│
└── docker-compose.yml

---

## Features

- User authentication and authorization (Spring Security)
- REST APIs for user management (Spring Boot)
- Modern frontend using React
- Dockerized backend and frontend for easy deployment
- MySQL database integration (configured in Docker Compose)
- Responsive UI for desktop and mobile

---

## Prerequisites

- Java 17+ (for Spring Boot)
- Node.js 18+ (for React frontend)
- Docker & Docker Compose (for containerized setup)
- Git

---

## Setting up Docker

Step 1 -> docker-compose up --build
- Backend runs on: http://localhost:8080
- Frontend runs on: http://localhost:3000

Tech Stack

Backend: Java, Spring Boot, BCrpypt
Frontend: React, Bootstrap
Database: MySQL
Containerization: Docker, Docker Compose

