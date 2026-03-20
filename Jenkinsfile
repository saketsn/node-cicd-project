pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo '📦 Fetching code...'
                checkout scm
            }
        }
        stage('Install Dependencies') {
            steps {
                echo '⚙️ Running npm install...'
                // This command tells the VM to download all libraries in package.json
                sh 'npm install'
            }
        }
        stage('Run Tests') {
            steps {
                echo '🧪 Running Tests...'
                // This will run the scripts defined in your package.json 'test' section
                sh 'npm test'
            }
        }
    }
}