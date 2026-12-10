
pipeline {
    agent any

    stages {
        stage('Code Linting') {
            steps {
                sh '''
                    cd frontend
                    npm install
                    npm run lint
                '''
            }
        }

        stage('Code Build') {
            steps {
                sh '''
                    cd frontend
                    npm install
                    npm run build
                '''
            }
        }
    }
}
