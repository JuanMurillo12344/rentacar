"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Phone, Mail, Home, Calendar, Car } from "lucide-react"
import { fetchReservationById, fetchVehicleById } from "@/lib/api-client"
import { Separator } from "@/components/ui/separator"
import type { Reservation, Vehicle } from "@/lib/entities"

export default function ConfirmacionPage() {
  const [reservation, setReservation] = useState<Reservation | null>(null)
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadReservation = async () => {
      const lastReservationId = sessionStorage.getItem("lastReservationId")
      if (lastReservationId) {
        const reservationData = await fetchReservationById(Number.parseInt(lastReservationId))
        setReservation(reservationData)
        
        if (reservationData) {
          const vehicleData = await fetchVehicleById(reservationData.vehicleId)
          setVehicle(vehicleData)
        }
      }
      setLoading(false)
    }
    loadReservation()
  }, [])

  if (loading || !reservation) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">Cargando confirmación...</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  const paymentMethodText =
    {
      efectivo: "Efectivo",
      transferencia: "Transferencia Bancaria",
      tarjeta: "Tarjeta/PayPal",
    }[reservation.paymentMethod] || reservation.paymentMethod

  // Formatear fechas
  const pickupDate = typeof reservation.pickupDate === "string" 
    ? new Date(reservation.pickupDate) 
    : reservation.pickupDate
  const returnDate = typeof reservation.returnDate === "string" 
    ? new Date(reservation.returnDate) 
    : reservation.returnDate

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardContent className="p-12 space-y-8">
              {/* Success Icon */}
              <div className="flex justify-center">
                <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-success" aria-hidden="true" />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-4 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-balance">¡Reserva Confirmada!</h1>
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Tu reserva ha sido procesada exitosamente. Recibirás un correo electrónico con todos los detalles.
                </p>
              </div>

              <div className="p-6 bg-muted/50 rounded-lg space-y-4">
                <p className="font-semibold text-center">Detalles de la Reserva</p>
                <Separator />

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Car className="h-5 w-5 text-primary mt-0.5" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Vehículo</p>
                      <p className="text-sm text-muted-foreground">{vehicle?.name || "Cargando..."}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Fechas</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(pickupDate)} - {formatDate(returnDate)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {reservation.days} {reservation.days === 1 ? "día" : "días"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Método de Pago</p>
                      <p className="text-sm text-muted-foreground">{paymentMethodText}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl font-bold text-primary">${reservation.totalPrice}</span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-6 bg-muted/50 rounded-lg space-y-4">
                <p className="font-semibold text-center">Información de Contacto</p>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground text-center">Diego Gualtero</p>
                  <a
                    href="tel:+593967781785"
                    className="text-sm text-primary hover:underline flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    +593 96 778 1785
                  </a>
                  <a
                    href="mailto:diego.gualtero@retacarlaaurora.com"
                    className="text-sm text-primary hover:underline flex items-center justify-center gap-2"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    diego.gualtero@retacarlaaurora.com
                  </a>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed text-center">
                  Si tienes alguna pregunta, no dudes en contactarnos. Estamos disponibles 24/7 para ayudarte.
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild>
                  <Link href="/">
                    <Home className="mr-2 h-4 w-4" aria-hidden="true" />
                    Volver al Inicio
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/flota">Ver Más Vehículos</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
