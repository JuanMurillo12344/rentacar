import { NextRequest, NextResponse } from "next/server"
import { upsertCustomer } from "@/lib/customers"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const customer = await upsertCustomer(body)

    if (!customer) {
      return NextResponse.json({ error: "Error al crear cliente" }, { status: 500 })
    }

    return NextResponse.json(customer)
  } catch (error) {
    console.error("Error creando cliente:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
