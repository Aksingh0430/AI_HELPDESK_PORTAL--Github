# AI-Powered Employee Helpdesk Portal

## Project Overview

AI-Powered Employee Helpdesk Portal is a full stack web application where employees can register, login, create support tickets, track ticket status, and ask common questions to an AI chatbot. Admin users can view all tickets, update ticket status, and check ticket statistics.

## Technology Stack

| Layer            | Technology            |
| ---------------- | --------------------- |
| Frontend         | React JS              |
| Backend          | FastAPI               |
| AI Service       | Flask                 |
| Database         | Oracle Database       |
| Containerization | Docker                |
| Orchestration    | Kubernetes / Minikube |
| CI/CD            | Jenkins               |
| Version Control  | Git / GitLab          |

## Project Structure

```text
AI_HELPDESK_PORTAL/
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
│
├── backend/
│   ├── main.py
│   ├── db.py
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── requirements.txt
│   └── Dockerfile
│
├── ai-service/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── k8s/
│   ├── deployment.yaml
│   └── service.yaml
│
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

## Main Features

* User registration
* User login
* Employee dashboard
* Create ticket
* View my tickets
* Admin dashboard
* View all tickets
* Update ticket status
* AI chatbot FAQ response
* Dockerized services
* Kubernetes deployment
* Jenkins CI/CD pipeline

## Database Tables

* USERS
* TICKETS
* COMMENTS
* FAQS

## Run Project Locally Without Docker

### Backend

```bash
cd backend
.venv\Scripts\activate
uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000/docs
```

### AI Service

```bash
cd ai-service
.venv\Scripts\activate
python app.py
```

AI Service URL:

```text
http://127.0.0.1:5000
```

### Frontend

```bash
cd frontend
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## Run Project Using Docker Compose

```bash
docker-compose up --build
```

Open:

```text
Frontend: http://localhost:3000
Backend:  http://localhost:8000/docs
AI API:   http://localhost:5000
```

To stop containers:

```bash
docker-compose down
```

## Kubernetes Deployment

Build backend image:

```bash
docker build -t ai_helpdesk_portal-backend:latest ./backend
```

Load image into Minikube:

```bash
minikube image load ai_helpdesk_portal-backend:latest
```

Apply Kubernetes files:

```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

Check pods and services:

```bash
kubectl get pods
kubectl get services
```

Expected backend pods should show:

```text
Running
```

## Jenkins CI/CD Pipeline

The Jenkinsfile contains stages for:

1. Checkout
2. Build Backend Docker Image
3. Build Frontend Docker Image
4. Build AI Service Docker Image
5. Load Backend Image to Minikube
6. Deploy to Kubernetes

## Testing Flow

1. Open frontend:

```text
http://localhost:3000
```

2. Register a new user.
3. Login with user credentials.
4. Open dashboard.
5. Create a ticket.
6. View ticket in My Tickets.
7. Open Admin Dashboard.
8. Change ticket status.
9. Open Chatbot.
10. Ask:

```text
How can I contact HR?
```

Expected answer:

```text
You can raise an HR ticket from the helpdesk portal.
```

## Common Commands

```bash
docker ps
docker logs backend_container
docker logs frontend_container
docker logs ai_service_container
kubectl get pods
kubectl get services
kubectl logs <pod-name>
```

## Project Status

The project is successfully implemented with React frontend, FastAPI backend, Flask AI chatbot service, Oracle database, Docker Compose, Kubernetes deployment, and Jenkins CI/CD pipeline.
