# ─── Estágio base ────────────────────────────────────────────────────────────
FROM node:20-alpine AS base
WORKDIR /app

# ─── Estágio de dependências ─────────────────────────────────────────────────
FROM base AS deps
COPY package*.json ./
RUN npm install

# ─── Estágio de desenvolvimento ──────────────────────────────────────────────
FROM base AS dev
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ─── Estágio de build ────────────────────────────────────────────────────────
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ─── Estágio de produção (nginx) ─────────────────────────────────────────────
FROM nginx:alpine AS prod
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
