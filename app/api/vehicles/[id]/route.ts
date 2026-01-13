import { NextRequest, NextResponse } from "next/server"
import { getVehicleById, updateVehicle, deleteVehicle } from "@/lib/vehicles"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    const vehicle = await getVehicleById(id)

    if (!vehicle) {
      return NextResponse.json({ error: "Vehículo no encontrado" }, { status: 404 })
    }

    return NextResponse.json(vehicle)
  } catch (error) {
    console.error("Error obteniendo vehículo:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    const body = await request.json()
    
    const vehicle = await updateVehicle(id, body)

    if (!vehicle) {
      return NextResponse.json({ error: "Error al actualizar vehículo" }, { status: 500 })
    }

    return NextResponse.json(vehicle)
  } catch (error) {
    console.error("Error actualizando vehículo:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    const success = await deleteVehicle(id)

    if (!success) {
      return NextResponse.json({ error: "Error al eliminar vehículo" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error eliminando vehículo:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
