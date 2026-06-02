pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
            }
        }

        stage('Build Backend Docker Image') {
            steps {
                bat 'docker build -t ai_helpdesk_portal-backend:latest ./backend'
            }
        }

        stage('Build Frontend Docker Image') {
            steps {
                bat 'docker build -t ai_helpdesk_portal-frontend:latest ./frontend'
            }
        }

        stage('Build AI Service Docker Image') {
            steps {
                bat 'docker build -t ai_helpdesk_portal-ai-service:latest ./ai-service'
            }
        }

        stage('Load Image To Minikube') {
            steps {
                bat 'minikube image load ai_helpdesk_portal-backend:latest'
                
                bat 'minikube image load ai_helpdesk_portal-frontend:latest'

                bat 'minikube image load ai_helpdesk_portal-ai-service:latest'
            }
        }

        stage('Deploy To Kubernetes') {
            steps {
                bat 'kubectl apply -f k8s/deployment.yaml'
                bat 'kubectl apply -f k8s/service.yaml'
            }
        }
    }

    post {
        success {
            echo 'Deployment Successful!'
        }

        failure {
            echo 'Build Failed! Check logs.'
        }
    }
}