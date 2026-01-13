import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { vehicles } from "@/db/schema"
import { eq } from "drizzle-orm"

/**
 * GET /api/vehicles
 * Obtener todos los vehículos disponibles
 */
export async function GET() {
  try {
    const allVehicles = await db.select().from(vehicles)
    return NextResponse.json(allVehicles)
  } catch (error) {
    console.error("Error fetching vehicles:", error)
    return NextResponse.json(
      { error: "Failed to fetch vehicles" },
      { status: 500 }
    )
  }
}

/**
 * POST /api/vehicles
 * Crear un nuevo vehículo (solo admin)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newVehicle = await db
      .insert(vehicles)
      .values({
        name: body.name,
        category: body.category,
        description: body.description,
        year: body.year,
        color: body.color,
        price: body.price,
        passengers: body.passengers,
        luggage: body.luggage,
        transmission: body.transmission,
        fuel: body.fuel,
        doors: body.doors,
        features: body.features,
        image: body.image,
        available: body.available ?? true,
        licensePlate: body.licensePlate,
      })
      .returning()

    return NextResponse.json(newVehicle, { status: 201 })
  } catch (error) {
    console.error("Error creating vehicle:", error)
    return NextResponse.json(
      { error: "Failed to create vehicle" },
      { status: 500 }
    )
  }
}
