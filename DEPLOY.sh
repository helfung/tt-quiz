#!/bin/bash
# Tooth Town Quiz — One-command Vercel deploy
# Usage: VERCEL_TOKEN=your_token_here bash DEPLOY.sh
# Get a token at: https://vercel.com/account/tokens

set -e

TOKEN="${VERCEL_TOKEN}"
TEAM="team_HF5w32vW2sg6cHSLiPDKH1RP"
PROJECT="tt-quiz"

if [ -z "$TOKEN" ]; then
  echo "❌ Set VERCEL_TOKEN first. Get one at https://vercel.com/account/tokens"
  exit 1
fi

echo "🚀 Deploying $PROJECT to Vercel..."

# Deploy via Vercel CLI
vercel deploy \
  --yes \
  --prod \
  --name "$PROJECT" \
  --scope "$TEAM" \
  --token "$TOKEN" \
  --env SUPABASE_URL="https://xfpoxiuwkiurwnhojmmm.supabase.co" \
  --env SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhmcG94aXV3a2l1cnduaG9qbW1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzMTkyODYsImV4cCI6MjA5NDg5NTI4Nn0.feaThKZ-smpXwbntccEJ3NiutfDCBGhDqs_g_ELtMHs"

echo "✅ Done!"
