#!/bin/bash
set -euo pipefail
exec > >(tee -a /var/log/nimbus-bootstrap.log) 2>&1

until aws sts get-caller-identity >/dev/null 2>&1; do
  sleep 5
done

yum install -y awscli curl || true
amazon-linux-extras install docker -y || yum install -y docker
systemctl enable docker
systemctl start docker

mkdir -p /usr/local/lib/docker/cli-plugins
if ! docker compose version >/dev/null 2>&1; then
  curl -sSL -o /usr/local/lib/docker/cli-plugins/docker-compose \
    https://github.com/docker/compose/releases/download/v2.27.1/docker-compose-linux-x86_64
  chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
fi

mkdir -p /opt/nimbus

cat <<'EOF' >/opt/nimbus/.env.production
${env_contents}
EOF
chmod 600 /opt/nimbus/.env.production

cat <<EOF >/opt/nimbus/docker-compose.yml
name: nimbusflow
services:
  db:
    image: ${db_image}
    restart: unless-stopped
    environment:
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: dev
      POSTGRES_DB: appdb
    volumes:
      - nimbus-pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U dev -d appdb"]
      interval: 10s
      timeout: 5s
      retries: 10

  app:
    image: ${app_image}
    depends_on:
      - db
    restart: unless-stopped
    env_file:
      - /opt/nimbus/.env.production
    environment:
      DATABASE_URL: postgresql://dev:dev@db:5432/appdb
      NODE_ENV: production
    ports:
      - "${host_port}:${container_port}"

volumes:
  nimbus-pgdata:
EOF

until aws ecr get-login-password --region ${region} >/tmp/ecr_pwd 2>/dev/null; do
  sleep 5
done
docker login --username AWS --password-stdin ${registry_host} < /tmp/ecr_pwd
rm -f /tmp/ecr_pwd

docker compose -f /opt/nimbus/docker-compose.yml pull
docker compose -f /opt/nimbus/docker-compose.yml up -d

until curl -fsS "http://localhost:${container_port}/api/health" >/dev/null 2>&1; do
  sleep 5
done
