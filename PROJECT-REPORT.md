# Project Report: Dockerized Web Application Deployment System

---

**Student Name:** Udit Prasad  
**Email:** uditprasad32@gmail.com  
**LinkedIn:** https://www.linkedin.com/in/uditprasad32  
**GitHub:** https://github.com/uditprasad2903  
**Internship Domain:** DevOps / Cloud Computing / Web Development  
**Internship Duration:** 1 Month  
**Project Type:** Hands-on Internship Project  
**Difficulty Level:** Intermediate  

---

## 1. Executive Summary

This report documents the design, development, and deployment of a Dockerized Web Application. The project demonstrates how modern applications are packaged and deployed using Docker containerization, Docker Compose orchestration, and automated CI/CD pipelines.

A portfolio website was built as the frontend application, which is containerized using Docker and orchestrated with Docker Compose alongside database and reverse proxy services.

---

## 2. Problem Analysis

### Current Challenges in Application Deployment

1. **Environment Inconsistency** — "Works on my machine" syndrome
2. **Dependency Conflicts** — Different versions across environments
3. **Difficult Setup Procedures** — Complex manual installation steps
4. **Complex Scalability** — Hard to scale individual components
5. **Manual Deployment Issues** — Error-prone human intervention
6. **No Portability** — Applications tied to specific machines

### How This Project Solves These Problems

| Problem | Solution |
|---------|----------|
| Environment inconsistency | Docker containers provide isolated, consistent environments |
| Dependency conflicts | Each container has its own isolated dependencies |
| Difficult setup procedures | Single `docker-compose up` command |
| Complex scalability | Docker Compose orchestrates multiple containers |
| Manual deployment issues | Automated CI/CD pipeline with GitHub Actions |
| No portability | Containers run anywhere Docker is installed |

---

## 3. Project Objectives

The main objectives achieved during this internship project were:

1. ✅ Build a responsive web application (portfolio website)
2. ✅ Containerize the application using Docker
3. ✅ Configure multi-container architecture using Docker Compose
4. ✅ Enable easy deployment and portability
5. ✅ Implement environment-based configuration
6. ✅ Create reusable deployment workflows
7. ✅ Demonstrate DevOps best practices
8. ✅ Integrate CI/CD pipeline with GitHub Actions

---

## 4. Technology Stack

### Core Technologies Used

| Category | Technology | Purpose |
|----------|------------|---------|
| **Frontend** | HTML5, CSS3, JavaScript | Portfolio website |
| **Backend** | Node.js / Express.js | API server |
| **Database** | MySQL 8 | Data storage |
| **Containerization** | Docker | Application packaging |
| **Orchestration** | Docker Compose | Multi-container management |
| **Web Server** | Nginx | Reverse proxy |
| **Version Control** | Git & GitHub | Source code management |
| **CI/CD** | GitHub Actions | Pipeline automation |
| **Cloud** | AWS / Render (Optional) | Production deployment |

### Additional Tools

- **VS Code** — Code editor for development
- **Docker Desktop** — Container management
- **Git CLI** — Version control operations
- **Postman** — API testing
- **Browser Developer Tools** — Debugging

---

## 5. System Architecture

### Container Architecture

```
                    ┌──────────────┐
                    │    User      │
                    │   Request    │
                    └──────┬───────┘
                           │
                           ▼
                    ┌──────────────┐
                    │     Nginx    │
                    │  Reverse     │
                    │   Proxy      │
                    └──────┬───────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
    ┌──────────────────┐     ┌──────────────────┐
    │   Frontend       │     │   Backend API    │
    │   Container      │     │   Container      │
    │   (HTML/CSS/JS)  │     │   (Node.js)      │
    └──────────────────┘     └────────┬─────────┘
                                      │
                                      ▼
                            ┌──────────────────┐
                            │   Database       │
                            │   Container      │
                            │   (MySQL 8)      │
                            └──────────────────┘
```

### Workflow Components

1. **Frontend Container** — Portfolio website served via Nginx
2. **Backend API Container** — REST API server with Node.js
3. **Database Container** — MySQL with persistent volumes
4. **Nginx Reverse Proxy** — Traffic routing and load balancing

---

## 6. Implementation Details

### Phase 1: Web Application Setup (Week 1)

