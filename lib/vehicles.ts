import { db } from "@/db"
import { vehicles } from "@/db/schema"
import { eq } from "drizzle-orm"
import { Vehicle } from "./entities"

// Re-exportar tipo Vehicle para uso en otros módulos
export type { Vehicle }

/**
 * Obtener todos los vehículos
 */
export async function getVehicles(): Promise<Vehicle[]> {
  try {
    const result = await db
      .select({
        id: vehicles.id,
        name: vehicles.name,
        category: vehicles.category,
        description: vehicles.description,
        year: vehicles.year,
        color: vehicles.color,
        price: vehicles.price,
        passengers: vehicles.passengers,
        luggage: vehicles.luggage,
        transmission: vehicles.transmission,
        fuel: vehicles.fuel,
        doors: vehicles.doors,
        features: vehicles.features,
        image: vehicles.image,
        available: vehicles.available,
        mileage: vehicles.mileage,
        licensePlate: vehicles.licensePlate,
        createdAt: vehicles.createdAt,
        updatedAt: vehicles.updatedAt,
      })
      .from(vehicles)

    return result.map((v) => ({
      ...v,
      price: Number(v.price),
    })) as Vehicle[]
  } catch (error) {
    console.error("Error obteniendo vehículos:", error)
    return []
  }
}

/**
 * Obtener vehículo por ID
 */
export async function getVehicleById(id: number): Promise<Vehicle | null> {
  try {
    const result = await db
      .select({
        id: vehicles.id,
        name: vehicles.name,
        category: vehicles.category,
        description: vehicles.description,
        year: vehicles.year,
        color: vehicles.color,
        price: vehicles.price,
        passengers: vehicles.passengers,
        luggage: vehicles.luggage,
        transmission: vehicles.transmission,
        fuel: vehicles.fuel,
        doors: vehicles.doors,
        features: vehicles.features,
        image: vehicles.image,
        available: vehicles.available,
        mileage: vehicles.mileage,
        licensePlate: vehicles.licensePlate,
        createdAt: vehicles.createdAt,
        updatedAt: vehicles.updatedAt,
      })
      .from(vehicles)
      .where(eq(vehicles.id, id))
      .limit(1)

    if (result.length === 0) return null

    return {
      ...result[0],
      price: Number(result[0].price),
    } as Vehicle
  } catch (error) {
    console.error("Error obteniendo vehículo:", error)
    return null
  }
}

/**
 * Obtener vehículos disponibles
 */
export async function getAvailableVehicles(): Promise<Vehicle[]> {
  try {
    const result = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.available, true))

    return result.map((v) => ({
      ...v,
      price: Number(v.price),
    })) as Vehicle[]
  } catch (error) {
    console.error("Error obteniendo vehículos disponibles:", error)
    return []
  }
}

/**
 * Crear nuevo vehículo
 */
export async function addVehicle(
  vehicle: Omit<Vehicle, "id" | "createdAt" | "updatedAt">
): Promise<Vehicle | null> {
  try {
    const result = await db
      .insert(vehicles)
      .values({
        name: vehicle.name,
        category: vehicle.category,
        description: vehicle.description,
        year: vehicle.year,
        color: vehicle.color,
        price: vehicle.price.toString(),
        passengers: vehicle.passengers,
        luggage: vehicle.luggage,
        transmission: vehicle.transmission,
        fuel: vehicle.fuel,
        doors: vehicle.doors,
        features: vehicle.features,
        image: vehicle.image,
        available: vehicle.available,
        mileage: vehicle.mileage,
        licensePlate: vehicle.licensePlate,
      })
      .returning()

    if (result.length === 0) return null

    return {
      ...result[0],
      price: Number(result[0].price),
    } as Vehicle
  } catch (error) {
    console.error("Error creando vehículo:", error)
    return null
  }
}

/**
 * Actualizar vehículo
 */
export async function updateVehicle(
  id: number,
  updates: Partial<Omit<Vehicle, "id" | "createdAt" | "updatedAt">>
): Promise<Vehicle | null> {
  try {
    const updateData: any = {
      ...updates,
      updatedAt: new Date(),
    }

    if (updates.price !== undefined) {
      updateData.price = updates.price.toString()
    }

    const result = await db
      .update(vehicles)
      .set(updateData)
      .where(eq(vehicles.id, id))
      .returning()

    if (result.length === 0) return null

    return {
      ...result[0],
      price: Number(result[0].price),
    } as Vehicle
  } catch (error) {
    console.error("Error actualizando vehículo:", error)
    return null
  }
}

/**
 * Eliminar vehículo
 */
export async function deleteVehicle(id: number): Promise<boolean> {
  try {
    await db.delete(vehicles).where(eq(vehicles.id, id))
    return true
  } catch (error) {
    console.error("Error eliminando vehículo:", error)
    return false
  }
}
