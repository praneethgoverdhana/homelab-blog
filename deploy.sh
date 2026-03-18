#!/bin/bash

# Quick deploy script for Cloudflare Pages

echo "🚀 Deploying Homelab Blog to Cloudflare Pages..."

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add all files
echo "➕ Adding files..."
git add .

# Commit with timestamp
COMMIT_MSG="Deploy: $(date '+%Y-%m-%d %H:%M')"
echo "💾 Committing: $COMMIT_MSG"
git commit -m "$COMMIT_MSG"

# Push to origin
if git remote | grep -q "origin"; then
    echo "📤 Pushing to GitHub..."
    git push origin main
    echo "✅ Done! Cloudflare Pages will auto-deploy in ~2 minutes"
    echo ""
    echo "🌐 Check your site at: https://your-project.pages.dev"
else
    echo "⚠️  No remote origin set. Run:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/homelab-blog.git"
    echo "   git push -u origin main"
fi