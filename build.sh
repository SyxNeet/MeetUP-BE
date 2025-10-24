#!/bin/bash

# Optimized build script for production deployment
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

echo -e "${BLUE}🚀 Building optimized production image...${NC}"
echo -e "${BLUE}Image: ${FULL_IMAGE_NAME}${NC}"

# Build with BuildKit for better caching and performance
export DOCKER_BUILDKIT=1
export COMPOSE_DOCKER_CLI_BUILD=1

# Build the image with optimizations
echo -e "${YELLOW}📦 Building Docker image...${NC}"
docker build \
  --target production \
  --tag "${FULL_IMAGE_NAME}" \
  --build-arg BUILDKIT_INLINE_CACHE=1 \
  --cache-from "${IMAGE_NAME}:cache" \
  --cache-from "${IMAGE_NAME}:latest" \
  .

# Tag as cache for future builds
docker tag "${FULL_IMAGE_NAME}" "${IMAGE_NAME}:cache"

echo -e "${GREEN}✅ Build completed successfully!${NC}"

# Show image size
echo -e "${BLUE}📊 Image information:${NC}"
docker images "${FULL_IMAGE_NAME}" --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}\t{{.CreatedAt}}"

# Security scan (if trivy is available)
if command -v trivy &> /dev/null; then
    echo -e "${YELLOW}🔍 Running security scan...${NC}"
    trivy image --severity HIGH,CRITICAL "${FULL_IMAGE_NAME}" || true
fi

# Show build cache usage
echo -e "${BLUE}💾 Build cache usage:${NC}"
docker system df

echo -e "${GREEN}🎉 Production build completed!${NC}"
echo -e "${BLUE}To run the container:${NC}"
echo -e "  docker run -p 5000:5000 --env-file .env ${FULL_IMAGE_NAME}"
echo -e "${BLUE}To run with docker-compose:${NC}"
echo -e "  docker-compose up --build"
