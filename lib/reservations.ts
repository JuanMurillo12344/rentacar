import { db } from "@/db"
import { reservations } from "@/db/schema"
import { eq } from "drizzle-orm"
import { Reservation } from "./entities"

/**
 * Obtener todas las reservas
 */
export async function getReservations(): Promise<Reservation[]> {
  try {
    const result = await db
      .select({
        id: reservations.id,
        vehicleId: reservations.vehicleId,
        customerId: reservations.customerId,
        customerName: reservations.customerName,
        customerEmail: reservations.customerEmail,
        customerPhone: reservations.customerPhone,
        licenseNumber: reservations.licenseNumber,
        pickupDate: reservations.pickupDate,
        returnDate: reservations.returnDate,
        pickupTime: reservations.pickupTime,
        returnTime: reservations.returnTime,
        days: reservations.days,
        dailyPrice: reservations.dailyPrice,
        totalPrice: reservations.totalPrice,
        paymentMethod: reservations.paymentMethod,
        status: reservations.status,
        notes: reservations.notes,
        createdAt: reservations.createdAt,
        updatedAt: reservations.updatedAt,
      })
      .from(reservations)

    return result.map((r) => ({
      ...r,
      dailyPrice: Number(r.dailyPrice),
      totalPrice: Number(r.totalPrice),
      pickupDate: r.pickupDate,
      returnDate: r.returnDate,
    })) as Reservation[]
  } catch (error) {
    console.error("Error obteniendo reservas:", error)
    return []
  }
}

/**
 * Obtener reserva por ID
 */
export async function getReservationById(id: number): Promise<Reservation | null> {
  try {
    const result = await db
      .select()
      .from(reservations)
      .where(eq(reservations.id, id))
      .limit(1)

    if (result.length === 0) return null

    const reservation = result[0]
    return {
      ...reservation,
      dailyPrice: Number(reservation.dailyPrice),
      totalPrice: Number(reservation.totalPrice),
    } as Reservation
  } catch (error) {
    console.error("Error obteniendo reserva:", error)
    return null
  }
}

/**
 * Obtener reservas por vehículo
 */
export async function getReservationsByVehicle(vehicleId: number): Promise<Reservation[]> {
  try {
    const result = await db
      .select()
      .from(reservations)
      .where(eq(reservations.vehicleId, vehicleId))

    return result.map((r) => ({
      ...r,
      dailyPrice: Number(r.dailyPrice),
      totalPrice: Number(r.totalPrice),
    })) as Reservation[]
  } catch (error) {
    console.error("Error obteniendo reservas por vehículo:", error)
    return []
  }
}

/**
 * Crear nueva reserva
 */
export async function addReservation(
  reservation: Omit<Reservation, "id" | "createdAt" | "updatedAt">
): Promise<Reservation | null> {
  try {
    const result = await db
      .insert(reservations)
      .values({
        vehicleId: reservation.vehicleId,
        customerId: reservation.customerId,
        customerName: reservation.customerName,
        customerEmail: reservation.customerEmail,
        customerPhone: reservation.customerPhone,
        licenseNumber: reservation.licenseNumber,
        pickupDate: typeof reservation.pickupDate === "string" ? reservation.pickupDate : reservation.pickupDate.toISOString().split("T")[0],
        returnDate: typeof reservation.returnDate === "string" ? reservation.returnDate : reservation.returnDate.toISOString().split("T")[0],
        pickupTime: reservation.pickupTime,
        returnTime: reservation.returnTime,
        days: reservation.days,
        dailyPrice: reservation.dailyPrice.toString(),
        totalPrice: reservation.totalPrice.toString(),
        paymentMethod: reservation.paymentMethod,
        status: reservation.status,
        notes: reservation.notes,
      })
      .returning()

    if (result.length === 0) return null

    return {
      ...result[0],
      dailyPrice: Number(result[0].dailyPrice),
      totalPrice: Number(result[0].totalPrice),
    } as Reservation
  } catch (error) {
    console.error("Error creando reserva:", error)
    return null
  }
}

/**
 * Actualizar reserva
 */
export async function updateReservation(
  id: number,
  updates: Partial<Omit<Reservation, "id" | "createdAt" | "updatedAt">>
): Promise<Reservation | null> {
  try {
    const updateData: any = {
      ...updates,
      updatedAt: new Date(),
    }

    if (updates.dailyPrice !== undefined) {
      updateData.dailyPrice = updates.dailyPrice.toString()
    }
    if (updates.totalPrice !== undefined) {
      updateData.totalPrice = updates.totalPrice.toString()
    }
    if (updates.pickupDate !== undefined && typeof updates.pickupDate !== "string") {
      updateData.pickupDate = updates.pickupDate.toISOString().split("T")[0]
    }
    if (updates.returnDate !== undefined && typeof updates.returnDate !== "string") {
      updateData.returnDate = updates.returnDate.toISOString().split("T")[0]
    }

    const result = await db
      .update(reservations)
      .set(updateData)
      .where(eq(reservations.id, id))
      .returning()

    if (result.length === 0) return null

    return {
      ...result[0],
      dailyPrice: Number(result[0].dailyPrice),
      totalPrice: Number(result[0].totalPrice),
    } as Reservation
  } catch (error) {
    console.error("Error actualizando reserva:", error)
    return null
  }
}

/**
 * Eliminar reserva
 */
export async function deleteReservation(id: number): Promise<boolean> {
  try {
    await db.delete(reservations).where(eq(reservations.id, id))
    return true
  } catch (error) {
    console.error("Error eliminando reserva:", error)
    return false
  }
}
