FROM jenkins/jenkins:lts
USER root
RUN apt-get update && apt-get install -y sudo \
    docker.io \
    docker-compose \
    && rm -rf /var/lib/apt/lists/*
RUN groupadd -f -g 987 docker && usermod -aG docker jenkins
USER jenkins