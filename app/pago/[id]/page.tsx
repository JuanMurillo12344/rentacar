"use client"

import type React from "react"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, CreditCard, Banknote, CheckCircle2 } from "lucide-react"
import { fetchVehicleById, createReservation, createCustomer } from "@/lib/api-client"
import type { Vehicle } from "@/lib/entities"
import { useToast } from "@/hooks/use-toast"

export default function PagoPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const resolvedParams = use(params)
  const { toast } = useToast()
  const days = Number.parseInt(searchParams.get("days") || "1")
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [paymentMethod, setPaymentMethod] = useState("efectivo")
  const [reservationData, setReservationData] = useState<any>(null)

  useEffect(() => {
    const loadData = async () => {
      const vehicleData = await fetchVehicleById(Number.parseInt(resolvedParams.id))
      setVehicle(vehicleData)

      const pending = sessionStorage.getItem("pendingReservation")
      if (pending) {
        setReservationData(JSON.parse(pending))
      }
    }
    loadData()
  }, [resolvedParams.id])

  if (!vehicle || !reservationData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Cargando información...</p>
      </div>
    )
  }

  const total = vehicle.price * days

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      // 1. Crear o actualizar customer
      const customer = await createCustomer({
        name: reservationData.customerName,
        email: reservationData.customerEmail,
        phone: reservationData.customerPhone,
        licenseNumber: reservationData.licenseNumber,
      })

      if (!customer) {
        throw new Error("Error al crear cliente")
      }

      // 2. Crear reserva con customerId
      const newReservation = await createReservation({
        ...reservationData,
        customerId: customer.id,
        paymentMethod,
        status: paymentMethod === "efectivo" ? "pending" : "confirmed",
      })

      if (!newReservation) {
        throw new Error("Error al crear reserva")
      }

      // Clear pending reservation
      sessionStorage.removeItem("pendingReservation")

      // Store reservation ID for confirmation page
      sessionStorage.setItem("lastReservationId", newReservation.id.toString())

      toast({
        title: "Reserva confirmada",
        description: "Tu reserva ha sido procesada exitosamente",
      })

      router.push("/confirmacion")
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al procesar tu reserva",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" className="mb-6" asChild>
            <Link href={`/reserva/${vehicle.id}`}>
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Volver a la reserva
            </Link>
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                  Método de Pago
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Payment Method Selection */}
                  <div className="space-y-4">
                    <Label>Selecciona tu método de pago</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="tarjeta" id="tarjeta" />
                        <Label htmlFor="tarjeta" className="flex items-center gap-2 cursor-pointer flex-1">
                          <CreditCard className="h-5 w-5 text-[#0070ba]" aria-hidden="true" />
                          <div>
                            <p className="font-medium">PayPal</p>
                            <p className="text-sm text-muted-foreground">Pago seguro con PayPal</p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="transferencia" id="transferencia" />
                        <Label htmlFor="transferencia" className="flex items-center gap-2 cursor-pointer flex-1">
                          <Banknote className="h-5 w-5 text-success" aria-hidden="true" />
                          <div>
                            <p className="font-medium">Transferencia Bancaria</p>
                            <p className="text-sm text-muted-foreground">Pago directo a cuenta bancaria</p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="efectivo" id="efectivo" />
                        <Label htmlFor="efectivo" className="flex items-center gap-2 cursor-pointer flex-1">
                          <Banknote className="h-5 w-5 text-secondary" aria-hidden="true" />
                          <div>
                            <p className="font-medium">Efectivo</p>
                            <p className="text-sm text-muted-foreground">Pago en efectivo al recoger el vehículo</p>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Separator />

                  {paymentMethod === "tarjeta" && (
                    <div className="space-y-4">
                      <h3 className="font-semibold">Información de PayPal</h3>
                      <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                        <p className="text-sm">
                          <span className="font-medium">Cuenta PayPal:</span> diego.gualtero@retacarlaaurora.com
                        </p>
                        <Separator className="my-2" />
                        <p className="text-xs text-muted-foreground">
                          Envía el pago a la cuenta de PayPal indicada y luego envía el comprobante de pago a WhatsApp
                          +593 96 778 1785 o correo diego.gualtero@retacarlaaurora.com
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Transfer Payment Info */}
                  {paymentMethod === "transferencia" && (
                    <div className="space-y-4">
                      <h3 className="font-semibold">Información Bancaria</h3>
                      <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                        <p className="text-sm">
                          <span className="font-medium">Banco:</span> Banco Pichincha
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Cuenta:</span> 1234567890
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Titular:</span> Diego Gualtero
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Tipo:</span> Cuenta Corriente
                        </p>
                        <Separator className="my-2" />
                        <p className="text-xs text-muted-foreground">
                          Por favor, envía el comprobante de pago a WhatsApp +593 96 778 1785 o correo
                          diego.gualtero@retacarlaaurora.com
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Cash Payment Info */}
                  {paymentMethod === "efectivo" && (
                    <div className="space-y-4">
                      <h3 className="font-semibold">Pago en Efectivo</h3>
                      <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                        <p className="text-sm leading-relaxed">
                          Podrás realizar el pago en efectivo al momento de recoger el vehículo en nuestra ubicación en
                          La Aurora, Manta, Ecuador.
                        </p>
                        <Separator className="my-2" />
                        <p className="text-xs text-muted-foreground">
                          Se requiere un depósito de garantía que será devuelto al finalizar el período de renta.
                          Contacta a Diego Gualtero al +593 96 778 1785 para coordinar la entrega.
                        </p>
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" aria-hidden="true" />
                    Confirmar Reserva
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Resumen del Pago</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Vehículo</p>
                    <p className="font-semibold">{vehicle.name}</p>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Precio por día</span>
                      <span className="font-medium">${vehicle.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Número de días</span>
                      <span className="font-medium">{days}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">${total}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold">Total a Pagar</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-primary">${total}</span>
                      <p className="text-xs text-muted-foreground">USD</p>
                    </div>
                  </div>

                  <div className="p-3 bg-success/10 rounded-lg border border-success/20">
                    <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                      Incluye seguro completo, kilometraje ilimitado y asistencia 24/7
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
