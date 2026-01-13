import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { User } from "./entities"
import bcrypt from "bcryptjs"

// Sistema de autenticación para Rentacar La Aurora

/**
 * Hashear contraseña
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

/**
 * Verificar contraseña
 */
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

/**
 * Convertir null a undefined para compatibilidad con User
 */
function toUser(dbUser: {
  id: number
  username: string
  role: "admin" | "customer"
  name: string
  email: string | null
  phone: string | null
}): User {
  return {
    id: dbUser.id,
    username: dbUser.username,
    role: dbUser.role,
    name: dbUser.name,
    email: dbUser.email ?? undefined,
    phone: dbUser.phone ?? undefined,
  }
}

/**
 * Autenticar usuario con username y password
 */
export async function login(username: string, password: string): Promise<User | null> {
  try {
    const result = await db
      .select({
        id: users.id,
        username: users.username,
        password: users.password,
        role: users.role,
        name: users.name,
        email: users.email,
        phone: users.phone,
      })
      .from(users)
      .where(eq(users.username, username))
      .limit(1)

    if (result.length === 0) {
      return null
    }

    const user = result[0]

    // Verificar contraseña con bcrypt
    const isValidPassword = await verifyPassword(password, user.password)
    if (!isValidPassword) {
      return null
    }

    // Retornar usuario sin la contraseña
    const { password: _, ...userWithoutPassword } = user
    return toUser(userWithoutPassword)
  } catch (error) {
    console.error("Error en login:", error)
    return null
  }
}

/**
 * Obtener usuario por ID
 */
export async function getUserById(id: number): Promise<User | null> {
  try {
    const result = await db
      .select({
        id: users.id,
        username: users.username,
        role: users.role,
        name: users.name,
        email: users.email,
        phone: users.phone,
      })
      .from(users)
      .where(eq(users.id, id))
      .limit(1)

    return result.length > 0 ? toUser(result[0]) : null
  } catch (error) {
    console.error("Error obteniendo usuario:", error)
    return null
  }
}

/**
 * Obtener todos los usuarios
 */
export async function getAllUsers(): Promise<User[]> {
  try {
    const result = await db
      .select({
        id: users.id,
        username: users.username,
        role: users.role,
        name: users.name,
        email: users.email,
        phone: users.phone,
      })
      .from(users)

    return result.map(toUser)
  } catch (error) {
    console.error("Error obteniendo usuarios:", error)
    return []
  }
}

/**
 * Crear nuevo usuario
 */
export async function createUser(
  username: string,
  password: string,
  role: "admin" | "customer",
  name: string,
  email?: string,
  phone?: string
): Promise<User | null> {
  try {
    // Hashear contraseña antes de guardar
    const hashedPassword = await hashPassword(password)
    
    const result = await db
      .insert(users)
      .values({
        username,
        password: hashedPassword,
        role,
        name,
        email,
        phone,
      })
      .returning({
        id: users.id,
        username: users.username,
        role: users.role,
        name: users.name,
        email: users.email,
        phone: users.phone,
      })

    return result.length > 0 ? toUser(result[0]) : null
  } catch (error) {
    console.error("Error creando usuario:", error)
    return null
  }
}

/**
 * Actualizar usuario
 */
export async function updateUser(
  id: number,
  updates: {
    name?: string
    email?: string
    phone?: string
    password?: string
  }
): Promise<User | null> {
  try {
    // Si se está actualizando la contraseña, hashearla
    const updateData: any = { ...updates, updatedAt: new Date() }
    if (updates.password) {
      updateData.password = await hashPassword(updates.password)
    }
    
    const result = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, id))
      .returning({
        id: users.id,
        username: users.username,
        role: users.role,
        name: users.name,
        email: users.email,
        phone: users.phone,
      })

    return result.length > 0 ? toUser(result[0]) : null
  } catch (error) {
    console.error("Error actualizando usuario:", error)
    return null
  }
}

/**
 * Eliminar usuario
 */
export async function deleteUser(id: number): Promise<boolean> {
  try {
    await db.delete(users).where(eq(users.id, id))
    return true
  } catch (error) {
    console.error("Error eliminando usuario:", error)
    return false
  }
}

// NOTA: Las funciones de cliente (logout, getCurrentUser, isAdmin, isAuthenticated, etc.) 
// están en lib/auth-client.ts para evitar importar código de servidor en el cliente
