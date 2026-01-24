# QSO Buddy - Interactive Ham Radio QSO Trainer
# Multi-stage build: Node.js for building, nginx for serving

# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies first (better caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source files
COPY . .

# Build production bundle
RUN npm run build

# Stage 2: Production
FROM nginx:alpine

# Copy built files from builder
COPY --from=builder /app/dist/ /usr/share/nginx/html/

# Copy entrypoint script for runtime config
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Nginx configuration with smart caching and compression
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html; \
    \
    # HTML files: no caching (always fetch fresh) \
    location ~* \.html$ { \
        add_header Cache-Control "no-cache, no-store, must-revalidate" always; \
        add_header Pragma "no-cache" always; \
        add_header Expires "0" always; \
    } \
    \
    # Hashed assets (JS, CSS): long-term cache (1 year, immutable) \
    location /assets/ { \
        add_header Cache-Control "public, max-age=31536000, immutable" always; \
    } \
    \
    # SPA routing - serve index.html for all routes \
    location / { \
        add_header Cache-Control "no-cache, no-store, must-revalidate" always; \
        add_header Pragma "no-cache" always; \
        add_header Expires "0" always; \
        try_files $uri $uri/ /index.html; \
    } \
    \
    # Gzip compression \
    gzip on; \
    gzip_vary on; \
    gzip_min_length 1024; \
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript; \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
