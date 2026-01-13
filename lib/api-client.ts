import type { Vehicle, Reservation, Customer } from "./entities"

/**
 * Cliente API para llamadas desde el navegador
 * Estas funciones llaman a las API routes en lugar de acceder directamente a la DB
 */

// ==================== CUSTOMERS ====================

export async function createCustomer(customer: {
  name: string
  email: string
  phone: string
  licenseNumber: string
  address?: string
}): Promise<Customer | null> {
  try {
    const response = await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(customer),
    })
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error("Error creating customer:", error)
    return null
  }
}

// ==================== VEHÍCULOS ====================

export async function fetchVehicles(): Promise<Vehicle[]> {
  try {
    const response = await fetch("/api/vehicles")
    if (!response.ok) throw new Error("Error al cargar vehículos")
    return await response.json()
  } catch (error) {
    console.error("Error fetching vehicles:", error)
    return []
  }
}

export async function fetchVehicleById(id: number): Promise<Vehicle | null> {
  try {
    const response = await fetch(`/api/vehicles/${id}`)
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error("Error fetching vehicle:", error)
    return null
  }
}

export async function createVehicle(vehicle: any): Promise<Vehicle | null> {
  try {
    const response = await fetch("/api/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vehicle),
    })
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error("Error creating vehicle:", error)
    return null
  }
}

export async function updateVehicleAPI(id: number, vehicle: any): Promise<Vehicle | null> {
  try {
    const response = await fetch(`/api/vehicles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vehicle),
    })
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error("Error updating vehicle:", error)
    return null
  }
}

export async function deleteVehicleAPI(id: number): Promise<boolean> {
  try {
    const response = await fetch(`/api/vehicles/${id}`, {
      method: "DELETE",
    })
    return response.ok
  } catch (error) {
    console.error("Error deleting vehicle:", error)
    return false
  }
}

// ==================== RESERVAS ====================

export async function createReservation(reservation: any): Promise<Reservation | null> {
  try {
    const response = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation),
    })
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error("Error creating reservation:", error)
    return null
  }
}

export async function fetchReservationById(id: number): Promise<Reservation | null> {
  try {
    const response = await fetch(`/api/reservations/${id}`)
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error("Error fetching reservation:", error)
    return null
  }
}
