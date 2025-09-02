#!/bin/bash

echo "Stopping and cleaning up docker resources for the backend..."

docker compose down -v

# Uncomment the following line to remove the Docker images as well
#! NOTE: This will require rebuilding the images next time you start the backend

docker image rmi server-app:latest server-db:latest -f

echo "Cleanup complete."