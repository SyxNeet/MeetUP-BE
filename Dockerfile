# Optimized Production Dockerfile for NestJS application
# Use specific Node.js version for reproducibility
FROM node:20-alpine AS base

# Set working directory
WORKDIR /app

# Install system dependencies in a single layer
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    dumb-init \
    && rm -rf /var/cache/apk/*

# Create app user early for better security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001 -G nodejs

# Set npm configuration for better caching and security
RUN npm config set cache /tmp/.npm && \
    npm config set audit false && \
    npm config set fund false

# Copy package files first for better layer caching
COPY package*.json yarn.lock ./

# Install dependencies with optimizations
RUN yarn install --frozen-lockfile --production --silent && \
    yarn cache clean && \
    rm -rf /tmp/.npm

# Production dependencies stage - optimized
FROM base AS production-deps
WORKDIR /app

# Copy package files
COPY package*.json yarn.lock ./

# Install only production dependencies
RUN yarn install --frozen-lockfile --production --silent && \
    yarn cache clean && \
    rm -rf /tmp/.npm

# Build stage - optimized for build performance
FROM node:20-alpine AS build
WORKDIR /app

# Install build dependencies
RUN apk add --no-cache python3 make g++ && \
    rm -rf /var/cache/apk/*

# Set npm configuration
RUN npm config set cache /tmp/.npm

# Copy package files
COPY package*.json yarn.lock ./

# Install all dependencies for build
RUN yarn install --frozen-lockfile --silent

# Copy source code (only what's needed for build)
COPY src/ ./src/
COPY public/ ./public/
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Build the application with optimizations
RUN yarn build && \
    rm -rf node_modules && \
    rm -rf /tmp/.npm

# Final production stage - minimal and secure
FROM node:20-alpine AS production

# Install only runtime dependencies
RUN apk add --no-cache dumb-init && \
    rm -rf /var/cache/apk/*

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001 -G nodejs

# Set working directory
WORKDIR /app

# Copy production dependencies from production-deps stage
COPY --from=production-deps --chown=nestjs:nodejs /app/node_modules ./node_modules

# Copy built application from build stage
COPY --from=build --chown=nestjs:nodejs /app/dist ./dist
COPY --from=build --chown=nestjs:nodejs /app/public ./public
COPY --from=build --chown=nestjs:nodejs /app/package*.json ./

# Set proper permissions
RUN chmod -R 755 /app && \
    chown -R nestjs:nodejs /app

# Switch to non-root user
USER nestjs

# Set environment variables for production
ENV NODE_ENV=production
ENV NODE_OPTIONS="--max-old-space-size=512"

# Expose port
EXPOSE 5000

# Add health check with better error handling
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD node -e "const http = require('http'); \
    const options = { hostname: 'localhost', port: 5000, path: '/api/v1/health', timeout: 5000 }; \
    const req = http.request(options, (res) => { \
      process.exit(res.statusCode === 200 ? 0 : 1); \
    }); \
    req.on('error', () => process.exit(1)); \
    req.end();" || exit 1

# Use dumb-init for proper signal handling
ENTRYPOINT ["dumb-init", "--"]

# Start the application
CMD ["node", "dist/main.js"]