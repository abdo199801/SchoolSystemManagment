#!/bin/bash
set -e

# Start docker services
cd "$(dirname "$0")/.."
docker compose up -d postgres

# Wait ready
echo "Waiting for PostgreSQL to be ready..."
until docker exec ecole_excellence_pg pg_isready -U postgres >/dev/null 2>&1; do
  sleep 1
done

# Create database (if not exist; may be created by init script already)
docker exec ecole_excellence_pg psql -U postgres -c "CREATE DATABASE ecole_excellence;" || true

echo "Applying schema.sql"
docker exec -i ecole_excellence_pg psql -U postgres -d ecole_excellence -f /docker-entrypoint-initdb.d/schema.sql

echo "Database initialized successfully."
