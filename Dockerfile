# =========================
# ETAPA 1 — Builder
# =========================
FROM node:20 AS builder

WORKDIR /app

# Copiar solo package files primero (caché)
COPY package*.json ./

# Instalar TODAS las dependencias (incluidas devDependencies para compilar)
RUN npm ci

# Copiar prisma y generar cliente
COPY prisma ./prisma
RUN npx prisma generate

# Copiar el resto del código y compilar
COPY . .
RUN npm run build

# =========================
# ETAPA 2 — Producción
# =========================
FROM node:20-slim

# Instalar OpenSSL — necesario para Prisma
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copiar solo package files
COPY package*.json ./

# Instalar SOLO dependencias de producción (sin devDependencies)
RUN npm ci --omit=dev

# Copiar de la etapa builder: código compilado + prisma
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

EXPOSE 3000

CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*