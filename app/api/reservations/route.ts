import { NextRequest, NextResponse } from "next/server"
import { addReservation, getReservations } from "@/lib/reservations"

export async function GET() {
  try {
    const reservations = await getReservations()
    return NextResponse.json(reservations)
  } catch (error) {
    console.error("Error obteniendo reservas:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const reservation = await addReservation(body)

    if (!reservation) {
      return NextResponse.json({ error: "Error al crear reserva" }, { status: 500 })
    }

    return NextResponse.json(reservation)
  } catch (error) {
    console.error("Error creando reserva:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
