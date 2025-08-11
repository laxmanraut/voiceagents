// path: apps/web/Dockerfile
FROM node:20-alpine
WORKDIR /usr/src/app
COPY package.json pnpm-lock.yaml* ./
RUN corepack enable && corepack prepare pnpm@9.0.0 --activate && pnpm install
COPY . .
EXPOSE 5173
CMD ["pnpm","dev"]
