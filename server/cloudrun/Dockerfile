# Multi-stage Dockerfile for Google Cloud Run (Turbo Swipe Multiplayer Server)
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json ./
COPY packages/shared/package.json ./packages/shared/
COPY server/cloudrun/package.json ./server/cloudrun/

RUN npm install --workspace=@turbo-swipe/shared --workspace=@turbo-swipe/server-cloudrun

COPY packages/shared ./packages/shared
COPY server/cloudrun ./server/cloudrun

RUN npm --workspace=@turbo-swipe/shared run build && npm --workspace=@turbo-swipe/server-cloudrun run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/shared/package.json ./packages/shared/
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/server/cloudrun/package.json ./server/cloudrun/
COPY --from=builder /app/server/cloudrun/dist ./server/cloudrun/dist

EXPOSE 8080
CMD ["node", "server/cloudrun/dist/index.js"]
