#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

WEB_IMAGE="${WEB_IMAGE:-mastodon:local}"
STREAMING_IMAGE="${STREAMING_IMAGE:-mastodon-streaming:local}"
ENV_FILE="${ENV_FILE:-.env.production}"
WEB_PORT="${WEB_PORT:-3001}"
STREAMING_PORT="${STREAMING_PORT:-4001}"

COMPOSE_MAIN=(docker compose -f docker-compose.yml)
COMPOSE_LOCAL=(docker compose -f docker-compose.yml -f docker-compose.local.yml)
COMPOSE_AAPANEL=(docker compose -f docker-compose.aapanel.yml)

if ! command -v docker >/dev/null 2>&1; then
  echo "docker is not installed or not in PATH." >&2
  exit 1
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "docker compose (v2) is required." >&2
  exit 1
fi

set_env() {
  local key="$1"
  local value="$2"
  if grep -q "^${key}=" "$ENV_FILE"; then
    sed -i.bak "s|^${key}=.*|${key}=${value}|" "$ENV_FILE"
    rm -f "${ENV_FILE}.bak"
  else
    printf '%s=%s\n' "$key" "$value" >> "$ENV_FILE"
  fi
}

generate_vapid_keys() {
  local key_file
  key_file="$(mktemp)"
  openssl ecparam -name prime256v1 -genkey -noout -out "$key_file" 2>/dev/null
  VAPID_PRIVATE_KEY="$(openssl ec -in "$key_file" -outform DER 2>/dev/null | tail -c 32 | base64 | tr '+/' '-_' | tr -d '=\n')"
  VAPID_PUBLIC_KEY="$(openssl ec -in "$key_file" -pubout -outform DER 2>/dev/null | tail -c 65 | base64 | tr '+/' '-_' | tr -d '=\n')"
  rm -f "$key_file"
}

ensure_env_file() {
  if [[ -f "$ENV_FILE" ]]; then
    return
  fi

  if [[ ! -f .env.production.sample ]]; then
    echo ".env.production.sample not found." >&2
    exit 1
  fi

  if ! command -v openssl >/dev/null 2>&1; then
    echo "openssl is required to generate secrets for ${ENV_FILE}." >&2
    exit 1
  fi

  echo "Creating ${ENV_FILE} for local use..."
  cp .env.production.sample "$ENV_FILE"

  local secret_key_base
  secret_key_base="$(openssl rand -hex 64)"

  set_env LOCAL_DOMAIN "localhost:${WEB_PORT}"
  set_env REDIS_HOST "redis"
  set_env REDIS_PORT "6379"
  set_env DB_HOST "db"
  set_env DB_USER "postgres"
  set_env DB_NAME "mastodon_production"
  set_env DB_PASS ""
  set_env DB_PORT "5432"
  set_env ES_ENABLED "false"
  set_env S3_ENABLED "false"
  set_env LOCAL_HTTPS "false"
  set_env STREAMING_API_BASE_URL "ws://localhost:${STREAMING_PORT}"
  set_env SECRET_KEY_BASE "$secret_key_base"
  set_env ACTIVE_RECORD_ENCRYPTION_DETERMINISTIC_KEY "$(openssl rand -hex 32)"
  set_env ACTIVE_RECORD_ENCRYPTION_KEY_DERIVATION_SALT "$(openssl rand -hex 32)"
  set_env ACTIVE_RECORD_ENCRYPTION_PRIMARY_KEY "$(openssl rand -hex 32)"

  generate_vapid_keys
  set_env VAPID_PRIVATE_KEY "$VAPID_PRIVATE_KEY"
  set_env VAPID_PUBLIC_KEY "$VAPID_PUBLIC_KEY"
}

ensure_env_file

BUILD_IMAGES=1
MODE=""
for arg in "$@"; do
  case "$arg" in
    --no-build)
      BUILD_IMAGES=0
      ;;
    *)
      if [[ -z "$MODE" ]]; then
        MODE="$arg"
      fi
      ;;
  esac
done

if [[ "$BUILD_IMAGES" == "1" ]]; then
  echo "Building application images (${WEB_IMAGE}, ${STREAMING_IMAGE})..."
  docker compose build web streaming
else
  echo "Skipping image build (--no-build)."
fi

case "$MODE" in
  --up)
    echo "Starting local PostgreSQL and Redis..."
    "${COMPOSE_LOCAL[@]}" up -d db redis

    echo "Waiting for database..."
    until "${COMPOSE_LOCAL[@]}" exec -T db pg_isready -U postgres >/dev/null 2>&1; do
      sleep 2
    done

    echo "Preparing database..."
    "${COMPOSE_LOCAL[@]}" run --rm web bundle exec rails db:prepare

    echo "Starting Mastodon..."
    "${COMPOSE_LOCAL[@]}" up -d

    echo
    echo "Mastodon is running at http://localhost:${WEB_PORT}"
    echo "Create an admin user with:"
    echo "  docker compose -f docker-compose.yml -f docker-compose.local.yml exec web bundle exec tootctl accounts create admin --email=admin@example.com --confirmed --role=Admin"
    ;;
  --up-external)
    echo "Preparing database on external PostgreSQL..."
    "${COMPOSE_MAIN[@]}" run --rm web bundle exec rails db:prepare

    echo "Starting Mastodon..."
    "${COMPOSE_MAIN[@]}" up -d

    echo
    echo "Mastodon is running at http://localhost:${WEB_PORT}"
    echo "Make sure DB_HOST/REDIS_HOST in ${ENV_FILE} point to your external services."
    ;;
  --up-aapanel)
    echo "Preparing database on aaPanel host (PostgreSQL/Redis via localhost)..."
    "${COMPOSE_AAPANEL[@]}" run --rm web bundle exec rails db:prepare

    echo "Starting Mastodon (host network)..."
    "${COMPOSE_AAPANEL[@]}" up -d

    echo
    echo "Mastodon is running at http://localhost:3000"
    echo "Make sure DB_HOST=localhost and REDIS_HOST=localhost in ${ENV_FILE}."
    ;;
  *)
    echo "Images built."
    echo "Local run (with local PostgreSQL/Redis): ./build.sh --up"
    echo "Server/aaPanel bridge mode (external PostgreSQL/Redis): ./build.sh --up-external"
    echo "Server/aaPanel host-network mode (DB/REDIS on localhost): ./build.sh --up-aapanel"
    echo "Use already loaded images (skip build): ./build.sh --up-external --no-build"
    ;;
esac