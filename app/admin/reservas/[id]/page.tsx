"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Calendar, Car, User, Phone, Mail, CreditCard, Clock } from "lucide-react"
import { ProtectedRoute } from "@/components/protected-route"
import { fetchReservationById, fetchVehicleById } from "@/lib/api-client"
import type { Reservation, Vehicle } from "@/lib/entities"

function VerReservaContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [reservation, setReservation] = useState<Reservation | null>(null)
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      const reservationData = await fetchReservationById(Number.parseInt(resolvedParams.id))
      if (reservationData) {
        setReservation(reservationData)
        const vehicleData = await fetchVehicleById(reservationData.vehicleId)
        setVehicle(vehicleData)
      }
      setLoading(false)
    }
    loadData()
  }, [resolvedParams.id])

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <p className="text-center text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!reservation) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <p className="text-center text-muted-foreground">Reserva no encontrada</p>
        </div>
      </div>
    )
  }

  const statusColors: Record<string, string> = {
    pending: "secondary",
    confirmed: "default",
    completed: "outline",
    cancelled: "destructive",
  }

  const statusLabels: Record<string, string> = {
    pending: "Pendiente",
    confirmed: "Confirmada",
    completed: "Completada",
    cancelled: "Cancelada",
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" className="mb-6" asChild>
            <Link href="/admin/reservas">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Volver a Reservas
            </Link>
          </Button>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Reserva #{reservation.id}</h1>
                <p className="text-muted-foreground">Detalles completos de la reserva</p>
              </div>
              <Badge variant={statusColors[reservation.status] as any}>
                {statusLabels[reservation.status]}
              </Badge>
            </div>

            {/* Información del Cliente */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Información del Cliente
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Nombre</p>
                    <p className="font-medium">{reservation.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Licencia</p>
                    <p className="font-medium">{reservation.licenseNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href={`mailto:${reservation.customerEmail}`} className="font-medium text-primary hover:underline">
                      {reservation.customerEmail}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <a href={`tel:${reservation.customerPhone}`} className="font-medium text-primary hover:underline">
                      {reservation.customerPhone}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Información del Vehículo */}
            {vehicle && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="h-5 w-5" />
                    Vehículo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-32 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <p className="font-semibold text-lg">{vehicle.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {vehicle.year} • {vehicle.category.toUpperCase()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Fechas y Horarios */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Fechas y Horarios
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Fecha de Recogida</p>
                    <p className="font-medium">{new Date(reservation.pickupDate).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="h-4 w-4" />
                      {reservation.pickupTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Fecha de Devolución</p>
                    <p className="font-medium">{new Date(reservation.returnDate).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="h-4 w-4" />
                      {reservation.returnTime}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <p className="text-muted-foreground">Duración</p>
                  <p className="font-semibold">{reservation.days} días</p>
                </div>
              </CardContent>
            </Card>

            {/* Información de Pago */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Información de Pago
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <p className="text-muted-foreground">Precio por día</p>
                    <p className="font-medium">${reservation.dailyPrice}</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-muted-foreground">Número de días</p>
                    <p className="font-medium">{reservation.days}</p>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <p className="font-semibold">Total</p>
                    <p className="font-bold text-primary">${reservation.totalPrice}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground">Método de Pago</p>
                  <p className="font-medium capitalize">{reservation.paymentMethod}</p>
                </div>
              </CardContent>
            </Card>

            {/* Notas */}
            {reservation.notes && (
              <Card>
                <CardHeader>
                  <CardTitle>Notas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{reservation.notes}</p>
                </CardContent>
              </Card>
            )}

            {/* Botón Editar */}
            <div className="flex gap-4">
              <Button asChild className="flex-1">
                <Link href={`/admin/reservas/${reservation.id}/editar`}>
                  Editar Reserva
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VerReservaPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <ProtectedRoute requireAdmin={true}>
      <VerReservaContent params={params} />
    </ProtectedRoute>
  )
}
