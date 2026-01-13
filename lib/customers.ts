"use server"

import { db } from "@/db"
import { customers } from "@/db/schema"
import { eq } from "drizzle-orm"
import type { Customer } from "@/lib/entities"

/**
 * Obtener todos los clientes
 */
export async function getCustomers(): Promise<Customer[]> {
  try {
    const result = await db.select().from(customers)
    return result.map((c) => ({
      ...c,
      licenseExpiry: new Date(c.licenseExpiry),
      birthDate: new Date(c.birthDate),
      createdAt: new Date(c.createdAt),
      updatedAt: new Date(c.updatedAt),
    }))
  } catch (error) {
    console.error("Error obteniendo clientes:", error)
    return []
  }
}

/**
 * Obtener cliente por ID
 */
export async function getCustomerById(id: number): Promise<Customer | null> {
  try {
    const result = await db.select().from(customers).where(eq(customers.id, id))
    if (result.length === 0) return null
    
    return {
      ...result[0],
      licenseExpiry: new Date(result[0].licenseExpiry),
      birthDate: new Date(result[0].birthDate),
      createdAt: new Date(result[0].createdAt),
      updatedAt: new Date(result[0].updatedAt),
    }
  } catch (error) {
    console.error(`Error obteniendo cliente ${id}:`, error)
    return null
  }
}

/**
 * Obtener cliente por email
 */
export async function getCustomerByEmail(email: string): Promise<Customer | null> {
  try {
    const result = await db.select().from(customers).where(eq(customers.email, email))
    if (result.length === 0) return null
    
    return {
      ...result[0],
      licenseExpiry: new Date(result[0].licenseExpiry),
      birthDate: new Date(result[0].birthDate),
      createdAt: new Date(result[0].createdAt),
      updatedAt: new Date(result[0].updatedAt),
    }
  } catch (error) {
    console.error(`Error obteniendo cliente por email ${email}:`, error)
    return null
  }
}

/**
 * Crear o actualizar cliente
 */
export async function upsertCustomer(customer: {
  name: string
  email: string
  phone: string
  licenseNumber: string
  address?: string
}): Promise<Customer | null> {
  try {
    // Separar nombre y apellido
    const nameParts = customer.name.trim().split(" ")
    const firstName = nameParts[0] || ""
    const lastName = nameParts.slice(1).join(" ") || "N/A"
    
    // Buscar si ya existe
    const existing = await getCustomerByEmail(customer.email)
    
    if (existing) {
      // Actualizar solo los campos que tenemos
      const result = await db
        .update(customers)
        .set({
          firstName,
          lastName,
          phone: customer.phone,
          licenseNumber: customer.licenseNumber,
          address: customer.address || existing.address,
          updatedAt: new Date(),
        })
        .where(eq(customers.id, existing.id))
        .returning()
      
      return {
        ...result[0],
        licenseExpiry: new Date(result[0].licenseExpiry),
        birthDate: new Date(result[0].birthDate),
        createdAt: new Date(result[0].createdAt),
        updatedAt: new Date(result[0].updatedAt),
      }
    } else {
      // Crear nuevo cliente con valores por defecto
      const defaultDate = new Date("2030-12-31") // Fecha de expiración por defecto
      const defaultBirthDate = new Date("1990-01-01") // Fecha de nacimiento por defecto
      
      const result = await db
        .insert(customers)
        .values({
          firstName,
          lastName,
          email: customer.email,
          phone: customer.phone,
          licenseNumber: customer.licenseNumber,
          licenseExpiry: defaultDate.toISOString().split("T")[0],
          birthDate: defaultBirthDate.toISOString().split("T")[0],
          address: customer.address || "N/A",
          city: "N/A",
          zipCode: "N/A",
          country: "Ecuador",
        })
        .returning()
      
      return {
        ...result[0],
        licenseExpiry: new Date(result[0].licenseExpiry),
        birthDate: new Date(result[0].birthDate),
        createdAt: new Date(result[0].createdAt),
        updatedAt: new Date(result[0].updatedAt),
      }
    }
  } catch (error) {
    console.error("Error creando/actualizando cliente:", error)
    return null
  }
}

/**
 * Eliminar cliente
 */
export async function deleteCustomer(id: number): Promise<boolean> {
  try {
    await db.delete(customers).where(eq(customers.id, id))
    return true
  } catch (error) {
    console.error(`Error eliminando cliente ${id}:`, error)
    return false
  }
}
