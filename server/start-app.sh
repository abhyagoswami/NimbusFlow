#!/bin/bash

echo "Booting up the containers with hot-reload enabled..."

docker compose up -d

echo "Containers are up and running."
echo
echo "Express server with hot-reload running on http://localhost:3000"
echo "Any changes to your code will automatically restart the server."
echo
echo "Connect to PQSL Container shell - connect-to-container.sh"
echo
echo "Test endpoints - 'server/test-endpoints.sh' (install REST Client by Huachao Mao for easier setup)."
echo
echo "To bring the setup down, run 'server/kill.sh' script"