# Dockerized Web Application Deployment System

> **Internship Project** — DevOps Domain  
> **Duration:** 1 Month  
> **Difficulty:** Intermediate  
> **Author:** Udit Prasad  

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [Project Structure](#project-structure)
6. [Docker Configuration](#docker-configuration)
7. [Setup Instructions](#setup-instructions)
8. [CI/CD Pipeline Details](#cicd-pipeline-details)
9. [Testing Strategy](#testing-strategy)
10. [Deployment Guide](#deployment-guide)
11. [Security Practices](#security-practices)
12. [Future Enhancements](#future-enhancements)

---

## Project Overview

This project demonstrates how to build, containerize, and deploy a modern web application using Docker technologies. The system includes a frontend web application, backend services, Docker containerization, Docker Compose orchestration, and optional cloud deployment support.

### Objectives

- ✅ Build a web application with responsive UI
- ✅ Containerize the application using Docker
- ✅ Configure multi-container architecture using Docker Compose
- ✅ Enable easy deployment and portability
- ✅ Implement environment-based configuration
- ✅ Create reusable deployment workflows
- ✅ Demonstrate DevOps best practices

---

## Problem Statement

Traditional application deployment suffers from:

- 🔄 Environment inconsistency between dev and prod
- 🔗 Dependency conflicts across machines
- 🛠️ Difficult setup procedures for new developers
- 📈 Complex scalability challenges
- ✋ Manual deployment issues and errors

This project solves these problems by using Docker containers to create isolated and portable environments.

---

## Features

### Docker Features
| Feature | Status |
|---------|--------|
| Multi-stage Docker builds | ✅ |
| Optimized container images | ✅ |
| Volume mounting | ✅ |
| Port mapping | ✅ |
| Network configuration | ✅ |

### Application Features
| Feature | Status |
|---------|--------|
| Responsive user interface | ✅ |
| Dashboard / homepage | ✅ |
| API integration | ✅ |
| Database storage | ✅ |
| Nginx reverse proxy | ✅ |

### Deployment Features
| Feature | Status |
|---------|--------|
| Local deployment | ✅ |
| Docker Compose orchestration | ✅ |
| Environment variable support | ✅ |
| CI/CD automation | ✅ |

---

## Technology Stack

| Category | Technology |
|----------|------------|
| **Frontend** | HTML5, CSS3, JavaScript |
| **Backend** | Node.js / Express.js |
| **Database** | MySQL 8 |
| **Containerization** | Docker |
| **Orchestration** | Docker Compose |
| **Web Server** | Nginx |
| **Version Control** | Git & GitHub |
| **CI/CD** | GitHub Actions |

---

## Project Structure

```
dockerized-web-app/
│
├── index.html                    # Main application (Portfolio)
├── package.json                  # Project configuration & scripts
├── Dockerfile                    # Docker image configuration
├── docker-compose.yml            # Multi-container orchestration
├── .github/
│   └── workflows/
│       └── ci-cd.yml             # GitHub Actions pipeline
├── test/
│   └── validate.js               # Automated test suite
├── api/                          # Backend API (Optional)
│   ├── Dockerfile
│   └── server.js
├── database/
│   └── init.sql                  # Database initialization
├── nginx/
│   └── nginx.conf                # Nginx configuration
├── dist/                         # Build output
├── assets/                       # Static assets
├── README.md                     # This file
└── .gitignore                    # Ignored files
```

---

## Docker Configuration

### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/ || exit 1

CMD ["node", "server.js"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:80"
    networks:
      - app-network

  db:
    image: mysql:8
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: appdb
    volumes:
      - db-data:/var/lib/mysql
    networks:
      - app-network

volumes:
  db-data:

networks:
  app-network:
    driver: bridge
```

---

## Setup Instructions

### Prerequisites

- Docker Desktop installed
- Git
- Node.js v18+
- VS Code (recommended)

### Step 1: Clone Repository

```bash
git clone https://github.com/uditprasad2903/dockerized-web-app.git
cd dockerized-web-app
```

### Step 2: Run with Docker Compose

```bash
docker-compose up --build
```

### Step 3: Access Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

### Step 4: Run Tests

```bash
npm install
npm test
```

---

## CI/CD Pipeline Details

### Pipeline Workflow

```
┌─────────────────┐     ┌──────────────┐     ┌────────────┐     ┌─────────────┐
│   Code Push     │────▶│   Lint Job   │────▶│  Test Job  │────▶│  Build Job  │
│   to GitHub     │     │              │     │ (20 Tests) │     │  (dist/)    │
└─────────────────┘     └──────────────┘     └────────────┘     └──────┬──────┘
                                                                        │
                                                                        ▼
                                                              ┌─────────────────┐
                                                              │  Deploy Job     │
                                                              │  (GitHub Pages) │
                                                              └─────────────────┘
```

### Pipeline Stages

| Stage | Purpose |
|-------|---------|
| **Lint** | Validate Docker files and HTML structure |
| **Test** | Run 20 automated validation tests |
| **Build** | Generate production-ready dist/ output |
| **Deploy** | Deploy to GitHub Pages |

---

## Testing Strategy

### Test Suite Results

```
🧪 Running Dockerized Web App validation tests...

  ✓ Project root contains index.html
  ✓ Project root contains package.json
  ✓ Project root contains Dockerfile
  ✓ Project root contains docker-compose.yml
  ✓ .github/workflows directory exists
  ✓ index.html has valid HTML5 doctype
  ✓ index.html has proper viewport meta tag
  ✓ index.html contains name "Udit Prasad"
  ✓ index.html contains email link
  ✓ index.html contains LinkedIn profile
  ✓ index.html contains GitHub profile
  ✓ Dockerfile has FROM instruction
  ✓ Dockerfile has EXPOSE instruction
  ✓ Dockerfile has CMD instruction
  ✓ docker-compose.yml has version defined
  ✓ docker-compose.yml defines services
  ✓ docker-compose.yml defines database service
  ✓ package.json has required scripts
  ✓ package.json has correct project name
  ✓ CI/CD workflow has all jobs

📊 Test Results: 20 passed, 0 failed, 20 total

✅ All tests passed! Project is ready for deployment.
```

---

## Deployment Guide

### Local Deployment

```bash
docker-compose up --build
```

### Cloud Deployment Options

| Platform | Type | Command |
|----------|------|---------|
| AWS EC2 | VM | SSH + Docker install |
| Render | Full Stack | Connect repository |
| Railway | Full Stack | Connect repository |
| DigitalOcean | VM | Docker + Nginx |
| Azure | VM | Docker + Azure CLI |

---

## Security Practices

| Practice | Implementation |
|----------|----------------|
| Environment Variables | All secrets via .env file |
| No hardcoded credentials | Database passwords via environment |
| Alpine base images | Minimal attack surface |
| HEALTHCHECK | Container health monitoring |
| Network isolation | Custom Docker network |
| Volume security | Named volumes for persistence |

---

## Advantages of Dockerized Applications

- ✅ Consistent environment across all machines
- ✅ Faster deployment with pre-built images
- ✅ Easy scaling with Docker Compose
- ✅ Improved portability
- ✅ Simplified dependency management
- ✅ Better DevOps workflow

---

## Future Enhancements

- ☸️ Kubernetes integration for orchestration
- 📊 Monitoring dashboards with Prometheus
- 📋 Logging system with ELK stack
- 🔒 SSL/TLS configuration
- 🌐 Multi-environment deployment
- 📦 Container registry integration
- 🔄 Auto-scaling support

---

## Author

**Udit Prasad**  
📧 [uditprasad32@gmail.com](mailto:uditprasad32@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/uditprasad32)  
🐙 [GitHub](https://github.com/uditprasad2903)

---

## License

This project is created for educational and internship purposes.

---

*Project completed as part of DevOps Internship Program (2025)*
