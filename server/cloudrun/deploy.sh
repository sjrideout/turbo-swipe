#!/usr/bin/env bash
set -euo pipefail

# Deploy Turbo Swipe authoritative WebSocket lobby server to Google Cloud Run
# Usage: PROJECT_ID=my-gcp-project REGION=us-central1 bash server/cloudrun/deploy.sh

PROJECT_ID="${PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || true)}"
REGION="${REGION:-us-central1}"
SERVICE="${SERVICE:-turbo-swipe-server}"

if [ -z "$PROJECT_ID" ]; then
  echo "Error: Set PROJECT_ID or run 'gcloud config set project <id>'" >&2
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"
IMAGE="gcr.io/${PROJECT_ID}/${SERVICE}"

echo "Building & pushing ${IMAGE} from ${ROOT_DIR}..."
gcloud builds submit "$ROOT_DIR" \
  --project "$PROJECT_ID" \
  --config /dev/stdin <<EOF
steps:
  - name: 'gcr.io/cloud-builders/docker'
    args: ['build', '-f', 'server/cloudrun/Dockerfile', '-t', '${IMAGE}', '.']
images: ['${IMAGE}']
EOF

echo "Deploying ${SERVICE} to Cloud Run (${REGION}) with WebSocket session affinity..."
gcloud run deploy "$SERVICE" \
  --project "$PROJECT_ID" \
  --region "$REGION" \
  --image "$IMAGE" \
  --platform managed \
  --allow-unauthenticated \
  --session-affinity \
  --timeout 3600 \
  --min-instances 1 \
  --max-instances 10 \
  --concurrency 200 \
  --cpu 2 \
  --memory 1Gi

echo "Done! Paste the HTTPS URL above into Turbo Swipe -> Online Lobby -> Server URL."
