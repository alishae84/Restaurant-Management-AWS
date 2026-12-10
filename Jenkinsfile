pipeline {
    agent any

    stages {
        stage('Code Linting') {
            steps {
                checkout scm

                sh '''
                    cd frontend
                    npm ci
                    npm run lint
                '''
            }
        }
    }
}