# Grok Video Generator

Профессиональное приложение для генерации видео с использованием Grok Image-to-Video API.

## Технологический стек

- **Next.js 15** (App Router)
- **React 19** с Server Components
- **TypeScript** (strict mode)
- **Tailwind CSS** для стилизации
- **shadcn/ui** для UI компонентов
- **Prisma** + **Supabase (PostgreSQL)** для базы данных
- **NextAuth.js** для аутентификации
- **Vercel Blob** для хранения изображений
- **TanStack Query** для управления состоянием
- **Zustand** для клиентского состояния
- **MCP** (Model Context Protocol) для расширения AI-возможностей
- **Supabase MCP** для работы с базой данных через MCP

## Установка

1. Клонируйте репозиторий
2. Установите зависимости:
```bash
npm install
```

3. Настройте переменные окружения (см. `SUPABASE_SETUP.md`):
   - Supabase URL и ключи
   - DATABASE_URL с подключением к Supabase
   - GROK_API_KEY для генерации видео

4. Инициализируйте базу данных:
```bash
npx prisma generate
npx prisma db push
```

**Примечание**: Таблицы уже созданы в Supabase через MCP. Если нужно пересоздать, используйте Supabase Dashboard или MCP инструменты.

5. Запустите dev сервер:
```bash
npm run dev
```

## Структура проекта

```
grok-video-generator/
├── app/                    # Next.js App Router
├── components/             # React компоненты
├── lib/                    # Утилиты и библиотеки
│   ├── db/                # Prisma и Supabase клиенты
│   └── mcp/               # MCP сервер и клиент
├── prisma/                 # Prisma схема
└── public/                 # Статические файлы
```

## Supabase интеграция

Проект использует Supabase как основную базу данных через MCP. Подробная инструкция по настройке в файле `SUPABASE_SETUP.md`.

### Доступные MCP инструменты для Supabase:

- `query_supabase` - Запрос данных из таблицы
- `insert_supabase` - Вставка данных
- `update_supabase` - Обновление данных
- `delete_supabase` - Удаление данных

## Использование

1. **Настройка API ключа**: Перейдите на страницу "Настройки" и добавьте ваш API ключ от Kie.ai

2. **Создание видео**:
   - Перейдите на страницу "Создать"
   - Загрузите изображение (JPG, PNG, WEBP, макс. 10MB)
   - Выберите задачу или создайте кастомный промпт
   - Выберите настройки (aspect ratio, mode)
   - Нажмите "Создать видео"

3. **Просмотр галереи**: Все созданные видео отображаются на главной странице

## MCP Сервер

MCP сервер настроен для интеграции с AI ассистентами. Конфигурация находится в `.mcp.json`.

Для запуска MCP сервера отдельно:
```bash
node lib/mcp/server/index.js
```

## Лицензия

MIT
