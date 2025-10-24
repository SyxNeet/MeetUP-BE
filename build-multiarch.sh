#!/bin/bash

# Multi-architecture build script for production deployment
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
IMAGE_NAME="meetup-api"
TAG=${1:-latest}
REGISTRY=${2:-""}
FULL_IMAGE_NAME="${REGISTRY}${REGISTRY:+\/}${IMAGE_NAME}:${TAG}"

# Supported platforms
PLATFORMS="linux/amd64,linux/arm64"

echo -e "${BLUE}🚀 Building multi-architecture production image...${NC}"
echo -e "${BLUE}Image: ${FULL_IMAGE_NAME}${NC}"
echo -e "${BLUE}Platforms: ${PLATFORMS}${NC}"

# Check if buildx is available
if ! docker buildx version &> /dev/null; then
    echo -e "${RED}❌ Docker Buildx is not available. Please install Docker Buildx.${NC}"
    exit 1
fi

# Create and use buildx builder if it doesn't exist
BUILDER_NAME="meetup-builder"
if ! docker buildx inspect "${BUILDER_NAME}" &> /dev/null; then
    echo -e "${YELLOW}🔧 Creating buildx builder...${NC}"
    docker buildx create --name "${BUILDER_NAME}" --use
else
    echo -e "${YELLOW}🔧 Using existing buildx builder...${NC}"
    docker buildx use "${BUILDER_NAME}"
fi

# Build and push multi-architecture image
echo -e "${YELLOW}📦 Building multi-architecture image...${NC}"
docker buildx build \
  --platform "${PLATFORMS}" \
  --target production \
  --tag "${FULL_IMAGE_NAME}" \
  --cache-from "${IMAGE_NAME}:cache" \
  --cache-from "${IMAGE_NAME}:latest" \
  --cache-to type=inline \
  --push \
  .

# Tag as cache for future builds
docker buildx build \
  --platform "${PLATFORMS}" \
  --tag "${IMAGE_NAME}:cache" \
  --cache-from "${FULL_IMAGE_NAME}" \
  --load \
  .

echo -e "${GREEN}✅ Multi-architecture build completed successfully!${NC}"

# Show image information
echo -e "${BLUE}📊 Image information:${NC}"
docker buildx imagetools inspect "${FULL_IMAGE_NAME}"

echo -e "${GREEN}🎉 Multi-architecture production build completed!${NC}"
echo -e "${BLUE}Image is ready for deployment on AMD64 and ARM64 platforms${NC}"