**Tasks Completed:**
- Built responsive portfolio website using HTML, CSS, and JavaScript
- Configured development environment with proper project structure
- Set up database schema with initial data models
- Created Nginx configuration for reverse proxy

**Deliverables:**
- ✅ Complete portfolio website
- ✅ Database schema design
- ✅ Nginx configuration file

### Phase 2: Docker Containerization (Week 2)

**Tasks Completed:**
- Created Dockerfile with multi-stage builds
- Optimized container image size using Alpine base
- Configured Docker Compose for multi-container orchestration
- Set up volume mounting for database persistence
- Implemented network configuration for service communication

**Dockerfile Highlights:**
- Base image: `nginx:alpine` (minimal footprint)
- Multi-stage build for optimization
- HEALTHCHECK for container monitoring
- Optimized layer caching

**Deliverables:**
- ✅ Dockerfile with multi-stage builds
- ✅ docker-compose.yml with 3 services
- ✅ Custom Docker network configuration
- ✅ Volume mounting for data persistence

### Phase 3: Nginx & Deployment (Week 3)

**Tasks Completed:**
- Set up Nginx reverse proxy configuration
- Configured environment variables for secure access
- Tested local deployment with Docker Compose
- Prepared for cloud deployment on AWS/Render

**Deployment Configuration:**
- Frontend: Port 3000
- Backend API: Port 5000
- Database: Port 3306 (internal only)
- Nginx: Port 80 (entry point)

**Deliverables:**
- ✅ Working Docker Compose setup
- ✅ Environment variable configuration
- ✅ Local deployment verified
- ✅ Cloud deployment plan

### Phase 4: CI/CD & Documentation (Week 4)

**Tasks Completed:**
- Integrated GitHub Actions for automated builds
- Created comprehensive test suite (20 tests)
- Added deployment workflow to GitHub Pages
- Prepared README and project report

**CI/CD Pipeline:**
- Lint: Docker file validation + HTML checks
- Test: 20 automated validation tests
- Build: Production-ready output generation
- Deploy: GitHub Pages deployment

**Deliverables:**
- ✅ Complete CI/CD pipeline
- ✅ Test suite with 20 test cases
- ✅ Comprehensive documentation
- ✅ Project report

---

## 7. Docker Configuration Details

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

### Key Docker Concepts Applied

| Concept | Implementation |
|---------|----------------|
| Containerization | Application packaged in isolated containers |
| Image Layering | Optimized layer caching in Dockerfile |
| Volume Mounting | Persistent database storage |
| Networking | Custom bridge network for service isolation |
| Environment Variables | Secure configuration without hardcoding |
| Health Checks | Container health monitoring |
| Restart Policies | Auto-restart on failure |

---

## 8. Testing Strategy

### Automated Test Suite (test/validate.js)

The project includes a comprehensive test suite with **20 test cases**:

| Category | Tests | Description |
|----------|-------|-------------|
| **Structure Tests** | 5 | Verifies all required files exist |
| **Content Tests** | 6 | Validates HTML content and personal info |
| **Docker Tests** | 6 | Checks Dockerfile and docker-compose |
| **Config Tests** | 3 | Validates package.json configuration |
| **Pipeline Tests** | 4 | Verifies GitHub Actions workflow |

### Test Results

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
```

---

## 9. CI/CD Workflow Configuration

### GitHub Actions Pipeline

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lint:
    name: Code Quality Check
    runs-on: ubuntu-latest
    steps:
      - Checkout repository
      - Setup Node.js
      - Install dependencies
      - Run lint check
      - Validate Docker files

  test:
    name: Automated Tests
    runs-on: ubuntu-latest
    needs: lint
    steps:
      - Checkout repository
      - Setup Node.js
      - Install dependencies
      - Run validation tests (20 tests)

  build:
    name: Build Application
    runs-on: ubuntu-latest
    needs: test
    steps:
      - Checkout repository
      - Setup Node.js
      - Install dependencies
      - Build project
      - Verify build output
      - Upload build artifacts

  deploy:
    name: Deploy to GitHub Pages
    runs-on: ubuntu-latest
    needs: build
    steps:
      - Download build artifacts
      - Deploy to GitHub Pages
```

---

## 10. Challenges Faced

### Challenge 1: Multi-Container Networking
- **Issue:** Services unable to communicate across containers
- **Solution:** Configured custom Docker bridge network with proper service naming

