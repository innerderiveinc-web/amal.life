# AMAL OS web — Next.js SERVER image (build context = repo root)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY packages ./packages
COPY apps/web ./apps/web
RUN npm install -g pnpm@9.0.0 && pnpm install --filter @amal/app-web...
RUN pnpm --filter @amal/app-web... run build

FROM node:20-alpine AS runner
WORKDIR /app/apps/web
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app /app
EXPOSE 3000
CMD ["node", "../../node_modules/next/dist/bin/next", "start", "-H", "0.0.0.0"]
