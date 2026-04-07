# Настройка собственного Peer сервера

Для улучшения производительности и надежности вы можете запустить собственный PeerJS сервер.

## Вариант 1: Локальный сервер

### Установка PeerJS сервера

```bash
npm install -g peer
```

### Запуск сервера

```bash
peerjs --port 9000 --key peerjs --path /peerjs
```

### Конфигурация

В файле `src/lib/config/peerConfig.ts` раскомментируйте строку:

```typescript
return localPeerConfig;
```

## Вариант 2: Docker

### Запуск через Docker

```bash
docker run -p 9000:9000 -d peerjs/peerjs-server
```

### Docker Compose

Добавьте в `docker-compose.yml`:

```yaml
peer-server:
  image: peerjs/peerjs-server
  ports:
    - "9000:9000"
  environment:
    - PORT=9000
    - KEY=peerjs
```

## Вариант 3: Развертывание в облаке

### Heroku

```bash
heroku create your-peer-server
heroku config:set KEY=your-secret-key
git push heroku main
```

### Railway

1. Создайте новый проект на Railway
2. Подключите репозиторий с PeerJS сервером
3. Установите переменные окружения:
   - `PORT`: 443
   - `KEY`: ваш-секретный-ключ

## Безопасность

- Используйте HTTPS в продакшене
- Настройте CORS для вашего домена
- Используйте секретный ключ для аутентификации

## Мониторинг

PeerJS сервер предоставляет статус по адресу:
```
http://localhost:9000/peerjs/status
```

## Проблемы с NAT

Если у вас проблемы с подключением через NAT, убедитесь что:

1. Порты открыты в файрволе
2. Настроена переадресация портов на роутере
3. Используются публичные STUN серверы

## Производительность

Для высоконагруженных приложений рассмотрите:

- Кластеризацию серверов
- Балансировку нагрузки
- Кеширование соединений

## Отладка

Включите debug режим в конфигурации:

```typescript
debug: 3 // 0-3, где 3 - максимальная детализация
```