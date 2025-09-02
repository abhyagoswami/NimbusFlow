#!/bin/bash

# This script connects to the shell of the PostgreSQL Docker container

CONTAINER_NAME="psql-db"

# Check if container is running
if ! docker ps | grep -q $CONTAINER_NAME; then
  echo "Error: PostgreSQL container '$CONTAINER_NAME' is not running."
  echo "Please start it with 'docker-compose up -d' first."
  exit 1
fi

echo "Connecting to shell in container $CONTAINER_NAME..."
echo "You can now run Linux commands to explore the container."
echo "Useful commands:"
echo "  1. To run PostgreSQL CLI:           psql -U dev -d appdb"
echo "  2. To explore initialization files: ls -la /docker-entrypoint-initdb.d/"
echo "  3. To explore manual SQL files:     ls -la /var/lib/postgresql/manual_sql/"
echo "  4. To view a SQL file:              cat /var/lib/postgresql/manual_sql/filename.sql"
echo "Type 'exit' to exit the container shell."
echo "---------------------------------------------------------"

# Connect to container shell
docker exec -it $CONTAINER_NAME bash

echo "Container shell connection closed."
