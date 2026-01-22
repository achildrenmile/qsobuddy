#!/bin/bash

# Deploy QSO Buddy to Synology NAS
# Usage: ./deploy-production.sh [--rebuild] [--setup-tunnel]

set -e

# Parse arguments
DOCKER_BUILD_FLAGS=""
SETUP_TUNNEL=false

for arg in "$@"; do
  case $arg in
    --rebuild)
      DOCKER_BUILD_FLAGS="--no-cache"
      echo "Rebuild mode: Docker cache will be ignored"
      ;;
    --setup-tunnel)
      SETUP_TUNNEL=true
      echo "Will configure Cloudflare tunnel"
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Load environment variables
if [ -f "$SCRIPT_DIR/.env.production" ]; then
  export $(grep -v '^#' "$SCRIPT_DIR/.env.production" | xargs)
else
  echo "ERROR: .env.production not found"
  exit 1
fi

echo "=========================================="
echo "Deploying $CONTAINER_NAME to Synology"
echo "=========================================="

# Step 1: Sync files to Synology
echo ""
echo "[1/4] Syncing files to Synology..."
ssh $SYNOLOGY_HOST "mkdir -p $REMOTE_DIR"

# Use tar pipe to sync files (more reliable than rsync on some systems)
cd "$SCRIPT_DIR"
tar --exclude='node_modules' --exclude='dist' --exclude='.git' --exclude='*.log' -czf - . | \
  ssh $SYNOLOGY_HOST "cd $REMOTE_DIR && rm -rf * && tar -xzf -"

echo "Files synced successfully"

# Step 2: Build Docker image on Synology
echo ""
echo "[2/4] Building Docker image..."
ssh $SYNOLOGY_HOST "/usr/local/bin/docker build $DOCKER_BUILD_FLAGS -t $IMAGE_NAME $REMOTE_DIR"

# Step 3: Restart container
echo ""
echo "[3/4] Restarting container..."
ssh $SYNOLOGY_HOST "/usr/local/bin/docker stop $CONTAINER_NAME 2>/dev/null || true"
ssh $SYNOLOGY_HOST "/usr/local/bin/docker rm $CONTAINER_NAME 2>/dev/null || true"

ssh $SYNOLOGY_HOST "/usr/local/bin/docker run -d \
  --name $CONTAINER_NAME \
  --restart unless-stopped \
  -p 127.0.0.1:$CONTAINER_PORT \
  --health-cmd='wget -q -O /dev/null http://localhost:80/ || exit 1' \
  --health-interval=30s \
  --health-timeout=10s \
  --health-retries=3 \
  --health-start-period=10s \
  $IMAGE_NAME"

# Step 4: Configure Cloudflare tunnel if requested
if [ "$SETUP_TUNNEL" = true ]; then
  echo ""
  echo "[4/4] Configuring Cloudflare tunnel..."

  # Check if qsobuddy already exists in config
  if ssh $SYNOLOGY_HOST "grep -q 'qsobuddy.oeradio.at' $CLOUDFLARED_CONFIG 2>/dev/null"; then
    echo "Tunnel entry for qsobuddy.oeradio.at already exists"
  else
    echo "Adding qsobuddy.oeradio.at to tunnel config..."

    # Insert new hostname before the catch-all rule (last line with http_status:404)
    ssh $SYNOLOGY_HOST "sed -i '/service: http_status:404/i\\  - hostname: qsobuddy.oeradio.at\\n    service: http://localhost:3404' $CLOUDFLARED_CONFIG"

    echo "Restarting cloudflared container..."
    ssh $SYNOLOGY_HOST "/usr/local/bin/docker restart $CLOUDFLARED_CONTAINER"

    echo ""
    echo "IMPORTANT: You also need to add a CNAME DNS record:"
    echo "  qsobuddy.oeradio.at -> f1f976e0-da63-48e7-b66b-9aedfb5dbe87.cfargotunnel.com"
    echo ""
    echo "Or use the Cloudflare dashboard to add the route."
  fi
else
  echo ""
  echo "[4/4] Skipping tunnel setup (use --setup-tunnel to configure)"
fi

# Verify deployment
echo ""
echo "[Verify] Checking deployment..."
sleep 3

# Check local port first
LOCAL_PORT=$(echo $CONTAINER_PORT | cut -d: -f1)
LOCAL_CHECK=$(ssh $SYNOLOGY_HOST "curl -s -o /dev/null -w '%{http_code}' --max-time 5 http://localhost:$LOCAL_PORT/" 2>/dev/null || echo "000")

echo "Local container check (localhost:$LOCAL_PORT): HTTP $LOCAL_CHECK"

if [ "$LOCAL_CHECK" = "200" ]; then
  echo ""
  echo "=========================================="
  echo "Container deployment successful!"
  echo "=========================================="

  # Check public URL if tunnel should be configured
  if [ "$SETUP_TUNNEL" = true ]; then
    sleep 5
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$SITE_URL" 2>/dev/null || echo "000")
    echo ""
    echo "Public URL check ($SITE_URL): HTTP $HTTP_CODE"

    if [ "$HTTP_CODE" = "200" ]; then
      echo ""
      echo "Public access verified!"
      echo "Site is live at: $SITE_URL"
    else
      echo ""
      echo "Public URL not accessible yet."
      echo "Make sure DNS record is configured in Cloudflare."
    fi
  else
    echo ""
    echo "Container is running on localhost:$LOCAL_PORT"
    echo "Run with --setup-tunnel to configure public access at $SITE_URL"
  fi
else
  echo ""
  echo "WARNING: Container may not be healthy"
  echo "Check logs: ssh $SYNOLOGY_HOST '/usr/local/bin/docker logs $CONTAINER_NAME'"
fi
