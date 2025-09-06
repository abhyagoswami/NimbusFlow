# NimbusFlow

NimbusFlow is an interactive event layout and seating management platform.

## Quick Start

### Prerequisites

- **Docker Desktop**: Make sure Docker Desktop is installed and running on your system
  - [Download Docker Desktop](https://www.docker.com/products/docker-desktop/)
  - Ensure Docker daemon is running before proceeding

### Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/freshc0w/NimbusFlow.git
   cd NimbusFlow
   ```

2. **Make the startup script executable:**

   ```bash
   chmod +x start-services.sh
   ```

3. **Start all services:**

   ```bash
   ./start-services.sh
   ```

   This script will automatically:

   - Check if Docker is running
   - Build and start all containers (Database, API, Frontend)
   - Display service status and health checks
   - Show access URLs for each service

### Access Your Application

Once the services are running successfully:

- **Frontend (React/Vite)**: http://localhost:5173
- **Backend API (Express)**: http://localhost:3000
- **Database (PostgreSQL)**: localhost:5432 (internal Docker network)

### Useful Commands

```bash
# View real-time logs
docker compose logs -f

# Stop all services
docker compose down

# Restart services
./start-services.sh

# Check service status
docker compose ps
```

### Troubleshooting

- **Docker not running**: Make sure Docker Desktop is started
- **Port conflicts**: Ensure ports 3000, 5173, and 5432 are not in use
- **Build issues**: Try `docker compose down` then run `./start-services.sh` again
- **Credential Issues**: Try
```bash
  docker pull node:20-alpine
  docker pull postgres:15
```

If all else fails try `docker system prune -a --volumes` and then run `./start-services.sh` again.

## Success Criteria

### Dynamic Layout and Seating Tools

The system allows planners to easily create, visualise, and edit floorplans, seating arrangements, and booth/demo zones via a user-friendly drag-and-drop interface.

### Custom Grouping and Data Integration

Attendee data (e.g. dietary needs, affiliations) can be imported and visualised meaningfully, seating groups can be intelligently arranged and exports are available for stakeholders (e.g. caterers).

### Interactive Guest Interface

During the event, attendees can use a kiosk or large tablet to search for their name or organisation and be guided to their assigned location, replacing static signage.

### Live Planning Adaptability

The platform supports real-time updates and refinements without downtime, allowing last-minute changes to seating, floorplan, or guest details without disruption.
