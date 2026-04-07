# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json ./
COPY . .

# Устанавливаем зависимости и собираем проект
RUN npm ci
RUN npm run build

# Production stage
FROM node:20-alpine AS production
WORKDIR /app

# Копируем только необходимые файлы
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/build ./build
COPY --from=builder /app/node_modules ./node_modules

# Открываем порт
EXPOSE 3000

# Запускаем приложение
CMD ["npm", "run", "preview"]