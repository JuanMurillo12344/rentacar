import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schema"

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL
  
  if (!url) {
    throw new Error(
      "DATABASE_URL environment variable is not set. " +
      "Make sure you have a .env.local file with DATABASE_URL defined."
    )
  }
  
  return url
}

// Crear cliente de postgres solo cuando se acceda
let clientInstance: postgres.Sql | null = null
let dbInstance: ReturnType<typeof drizzle> | null = null

export function getDb() {
  if (!dbInstance) {
    const url = getDatabaseUrl()
    clientInstance = postgres(url, {
      // Neon específico: no mantener conexión abierta en serverless
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
    })
    dbInstance = drizzle(clientInstance, { schema })
  }
  return dbInstance
}

// Export default para compatibilidad
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(target, prop) {
    const dbInstance = getDb()
    return (dbInstance as any)[prop]
  }
})

// Exportar client para cierre correcto en caso de ser necesario
export function getClient() {
  if (!clientInstance) {
    getDb() // Inicializar si no existe
  }
  return clientInstance
}
