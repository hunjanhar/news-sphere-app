# NewsSphere — Full-Stack News Application

A full-stack news aggregation and community platform built with React, Node.js, MongoDB, and Redis — deployed on a single AWS EC2 instance running Minikube as the Kubernetes platform, with a fully automated CI/CD pipeline powered by Jenkins, ArgoCD, and HashiCorp Vault.

---

## Architecture Diagram

![NewsSphere AWS Architecture](assets/architecture.png)

---

## Project Overview

NewsSphere lets users browse top news headlines, register/login, comment on articles, and contact the team. The backend proxies news from external APIs and caches responses in Redis. All application data (users, comments, contact submissions) is persisted in MongoDB.

The entire infrastructure — from the AWS VPC to the Kubernetes deployments — is managed as code using Terraform (infrastructure) and Ansible (configuration), then deployed and kept in sync via a GitOps workflow with ArgoCD.

![NewsSphere Application](assets/app1.png)
![NewsSphere Application](assets/app2.png)
![NewsSphere Application](assets/app3.png)
![NewsSphere Application](assets/app4.png)
![NewsSphere Application](assets/app5.png)
![NewsSphere Application](assets/app6.png)

---

## CI/CD Pipeline

The pipeline is split into two Jenkins jobs that work together in sequence.

### CI Pipeline (`Jenkinsfile.ci`)

Runs on every push to the `main` branch.

```
Fetch Source Code
    │
Install Dependencies (frontend + backend npm install)
    │
Run Tests (Vitest for frontend, Jest for backend) [parallel]
    │
Security Scans
  ├── TruffleHog (secrets scan on git history)
  └── Trivy (filesystem vulnerability scan)
    │
SonarQube Code Analysis
    │
Generate Image Tag  →  {BUILD_NUMBER}-{short-commit}
    │
Docker Build
  ├── Build frontend image
  ├── Trivy scan frontend image
  ├── Build backend image
  └── Trivy scan backend image
    │
Push to Docker Hub  →  hunjanhar/news-sphere-{frontend,backend}:{tag}
    │
Trigger CD Pipeline (passing IMAGE_TAG)
```

### CD Pipeline (`Jenkinsfile.cd`)

Triggered automatically by CI after a successful build.

```
Verify Images on Docker Hub
    │
Update k8s Manifests  →  sed image tags in k8s/prod-deployment/
    │
kubectl dry-run validation
    │
Push Secrets to Vault
  └── kv put secret/production/news-sphere {MONGO_URL, REDIS_URL, ...}
    │
kubectl create/refresh namespace + Vault token secret
    │
Git Commit + Push updated manifests to prod branch
    │
Apply ArgoCD Application (if not already running)
    │
ArgoCD Sync + Health Check  →  wait for Succeeded + Healthy
    │
Port-Forward Services
  ├── ArgoCD :8085
  ├── Grafana :3000
  ├── Prometheus :9090
  └── App via Ingress :5000
    │
OWASP ZAP DAST Scan  →  full scan against live app URL
    │
Email Notification (success or failure)
```

---

## Repository Structure

```
news_sphere/
├── .jenkins/
│   ├── Jenkinsfile.ci          # CI pipeline
│   └── Jenkinsfile.cd          # CD pipeline
├── frontend/                    # React + Vite application
├── backend/                     # Node.js + Express API
├── terraform/                   # AWS infrastructure
│   └── playbooks/
│       └── roles/config/tasks/  # Ansible tasks (all tooling installation)
├── remote-infa/                 # Terraform remote state backend
├── k8s/
│   └── prod-deployment/        # Production manifests (kustomize)
├── argocd-config/              # ArgoCD Application definition
├── vars/                       # Jenkins shared library Groovy scripts
└── docker-compose.yml          # Local development compose stack
```

---

## Getting Started

### 1. Prerequisites

- AWS CLI configured with `ap-south-1` access
- Terraform ≥ 5.0
- Ansible installed locally
- SSH key pair generated (`news-sphere-ec2` / `news-sphere-ec2.pub`)

### 2. Provision Remote State (first time only)

```bash
cd remote-infa/
terraform init
terraform apply
```

### 3. Provision EC2 + Configure with Ansible

```bash
cd terraform/
terraform init
terraform apply
# Terraform will:
# 1. Create VPC, subnet, IGW, security group, EC2
# 2. Generate hosts.ini inventory
# 3. Wait for SSH to be ready
# 4. Run: ansible-playbook -i hosts.ini playbooks/config.yml
```

The Ansible playbook installs Docker, Jenkins, Minikube, all security tools, and all Helm charts automatically. This takes ~15–20 minutes.

### 4. Get the EC2 IP

```bash
terraform output SERVER_IP
```

### 5. Configure Jenkins

Open `http://<EC2_IP>:8080` and configure:
- Docker Hub credentials (`docker-registry-credentials-id`)
- GitHub token (`github-token`)
- SonarQube token (`sonar-token-id`) and server URL (`SONAR_SERVER_URL`)
- Vault root token (`vault-root-token`)
- MongoDB URL (`mongo-url`), Redis URL (`redis-url`), API key (`api-key`)
- Email credential (`EMAIL`), server URL (`server-url`), EC2 IP (`ip`)

Point the `local-shared-library` to this repository so Jenkins can load the shared library from `vars/`.

## License

See [LICENCE](./LICENCE).