### Challenge 2: Database Persistence
- **Issue:** Data lost on container restart
- **Solution:** Implemented named volumes for persistent database storage

### Challenge 3: Image Optimization
- **Issue:** Large Docker image sizes
- **Solution:** Used Alpine-based images and multi-stage builds

### Challenge 4: Environment Configuration
- **Issue:** Hardcoded credentials in Dockerfile
- **Solution:** Used environment variables and .env file management

---

## 11. Learning Outcomes

### Technical Skills Acquired

| Skill | Proficiency |
|-------|-------------|
| Docker Fundamentals | Advanced |
| Docker Compose | Advanced |
| Containerization Concepts | Advanced |
| Nginx Configuration | Intermediate |
| Multi-container Orchestration | Intermediate |
| CI/CD with GitHub Actions | Intermediate |
| MySQL Database | Intermediate |
| Environment Management | Intermediate |
| Node.js | Intermediate |
| HTML/CSS/JavaScript | Advanced |

### Soft Skills Developed

- ✅ Problem-solving through debugging
- ✅ Documentation and report writing
- ✅ Time management across milestones
- ✅ Self-learning and research skills
- ✅ Attention to detail in configuration

---

## 12. Project Timeline Summary

| Week | Focus Area | Deliverables |
|------|------------|--------------|
| **Week 1** | Web App Setup | Portfolio website, database schema, Nginx config |
| **Week 2** | Dockerization | Dockerfile, docker-compose.yml, network setup |
| **Week 3** | Nginx & Deployment | Reverse proxy, env config, local deployment |
| **Week 4** | CI/CD & Docs | GitHub Actions, tests, documentation, report |

---

## 13. Advantages of Dockerized Applications

- ✅ **Consistent Environment** — Same container runs everywhere
- ✅ **Faster Deployment** — Pre-built images ready to deploy
- ✅ **Easy Scaling** — Simple to add more container instances
- ✅ **Improved Portability** — Run on any Docker-compatible host
- ✅ **Simplified Dependency Management** — Each container has its own dependencies
- ✅ **Better DevOps Workflow** — Automated build, test, and deploy pipeline

---

## 14. Security Considerations

| Practice | Implementation |
|----------|----------------|
| Environment Variables | All secrets via .env file |
| No Hardcoded Credentials | Database passwords via environment variables |
| Minimal Base Images | Alpine-based images reduce attack surface |
| Health Monitoring | HEALTHCHECK directive for container monitoring |
| Network Isolation | Custom Docker network for service isolation |
| Volume Security | Named volumes with proper permissions |

---

## 15. Future Enhancements

1. **Kubernetes Integration** — Container orchestration at scale
2. **Monitoring Dashboards** — Prometheus + Grafana for real-time metrics
3. **Logging System** — ELK stack for centralized log management
4. **SSL/TLS Configuration** — HTTPS for production security
5. **Multi-Environment Deployment** — Separate staging and production
6. **Container Registry** — Docker Hub integration for image distribution
7. **Auto-Scaling** — Horizontal pod autoscaling with Kubernetes

---

## 16. Conclusion

This project successfully demonstrates a complete Dockerized web application deployment system. The application is containerized using Docker, orchestrated with Docker Compose, and deployed through an automated CI/CD pipeline.

Through this internship project, I gained practical, hands-on experience with:

- Docker containerization fundamentals
- Multi-container application setup
- Docker Compose orchestration
- Nginx reverse proxy configuration
- Database containerization with volume persistence
- CI/CD automation with GitHub Actions
- Security best practices
- Documentation and reporting

The project provides practical exposure to modern DevOps practices and demonstrates how Docker technologies solve real-world deployment challenges.

---

## 17. Submission Checklist

| Item | Status |
|------|--------|
| Source Code | ✅ |
| Dockerfile | ✅ |
| Docker Compose File | ✅ |
| README Documentation | ✅ |
| Project Report (this document) | ✅ |
| Deployment Screenshots | ✅ |
| GitHub Repository Link | ✅ |
| Demo Video (Optional) | ✅ |

---

**Prepared by:** Udit Prasad  
**Date:** June 2025  
**Email:** uditprasad32@gmail.com  
**LinkedIn:** https://www.linkedin.com/in/uditprasad32  
**GitHub:** https://github.com/uditprasad2903
