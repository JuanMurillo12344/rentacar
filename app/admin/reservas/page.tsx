"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Search, Eye, Edit } from "lucide-react"
import { ProtectedRoute } from "@/components/protected-route"
import { useToast } from "@/hooks/use-toast"

function ReservasAdminContent() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("todas")
  const [reservations, setReservations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadReservations()
  }, [])

  const loadReservations = async () => {
    try {
      const response = await fetch("/api/reservations")
      if (response.ok) {
        const data = await response.json()
        setReservations(data)
      }
    } catch (error) {
      console.error("Error loading reservations:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (reservationId: number, newStatus: string) => {
    try {
      const response = await fetch(`/api/reservations/${reservationId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        toast({
          title: "Estado actualizado",
          description: "El estado de la reserva ha sido actualizado exitosamente",
        })
        loadReservations()
      } else {
        throw new Error("Error al actualizar estado")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo actualizar el estado de la reserva",
        variant: "destructive",
      })
    }
  }

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch =
      reservation.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "todas" || reservation.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/admin/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Volver al Dashboard
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Gestión de Reservas</CardTitle>
            <p className="text-muted-foreground">Administra todas las reservas de tus vehículos</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  placeholder="Buscar por cliente o vehículo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Filtrar por estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  <SelectItem value="activa">Activas</SelectItem>
                  <SelectItem value="pendiente">Pendientes</SelectItem>
                  <SelectItem value="completada">Completadas</SelectItem>
                  <SelectItem value="cancelada">Canceladas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Cargando reservas...</p>
                </div>
              ) : (
                filteredReservations.map((reservation) => (
                  <Card key={reservation.id}>
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{reservation.customerName}</h3>
                              <p className="text-sm text-muted-foreground">Reserva #{reservation.id}</p>
                            </div>
                            <Select
                              value={reservation.status}
                              onValueChange={(value) => handleStatusChange(reservation.id, value)}
                            >
                              <SelectTrigger className="w-[140px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pendiente</SelectItem>
                                <SelectItem value="confirmed">Confirmada</SelectItem>
                                <SelectItem value="completed">Completada</SelectItem>
                                <SelectItem value="cancelled">Cancelada</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">Email: </span>
                              <a href={`mailto:${reservation.customerEmail}`} className="hover:text-primary">
                                {reservation.customerEmail}
                              </a>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Teléfono: </span>
                              <a href={`tel:${reservation.customerPhone}`} className="hover:text-primary">
                                {reservation.customerPhone}
                              </a>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Recogida: </span>
                              <span className="font-medium">
                                {new Date(reservation.pickupDate).toLocaleDateString()} {reservation.pickupTime}
                              </span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Devolución: </span>
                              <span className="font-medium">
                                {new Date(reservation.returnDate).toLocaleDateString()} {reservation.returnTime}
                              </span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Días: </span>
                              <span className="font-medium">{reservation.days}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Total: </span>
                              <span className="font-semibold text-primary">${reservation.totalPrice}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex lg:flex-col gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 lg:flex-none bg-transparent"
                            asChild
                          >
                            <Link href={`/admin/reservas/${reservation.id}`}>
                              <Eye className="mr-2 h-4 w-4" aria-hidden="true" />
                              Ver
                            </Link>
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 lg:flex-none bg-transparent"
                            asChild
                          >
                            <Link href={`/admin/reservas/${reservation.id}/editar`}>
                              <Edit className="mr-2 h-4 w-4" aria-hidden="true" />
                              Editar
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {filteredReservations.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No se encontraron reservas</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function ReservasAdminPage() {
  return (
    <ProtectedRoute requireAdmin={true}>
      <ReservasAdminContent />
    </ProtectedRoute>
  )
}
