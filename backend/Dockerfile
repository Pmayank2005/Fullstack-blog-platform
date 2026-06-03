# Multi-stage build for production
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Prisma generate
RUN npm run db:generate

# Production stage
FROM node:22-alpine

WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy prisma schema and migrations
COPY prisma ./prisma
COPY prisma.config.ts ./prisma.config.ts

# Copy built app
COPY --from=builder /app/src ./src
COPY --from=builder /app/generated ./generated

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Expose port
EXPOSE 5000

# Run migrations and start server
CMD ["sh", "-c", "npm run start"]
