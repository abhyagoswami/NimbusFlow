#!/usr/bin/env bash
set -euo pipefail

REGION="${REGION:-ap-southeast-2}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
HOST_PORT="${HOST_PORT:-80}"
CONTAINER_PORT="${CONTAINER_PORT:-3000}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

export AWS_SHARED_CREDENTIALS_FILE="${SCRIPT_DIR}/.credentials"

cd "${SCRIPT_DIR}"
terraform init -input=false
terraform apply -input=false -auto-approve -target=aws_ecr_repository.nimbusflow

REPO_URL="$(terraform output -raw ecr_repository_url)"
REGISTRY_HOST="${REPO_URL%%/*}"

aws ecr get-login-password --region "${REGION}" | docker login --username AWS --password-stdin "${REGISTRY_HOST}"

APP_BUILD_ARG=${VITE_API_BASE_URL:-/api}

docker build \
  -f "${REPO_ROOT}/server/Dockerfile.prod" \
  --build-arg VITE_API_BASE_URL="${APP_BUILD_ARG}" \
  -t nimbusflow-app:"${IMAGE_TAG}" \
  "${REPO_ROOT}"
docker tag nimbusflow-app:"${IMAGE_TAG}" "${REPO_URL}:app-${IMAGE_TAG}"
docker push "${REPO_URL}:app-${IMAGE_TAG}"

docker build -f "${REPO_ROOT}/server/Dockerfile.db" -t nimbusflow-db:"${IMAGE_TAG}" "${REPO_ROOT}/server"
docker tag nimbusflow-db:"${IMAGE_TAG}" "${REPO_URL}:db-${IMAGE_TAG}"
docker push "${REPO_URL}:db-${IMAGE_TAG}"

terraform apply -input=false -auto-approve

INSTANCE_IP="$(terraform output -raw public_ip)"
echo "Waiting for API to become healthy..."
for attempt in $(seq 1 60); do
  if curl --silent --fail "http://${INSTANCE_IP}:${HOST_PORT}/api/health" >/dev/null; then
    echo "API healthy: http://${INSTANCE_IP}:${HOST_PORT}"
    exit 0
  fi
  sleep 5
done

echo "Timed out waiting for API health check" >&2
exit 1
