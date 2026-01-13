import { NextRequest, NextResponse } from "next/server"
import { getReservationById, updateReservation } from "@/lib/reservations"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    const reservation = await getReservationById(id)

    if (!reservation) {
      return NextResponse.json({ error: "Reserva no encontrada" }, { status: 404 })
    }

    return NextResponse.json(reservation)
  } catch (error) {
    console.error("Error obteniendo reserva:", error)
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

    const updated = await updateReservation(id, body)

    if (!updated) {
      return NextResponse.json({ error: "Error al actualizar reserva" }, { status: 500 })
    }

    return NextResponse.json(updated)
  } catch (error) {
    console.error("Error actualizando reserva:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
