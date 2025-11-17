# Etapa 1 - Build
FROM node:20-slim AS build
WORKDIR /app

# Copiar dependencias
COPY package*.json ./

# Instalar todas las dependencias (dev incluidas)
RUN npm install

# Copiar el esquema Prisma antes del generate
COPY prisma ./prisma

# Generar el cliente Prisma dentro del contenedor
RUN npx prisma generate

# Copiar el resto del código fuente
COPY . .

# Compilar el proyecto NestJS
RUN npm run build

# Etapa 2 - Producción
FROM node:20-alpine AS production
WORKDIR /app

# Copiar artefactos de build y dependencias
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/prisma ./prisma
COPY package*.json ./

EXPOSE 3000

# Iniciar la app
CMD ["node", "dist/src/main.js"]
