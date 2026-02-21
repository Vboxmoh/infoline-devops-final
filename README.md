# Infoline - Projet Devops ECF

## Objectif
Mise en place d'une infrastructure Cloud DevOps sur AWS.

## Technologies utilisees
- AWS (EKS, Lambda)
- Terraform (Infrastructure as Code)
- Docker
- Kubernetes
- GitHub Actions (CI/CD)
- Elasticsearch / Kibana (Monitoring)

## Architecture
GitHub -> CI/CD -> DockerHub -> AWS EKS -> Spring Boot + Angular
Logs -> Filebeat -> Elasticsearch -> Kibana

