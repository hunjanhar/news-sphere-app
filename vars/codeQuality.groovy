def CodeQualityAnalysis(String SONAR_URL) {
    sh """
        sonar-scanner \
        -Dsonar.host.url="${SONAR_URL}" \
        -Dsonar.token="\$SONAR_TOKEN" \
        -Dsonar.projectKey=news-sphere-app \
        -Dsonar.sources=. \
        -Dsonar.nodejs.executable=\$(which node) \
        -Dsonar.exclusions='k8s/**,static/**,**.sql,**/node_modules/**,**/coverage/**'
    """
}