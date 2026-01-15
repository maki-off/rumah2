# Rumah Global

Веб-приложение для логистической компании Rumah Global.

## Документация

- [Инструкция по работе с API чата с оператором](./CHAT_API_DOCS.md) - подробная документация по интеграции чата с бэкендом и AmoCRM

## Установка

```bash
npm install
```

## Разработка

```bash
npm run dev
```

## Сборка

```bash
npm run build
```

## Переменные окружения

Создайте файл `.env` в корне проекта:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Для production замените на ваш домен.
