"use server"

import { db } from "@/lib/db/client"
import { apiKeySchema } from "@/lib/utils/validators"
import type { ApiKeyInput } from "@/lib/utils/validators"

export async function saveApiKey(data: ApiKeyInput & { userId: string }) {
  try {
    // Check database connection string
    if (!process.env.DATABASE_URL) {
      return {
        success: false,
        error: "DATABASE_URL не настроен. Проверьте файл .env",
      }
    }

    // Validate input
    const validated = apiKeySchema.parse(data)

    if (!validated.key || validated.key.trim().length === 0) {
      return {
        success: false,
        error: "API ключ не может быть пустым",
      }
    }

    // Upsert API key
    const apiKey = await db.apiKey.upsert({
      where: { userId: data.userId },
      update: {
        key: validated.key.trim(),
        updatedAt: new Date(),
      },
      create: {
        key: validated.key.trim(),
        userId: data.userId,
      },
    })

    return { success: true, apiKey }
  } catch (error: any) {
    console.error("Save API key error:", error)
    
    // Handle Zod validation errors
    if (error?.issues && Array.isArray(error.issues)) {
      const firstError = error.issues[0]
      return {
        success: false,
        error: firstError.message || "Ошибка валидации API ключа",
      }
    }

    // Handle Prisma initialization errors (database connection string issues)
    if (error?.name === "PrismaClientInitializationError" || error?.code === "P1001") {
      const errorMessage = error?.message || ""
      if (errorMessage.includes("invalid port number") || errorMessage.includes("Error parsing connection string")) {
        return {
          success: false,
          error: "Неверный формат DATABASE_URL. Проверьте строку подключения в файле .env. Убедитесь, что порт указан правильно (например, :5432) и специальные символы в пароле экранированы.",
        }
      }
      return {
        success: false,
        error: "Не удалось подключиться к базе данных. Проверьте настройки DATABASE_URL в файле .env",
      }
    }

    // Handle Prisma unique constraint errors
    if (error?.code === "P2002") {
      return {
        success: false,
        error: "API ключ с таким значением уже существует",
      }
    }

    // Generic error
    return {
      success: false,
      error: error?.message || "Не удалось сохранить API ключ. Попробуйте еще раз.",
    }
  }
}

export async function getApiKey(userId: string) {
  try {
    // Check database connection string
    if (!process.env.DATABASE_URL) {
      return {
        success: false,
        error: "DATABASE_URL не настроен. Проверьте файл .env",
        apiKey: null,
      }
    }

    const apiKey = await db.apiKey.findUnique({
      where: { userId },
    })

    return { success: true, apiKey }
  } catch (error: any) {
    console.error("Get API key error:", error)
    
    // Handle Prisma initialization errors (database connection string issues)
    if (error?.name === "PrismaClientInitializationError" || error?.code === "P1001") {
      const errorMessage = error?.message || ""
      if (errorMessage.includes("invalid port number") || errorMessage.includes("Error parsing connection string")) {
        return {
          success: false,
          error: "Неверный формат DATABASE_URL. Проверьте строку подключения в файле .env. Убедитесь, что порт указан правильно (например, :5432) и специальные символы в пароле экранированы.",
          apiKey: null,
        }
      }
      return {
        success: false,
        error: "Не удалось подключиться к базе данных. Проверьте настройки DATABASE_URL в файле .env",
        apiKey: null,
      }
    }

    return {
      success: false,
      error: error?.message || "Не удалось получить API ключ",
      apiKey: null,
    }
  }
}
