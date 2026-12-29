# AMAL OS — production image (Next.js SERVER, owner decision 2026-12-26)
# Builds the web app and the API service; scripts/serve-railway.mjs starts
# the Next.js server (SERVICE=web, default) or the API (SERVICE=api).
FROM node:20-alpine AS builder

WORKDIR /app
RUN apk add --no-cache libc6-compat
RUN npm install -g pnpm@9.0.0

COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml turbo.json* tsconfig*.json ./
COPY packages/ ./packages/
COPY apps/web/ ./apps/web/
COPY services/api/ ./services/api/
COPY scripts/ ./scripts/

RUN pnpm install --frozen-lockfile || pnpm install
# Build only what this image runs (web + api and their workspace deps),
# not the whole turbo workspace (admin/scholar/other services are not copied).
RUN pnpm --filter @amal/app-web... run build && pnpm --filter @amal/service-api... run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy the full built workspace: pnpm node_modules are symlinks into
# packages/, and the Next.js server needs apps/web/.next plus its config.
COPY --from=builder /app ./

EXPOSE 3000

CMD ["node", "scripts/serve-railway.mjs"]
