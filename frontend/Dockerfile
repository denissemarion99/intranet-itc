# Etapa 1 - Base para desarrollo
FROM node:20-alpine AS base

WORKDIR /app

# Copiar dependencias y lockfile
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código del proyecto
COPY . .

# Exponer el puerto interno que Next usa
EXPOSE 3000

# Comando por defecto
CMD ["npm", "run", "dev"]
