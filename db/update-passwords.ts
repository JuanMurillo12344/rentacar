import { config } from "dotenv"
import { resolve } from "path"

// Cargar variables de entorno desde .env.local
config({ path: resolve(process.cwd(), ".env.local") })

import { db } from "./index"
import { users } from "./schema"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"

/**
 * Script para actualizar las contraseñas a formato hasheado
 */

async function updatePasswords() {
  console.log("🔐 Actualizando contraseñas a formato hasheado...")

  try {
    // Obtener todos los usuarios
    const allUsers = await db.select().from(users)

    console.log(`📊 Encontrados ${allUsers.length} usuarios`)

    for (const user of allUsers) {
      // Verificar si la contraseña ya está hasheada (bcrypt hashes comienzan con $2a$ o $2b$)
      if (user.password.startsWith("$2a$") || user.password.startsWith("$2b$")) {
        console.log(`✓ Usuario "${user.username}" ya tiene contraseña hasheada`)
        continue
      }

      // Hashear la contraseña plana
      console.log(`🔄 Hasheando contraseña para usuario "${user.username}"...`)
      const hashedPassword = await bcrypt.hash(user.password, 10)

      // Actualizar en la base de datos
      await db
        .update(users)
        .set({ password: hashedPassword })
        .where(eq(users.id, user.id))

      console.log(`✅ Contraseña actualizada para "${user.username}"`)
    }

    console.log("\n🎉 ¡Proceso completado!")
    console.log("\n📝 Credenciales disponibles:")
    for (const user of allUsers) {
      console.log(`   - Usuario: ${user.username} (${user.role})`)
    }
    
    process.exit(0)
  } catch (error) {
    console.error("❌ Error actualizando contraseñas:", error)
    process.exit(1)
  }
}

updatePasswords()
