#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Print header
echo ""
echo "=================================================="
echo "           NimbusFlow Services Startup           "
echo "=================================================="
echo ""

# Check if Docker is running
print_status "Checking Docker daemon status..."
if ! docker info > /dev/null 2>&1; then
    print_error "Docker daemon is not running!"
    print_status "Please start Docker Desktop and try again."
    exit 1
fi

print_success "Docker daemon is running ✓"
echo ""

# Start services
print_status "Starting NimbusFlow services..."
print_status "This will start:"
print_status "  • PostgreSQL Database (port 5432)"
print_status "  • Express API Server (port 3000)" 
print_status "  • Vite Frontend (port 5173)"
echo ""

# Run docker compose up in detached mode
if docker compose up -d; then
    echo ""
    print_success "All services started successfully! 🎉"
    echo ""
    
    # Show service status
    print_status "Service Status:"
    docker compose ps --format "table {{.Name}}\t{{.Status}}\t{{.Ports}}"
    
    echo ""
    print_success "Access your application:"
    echo "  🌐 Frontend: http://localhost:5173"
    echo "  🔗 API:      http://localhost:3000"
    echo "  🗄️  Database: localhost:5432 (internal)"
    echo ""
    
    print_status "To view logs: docker compose logs -f"
    print_status "To stop services: docker compose down"
    
else
    echo ""
    print_error "Failed to start services! ❌"
    print_status "Check the error messages above for details."
    print_status "You can try:"
    print_status "  • docker compose down (to clean up)"
    print_status "  • docker compose up (to see detailed logs)"
    exit 1
fi

echo ""
echo "=================================================="
