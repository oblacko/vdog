# Настройка Supabase для Grok Video Generator

## Подключение Supabase через MCP

Проект настроен для работы с Supabase как основной базой данных через Model Context Protocol (MCP).

## Шаги настройки

### 1. Получение данных подключения Supabase

1. Перейдите в ваш проект Supabase: https://supabase.com/dashboard
2. Откройте Settings → Database
3. Найдите следующие значения:
   - **Connection string** (URI) - для `DATABASE_URL`
   - **Direct connection** - для `DIRECT_URL`
   - **Project URL** - для `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** - для `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** - для `SUPABASE_SERVICE_ROLE_KEY`

### 2. Настройка переменных окружения

Обновите ваш `.env` файл:

```env
# Supabase Database Connection
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@hnnzfaaqxtankmmfabtt.supabase.co:5432/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres:[YOUR-PASSWORD]@hnnzfaaqxtankmmfabtt.supabase.co:5432/postgres"

# Supabase API
NEXT_PUBLIC_SUPABASE_URL="https://hnnzfaaqxtankmmfabtt.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhubnpmYWFxeHRhbmttbWZhYnR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1MTA3MjQsImV4cCI6MjA4NDA4NjcyNH0.XeVkF6yC2IhEuZZcUjNhuLaxL_tSraEcOrTYW9DDzs0"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
SUPABASE_URL="https://hnnzfaaqxtankmmfabtt.supabase.co"
SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhubnpmYWFxeHRhbmttbWZhYnR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1MTA3MjQsImV4cCI6MjA4NDA4NjcyNH0.XeVkF6yC2IhEuZZcUjNhuLaxL_tSraEcOrTYW9DDzs0"
```

**Важно**: 
- Замените `[YOUR-PASSWORD]` на ваш пароль базы данных из Supabase Dashboard (Settings → Database)
- Получите `SUPABASE_SERVICE_ROLE_KEY` из Settings → API → service_role key (секретный ключ!)
- Anon ключи уже заполнены для вашего проекта

### 3. Установка зависимостей

```bash
npm install @supabase/supabase-js
```

### 4. Применение миграций

Таблицы уже созданы через MCP Supabase. Если нужно применить миграции вручную:

```bash
npx prisma generate
npx prisma db push
```

Или используйте Supabase MCP инструменты для выполнения SQL.

### 5. Проверка подключения

Проверьте, что таблицы созданы:

```bash
npx prisma studio
```

Или используйте Supabase Dashboard → Table Editor.

## Использование Supabase MCP инструментов

Проект включает следующие MCP инструменты для работы с Supabase:

### Доступные инструменты:

1. **query_supabase** - Запрос данных из таблицы
2. **insert_supabase** - Вставка данных
3. **update_supabase** - Обновление данных
4. **delete_supabase** - Удаление данных

### Пример использования через MCP:

```typescript
import { callMCPTool } from '@/lib/mcp/client'

// Запрос видео
const result = await callMCPTool('query_supabase', {
  table: 'Video',
  select: '*',
  filter: { status: 'COMPLETED' },
  limit: 10,
  orderBy: { column: 'createdAt', ascending: false }
})

// Вставка нового видео
const newVideo = await callMCPTool('insert_supabase', {
  table: 'Video',
  data: {
    id: 'video-123',
    imageUrl: 'https://...',
    prompt: 'A beautiful scene',
    // ... другие поля
  }
})
```

## Row Level Security (RLS)

В Supabase включен Row Level Security для таблиц `Video` и `ApiKey`. 

Политики безопасности:
- Пользователи могут видеть только свои видео
- Пользователи могут создавать/обновлять/удалять только свои записи
- Для работы без аутентификации используйте `supabaseAdmin` клиент

## Интеграция с Prisma

Проект использует Prisma для типизации и удобной работы с данными, но также поддерживает прямые запросы через Supabase клиент для случаев, когда нужны специфичные функции Supabase.

## Troubleshooting

### Ошибка подключения
- Проверьте правильность `DATABASE_URL`
- Убедитесь, что пароль базы данных правильный
- Проверьте, что IP адрес не заблокирован в Supabase Dashboard

### Ошибки RLS
- Для серверных операций используйте `supabaseAdmin` клиент
- Для клиентских операций используйте `getSupabaseClient()` с токеном пользователя

### Миграции не применяются
- Используйте `npx prisma db push` для применения схемы
- Или используйте Supabase MCP `apply_migration` инструмент
