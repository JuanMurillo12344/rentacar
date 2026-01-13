"use client"

import type React from "react"
import { use, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save } from "lucide-react"
import { ProtectedRoute } from "@/components/protected-route"
import { useToast } from "@/hooks/use-toast"

function EditarReservaContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    licenseNumber: "",
    pickupDate: "",
    returnDate: "",
    pickupTime: "",
    returnTime: "",
    status: "",
    notes: "",
  })

  const [reservationData, setReservationData] = useState({
    days: 0,
    totalPrice: 0,
    dailyPrice: 0,
  })

  useEffect(() => {
    const loadReservation = async () => {
      const response = await fetch(`/api/reservations/${resolvedParams.id}`)
      if (response.ok) {
        const data = await response.json()
        setFormData({
          customerName: data.customerName,
          customerEmail: data.customerEmail,
          customerPhone: data.customerPhone,
          licenseNumber: data.licenseNumber,
          pickupDate: typeof data.pickupDate === "string" ? data.pickupDate : new Date(data.pickupDate).toISOString().split("T")[0],
          returnDate: typeof data.returnDate === "string" ? data.returnDate : new Date(data.returnDate).toISOString().split("T")[0],
          pickupTime: data.pickupTime,
          returnTime: data.returnTime,
          status: data.status,
          notes: data.notes || "",
        })
        setReservationData({
          days: data.days,
          totalPrice: data.totalPrice,
          dailyPrice: data.dailyPrice,
        })
      }
      setLoading(false)
    }
    loadReservation()
  }, [resolvedParams.id])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Solo enviamos los campos editables (datos de contacto, estado, notas)
      const response = await fetch(`/api/reservations/${resolvedParams.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.customerName,
          customerEmail: formData.customerEmail,
          customerPhone: formData.customerPhone,
          licenseNumber: formData.licenseNumber,
          status: formData.status,
          notes: formData.notes,
        }),
      })

      if (response.ok) {
        toast({
          title: "Reserva actualizada",
          description: "Los cambios administrativos se han guardado exitosamente",
        })
        router.push("/admin/reservas")
      } else {
        throw new Error("Error al actualizar")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo actualizar la reserva",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <p className="text-center text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Button variant="ghost" className="mb-6" asChild>
            <Link href="/admin/reservas">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Volver a Reservas
            </Link>
          </Button>

          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Editar Reserva</CardTitle>
              <p className="text-muted-foreground">Actualiza los detalles de la reserva</p>
            </CardHeader>

            <CardContent>
                Actualiza datos de contacto, estado y notas. Las fechas y precios no se pueden modificar.
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Información del Cliente */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Información del Cliente</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customerName">Nombre Completo *</Label>
                      <Input
                        id="customerName"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="licenseNumber">Número de Licencia *</Label>
                      <Input
                        id="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customerEmail">Email *</Label>
                      <Input
                        id="customerEmail"
                        type="email"
                        value={formData.customerEmail}
                        onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customerPhone">Teléfono *</Label>
                      <Input
                        id="customerPhone"
                        type="tel"
                        value={formData.customerPhone}
                        onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Fechas y Horarios (Solo lectura) */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Fechas y Horarios</h3>
                  <p className="text-sm text-muted-foreground">Las fechas no se pueden modificar una vez creada la reserva.</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pickupDate">Fecha de Recogida</Label>
                      <Input id="pickupDate" type="date" value={formData.pickupDate} disabled className="opacity-60" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pickupTime">Hora de Recogida</Label>
                      <Input id="pickupTime" type="time" value={formData.pickupTime} disabled className="opacity-60" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="returnDate">Fecha de Devolución</Label>
                      <Input id="returnDate" type="date" value={formData.returnDate} disabled className="opacity-60" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="returnTime">Hora de Devolución</Label>
                      <Input id="returnTime" type="time" value={formData.returnTime} disabled className="opacity-60" />
                    </div>
                  </div>

                  {/* Información de precio (solo lectura) */}
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Días:</span>
                        <p className="font-semibold">{reservationData.days}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Precio Diario:</span>
                        <p className="font-semibold">${reservationData.dailyPrice}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Precio Total:</span>
                        <p className="font-semibold text-lg">${reservationData.totalPrice}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Estado */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Estado de la Reserva</h3>
                  <div className="space-y-2">
                    <Label htmlFor="status">Estado *</Label>
                    <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })} required>
                      <SelectTrigger id="status">
                        <SelectValue placeholder="Selecciona un estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pendiente</SelectItem>
                        <SelectItem value="confirmed">Confirmada</SelectItem>
                        <SelectItem value="completed">Completada</SelectItem>
                        <SelectItem value="cancelled">Cancelada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Notas */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Notas</h3>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notas Adicionales</Label>
                    <Textarea
                      id="notes"
                      placeholder="Añade cualquier nota o comentario..."
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>
                </div>

                {/* Botones */}
                <div className="flex gap-4 pt-6">
                  <Button
                    type="submit"
                    className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    disabled={isSubmitting}
                  >
                    <Save className="mr-2 h-4 w-4" aria-hidden="true" />
                    {isSubmitting ? "Guardando..." : "Guardar Cambios"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => router.push("/admin/reservas")}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function EditarReservaPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <ProtectedRoute requireAdmin={true}>
      <EditarReservaContent params={params} />
    </ProtectedRoute>
  )
}
