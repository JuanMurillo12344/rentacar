import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Car,
  Calendar,
  DollarSign,
  BarChart3,
  Settings,
  AlertCircle,
  CheckCircle,
  Phone,
  Mail,
} from "lucide-react"

export default function ManualUsuario() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-width flex items-center gap-4 mb-4">
            <BookOpen className="h-12 w-12" />
            <h1 className="text-4xl font-bold text-balance">Manual de Usuario</h1>
          </div>
          <p className="text-xl text-primary-foreground/90 max-w-3xl text-pretty">
            Guía completa para administrar tu negocio de renta de autos en La Aurora, Manta
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-width">
          {/* Índice rápido */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Acceso Rápido</CardTitle>
              <CardDescription>Navega directamente a la sección que necesitas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                  <a href="#introduccion">
                    <BookOpen className="mr-2 h-5 w-5" />
                    <div className="text-left">
                      <div className="font-semibold">Introducción</div>
                      <div className="text-xs text-muted-foreground">Información general</div>
                    </div>
                  </a>
                </Button>
                <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                  <a href="#vehiculos">
                    <Car className="mr-2 h-5 w-5" />
                    <div className="text-left">
                      <div className="font-semibold">Gestión de Vehículos</div>
                      <div className="text-xs text-muted-foreground">Agregar, editar, eliminar</div>
                    </div>
                  </a>
                </Button>
                <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                  <a href="#reservas">
                    <Calendar className="mr-2 h-5 w-5" />
                    <div className="text-left">
                      <div className="font-semibold">Reservas</div>
                      <div className="text-xs text-muted-foreground">Administrar reservas</div>
                    </div>
                  </a>
                </Button>
                <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                  <a href="#pagos">
                    <DollarSign className="mr-2 h-5 w-5" />
                    <div className="text-left">
                      <div className="font-semibold">Métodos de Pago</div>
                      <div className="text-xs text-muted-foreground">PayPal, transferencia, efectivo</div>
                    </div>
                  </a>
                </Button>
                <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                  <a href="#dashboard">
                    <BarChart3 className="mr-2 h-5 w-5" />
                    <div className="text-left">
                      <div className="font-semibold">Dashboard</div>
                      <div className="text-xs text-muted-foreground">Panel de control</div>
                    </div>
                  </a>
                </Button>
                <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                  <a href="#problemas">
                    <AlertCircle className="mr-2 h-5 w-5" />
                    <div className="text-left">
                      <div className="font-semibold">Solución de Problemas</div>
                      <div className="text-xs text-muted-foreground">Preguntas frecuentes</div>
                    </div>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contenido del manual */}
          <div className="space-y-12">
            {/* 1. Introducción */}
            <section id="introduccion">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                1. Introducción al Sistema
              </h2>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>¿Qué es Retacar La Aurora?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Retacar La Aurora es un sistema de gestión diseñado específicamente para administrar tu negocio de
                    renta de autos en La Aurora, Manta, Ecuador. Este sistema te permite:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Gestionar tu flota de vehículos (agregar, editar, eliminar)</li>
                    <li>Administrar reservas de clientes</li>
                    <li>Procesar diferentes métodos de pago (PayPal, transferencia, efectivo)</li>
                    <li>Visualizar estadísticas de tu negocio</li>
                    <li>Acceder a toda la información desde cualquier navegador</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Datos del Propietario</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Settings className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Diego Gualtero</p>
                      <p className="text-sm text-muted-foreground">Propietario - Retacar La Aurora</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href="tel:+593967781785" className="text-primary hover:underline">
                      +593 96 778 1785
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:diego.gualtero@retacar.com" className="text-primary hover:underline">
                      diego.gualtero@retacar.com
                    </a>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2">📍 La Aurora, Manta, Ecuador</p>
                </CardContent>
              </Card>
            </section>

            {/* 2. Gestión de Vehículos */}
            <section id="vehiculos">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Car className="h-8 w-8 text-primary" />
                2. Gestión de Vehículos
              </h2>

              <Tabs defaultValue="agregar" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="agregar">Agregar Vehículo</TabsTrigger>
                  <TabsTrigger value="editar">Editar Vehículo</TabsTrigger>
                  <TabsTrigger value="eliminar">Eliminar Vehículo</TabsTrigger>
                </TabsList>

                <TabsContent value="agregar" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Cómo Agregar un Nuevo Vehículo</CardTitle>
                      <CardDescription>Sigue estos pasos para añadir un vehículo a tu flota</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            1
                          </div>
                          <div>
                            <p className="font-semibold">Navega a la Flota</p>
                            <p className="text-sm text-muted-foreground">
                              Desde el menú principal, haz clic en "Flota" para ver todos tus vehículos.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            2
                          </div>
                          <div>
                            <p className="font-semibold">Haz clic en "Agregar Vehículo"</p>
                            <p className="text-sm text-muted-foreground">
                              Encontrarás este botón en la esquina superior derecha de la página de Flota.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            3
                          </div>
                          <div>
                            <p className="font-semibold">Completa el Formulario</p>
                            <p className="text-sm text-muted-foreground mb-2">Llena todos los campos requeridos:</p>
                            <ul className="text-sm text-muted-foreground space-y-1 ml-4 list-disc list-inside">
                              <li>
                                <strong>Marca:</strong> Ej. Toyota, Nissan, Chevrolet
                              </li>
                              <li>
                                <strong>Modelo:</strong> Ej. Corolla, Sentra, Spark
                              </li>
                              <li>
                                <strong>Año:</strong> Año de fabricación (2020-2024)
                              </li>
                              <li>
                                <strong>Precio por día:</strong> En dólares ($)
                              </li>
                              <li>
                                <strong>Tipo:</strong> Sedán, SUV, Hatchback, etc.
                              </li>
                              <li>
                                <strong>Transmisión:</strong> Automática o Manual
                              </li>
                              <li>
                                <strong>Pasajeros:</strong> Capacidad de personas
                              </li>
                              <li>
                                <strong>Puertas:</strong> Número de puertas
                              </li>
                              <li>
                                <strong>Aire Acondicionado:</strong> Sí/No
                              </li>
                              <li>
                                <strong>Equipaje:</strong> Capacidad de maletas
                              </li>
                              <li>
                                <strong>URL de la Imagen:</strong> Enlace a foto del vehículo
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            4
                          </div>
                          <div>
                            <p className="font-semibold">Guarda el Vehículo</p>
                            <p className="text-sm text-muted-foreground">
                              Haz clic en "Guardar Vehículo" y verás una notificación de éxito. El vehículo aparecerá
                              inmediatamente en tu flota.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-accent/50 p-4 rounded-lg mt-6">
                        <div className="flex gap-2">
                          <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-sm">Consejo:</p>
                            <p className="text-sm text-muted-foreground">
                              Para las imágenes, puedes usar servicios gratuitos como Imgur o subir fotos a Google Drive
                              y obtener el enlace público.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="editar" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Cómo Editar un Vehículo Existente</CardTitle>
                      <CardDescription>Actualiza la información de tus vehículos en cualquier momento</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            1
                          </div>
                          <div>
                            <p className="font-semibold">Localiza el Vehículo</p>
                            <p className="text-sm text-muted-foreground">
                              Ve a "Flota" y busca el vehículo que deseas editar. Haz clic en "Ver Detalles".
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            2
                          </div>
                          <div>
                            <p className="font-semibold">Haz clic en "Editar Vehículo"</p>
                            <p className="text-sm text-muted-foreground">
                              En la página de detalles, encontrarás el botón "Editar Vehículo" junto al botón de
                              eliminar.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            3
                          </div>
                          <div>
                            <p className="font-semibold">Modifica los Campos Necesarios</p>
                            <p className="text-sm text-muted-foreground">
                              El formulario aparecerá con toda la información actual. Cambia solo lo que necesites
                              actualizar.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            4
                          </div>
                          <div>
                            <p className="font-semibold">Guarda los Cambios</p>
                            <p className="text-sm text-muted-foreground">
                              Haz clic en "Actualizar Vehículo" y los cambios se guardarán inmediatamente.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-accent/50 p-4 rounded-lg mt-6">
                        <div className="flex gap-2">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-sm">Casos de uso comunes:</p>
                            <ul className="text-sm text-muted-foreground space-y-1 mt-1 ml-4 list-disc list-inside">
                              <li>Cambiar el precio por temporada alta/baja</li>
                              <li>Actualizar el año del modelo</li>
                              <li>Cambiar la foto del vehículo</li>
                              <li>Marcar vehículo como no disponible</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="eliminar" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Cómo Eliminar un Vehículo</CardTitle>
                      <CardDescription>Remueve vehículos que ya no forman parte de tu flota</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            1
                          </div>
                          <div>
                            <p className="font-semibold">Ve a los Detalles del Vehículo</p>
                            <p className="text-sm text-muted-foreground">
                              Navega a "Flota", selecciona el vehículo y haz clic en "Ver Detalles".
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            2
                          </div>
                          <div>
                            <p className="font-semibold">Haz clic en "Eliminar Vehículo"</p>
                            <p className="text-sm text-muted-foreground">
                              Encontrarás este botón rojo en la página de detalles.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            3
                          </div>
                          <div>
                            <p className="font-semibold">Confirma la Eliminación</p>
                            <p className="text-sm text-muted-foreground">
                              Aparecerá un mensaje de confirmación. Haz clic en "Continuar" para eliminar
                              permanentemente.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg mt-6">
                        <div className="flex gap-2">
                          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-sm text-destructive">⚠️ Importante:</p>
                            <p className="text-sm text-muted-foreground">
                              Esta acción es permanente y no se puede deshacer. Asegúrate de que el vehículo no tenga
                              reservas activas antes de eliminarlo.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </section>

            {/* 3. Gestión de Reservas */}
            <section id="reservas">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Calendar className="h-8 w-8 text-primary" />
                3. Gestión de Reservas
              </h2>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Cómo Funcionan las Reservas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    El sistema permite a los clientes hacer reservas en línea. Como administrador, puedes ver y
                    gestionar todas las reservas desde el panel de administración.
                  </p>

                  <div className="space-y-3 mt-4">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        1
                      </div>
                      <div>
                        <p className="font-semibold">El Cliente Hace una Reserva</p>
                        <p className="text-sm text-muted-foreground">
                          Los clientes seleccionan un vehículo, completan sus datos (nombre, email, teléfono, dirección)
                          y eligen las fechas de recogida y devolución.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        2
                      </div>
                      <div>
                        <p className="font-semibold">Proceso de Pago</p>
                        <p className="text-sm text-muted-foreground">
                          El cliente elige el método de pago (PayPal, transferencia o efectivo) y completa el proceso.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        3
                      </div>
                      <div>
                        <p className="font-semibold">Confirmación</p>
                        <p className="text-sm text-muted-foreground">
                          El cliente recibe una confirmación con todos los detalles de su reserva.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        4
                      </div>
                      <div>
                        <p className="font-semibold">Gestión de Reservas</p>
                        <p className="text-sm text-muted-foreground">
                          Accede al panel de "Reservas" desde el menú de administración para ver todas las reservas.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ver y Filtrar Reservas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">En la página de "Reservas" puedes:</p>
                  <ul className="text-sm text-muted-foreground space-y-2 ml-4 list-disc list-inside">
                    <li>Ver todas las reservas con detalles del cliente y vehículo</li>
                    <li>Filtrar por nombre de cliente o modelo de vehículo</li>
                    <li>Ver el estado de cada reserva (pendiente, confirmada, completada, cancelada)</li>
                    <li>Ver los métodos de pago utilizados</li>
                    <li>Calcular el total de días y costo de cada reserva</li>
                  </ul>

                  <div className="bg-accent/50 p-4 rounded-lg mt-4">
                    <div className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm">Acceso Rápido:</p>
                        <p className="text-sm text-muted-foreground">
                          Navega a: <strong>Admin → Reservas</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* 4. Métodos de Pago */}
            <section id="pagos">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-primary" />
                4. Métodos de Pago
              </h2>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Opciones de Pago Disponibles</CardTitle>
                  <CardDescription>El sistema acepta tres métodos de pago</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* PayPal */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-lg mb-2">1. PayPal</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Pago instantáneo y seguro a través de PayPal.
                      </p>
                      <div className="bg-accent/50 p-3 rounded text-sm">
                        <p className="font-medium">Tu correo de PayPal:</p>
                        <p className="text-primary">diego.gualtero@paypal.com</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        ℹ️ El cliente será redirigido a PayPal para completar el pago de forma segura.
                      </p>
                    </div>

                    {/* Transferencia Bancaria */}
                    <div className="border-l-4 border-accent pl-4">
                      <h4 className="font-semibold text-lg mb-2">2. Transferencia Bancaria</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        El cliente transfiere directamente a tu cuenta bancaria.
                      </p>
                      <div className="bg-accent/50 p-3 rounded text-sm space-y-1">
                        <p>
                          <span className="font-medium">Banco:</span> Banco Pichincha
                        </p>
                        <p>
                          <span className="font-medium">Cuenta Corriente:</span> 2100123456
                        </p>
                        <p>
                          <span className="font-medium">Titular:</span> Diego Gualtero
                        </p>
                        <p>
                          <span className="font-medium">Cédula:</span> 1234567890
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        ℹ️ El cliente debe enviarte el comprobante por WhatsApp al +593 96 778 1785
                      </p>
                    </div>

                    {/* Efectivo */}
                    <div className="border-l-4 border-secondary pl-4">
                      <h4 className="font-semibold text-lg mb-2">3. Pago en Efectivo</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        El cliente paga en efectivo al recoger el vehículo.
                      </p>
                      <div className="bg-accent/50 p-3 rounded text-sm">
                        <p className="font-medium">Punto de encuentro:</p>
                        <p>La Aurora, Manta, Ecuador</p>
                        <p className="text-primary mt-1">Contacto: +593 96 778 1785</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        ℹ️ El cliente debe confirmar fecha y hora de recogida por teléfono.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Verificación de Pagos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Recomendaciones para verificar pagos:</p>
                  <ul className="text-sm text-muted-foreground space-y-2 ml-4 list-disc list-inside">
                    <li>
                      <strong>PayPal:</strong> Verifica en tu cuenta de PayPal que el pago se haya recibido
                    </li>
                    <li>
                      <strong>Transferencia:</strong> Solicita y guarda el comprobante de transferencia
                    </li>
                    <li>
                      <strong>Efectivo:</strong> Emite un recibo al momento de recibir el pago
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* 5. Dashboard */}
            <section id="dashboard">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-primary" />
                5. Panel de Control (Dashboard)
              </h2>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Vista General del Negocio</CardTitle>
                  <CardDescription>Accede a: Admin → Dashboard</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    El dashboard te muestra estadísticas importantes de tu negocio en tiempo real:
                  </p>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">📊 Total de Vehículos</h4>
                      <p className="text-sm text-muted-foreground">Cantidad total de vehículos en tu flota.</p>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">📅 Reservas Activas</h4>
                      <p className="text-sm text-muted-foreground">Número de reservas pendientes o confirmadas.</p>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">💵 Ingresos del Mes</h4>
                      <p className="text-sm text-muted-foreground">Total de ingresos generados en el mes actual.</p>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">👥 Total de Clientes</h4>
                      <p className="text-sm text-muted-foreground">Cantidad de clientes únicos que han reservado.</p>
                    </div>
                  </div>

                  <div className="bg-accent/50 p-4 rounded-lg mt-6">
                    <div className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm">Consejo:</p>
                        <p className="text-sm text-muted-foreground">
                          Revisa el dashboard regularmente para monitorear el rendimiento de tu negocio y tomar
                          decisiones informadas.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* 6. Solución de Problemas */}
            <section id="problemas">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <AlertCircle className="h-8 w-8 text-primary" />
                6. Solución de Problemas
              </h2>

              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>❓ No puedo ver los vehículos que agregué</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <p className="mb-2">
                      <strong>Solución:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Actualiza la página (F5 o Ctrl+R)</li>
                      <li>Verifica que hayas guardado el vehículo correctamente</li>
                      <li>Limpia la caché del navegador si el problema persiste</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>❓ Las imágenes de los vehículos no se muestran</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <p className="mb-2">
                      <strong>Solución:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Verifica que la URL de la imagen sea correcta y pública</li>
                      <li>Usa servicios de imágenes como Imgur, Google Drive (enlace público)</li>
                      <li>Asegúrate de que el enlace termine en .jpg, .png o .webp</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>❓ Los datos se borran al cerrar el navegador</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <p className="mb-2">
                      <strong>Solución:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>El sistema usa localStorage para guardar datos localmente</li>
                      <li>No uses modo incógnito, ya que no guarda datos</li>
                      <li>No limpies los datos del navegador mientras usas el sistema</li>
                      <li>Para almacenamiento permanente, considera integrar una base de datos</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>❓ No recibo notificaciones de reservas</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <p className="mb-2">
                      <strong>Solución:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Verifica regularmente el panel de "Reservas" en el admin</li>
                      <li>Pide a los clientes que te contacten por WhatsApp (+593 96 778 1785)</li>
                      <li>Para notificaciones automáticas, considera integrar un servicio de email</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>❓ ¿Cómo accedo desde mi teléfono móvil?</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <p className="mb-2">
                      <strong>Solución:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>El sistema es completamente responsive y funciona en móviles</li>
                      <li>Abre el navegador de tu teléfono y accede a la URL del sistema</li>
                      <li>Puedes agregar el sitio a tu pantalla de inicio para acceso rápido</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Contacto y Soporte */}
            <Card className="mt-12 bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-2xl">¿Necesitas Ayuda Adicional?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-primary-foreground/90">
                  Si tienes preguntas adicionales o necesitas soporte técnico, no dudes en contactar:
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5" />
                    <div>
                      <p className="font-semibold">Teléfono / WhatsApp</p>
                      <a href="tel:+593967781785" className="text-primary-foreground/90 hover:underline">
                        +593 96 778 1785
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <a
                        href="mailto:diego.gualtero@retacar.com"
                        className="text-primary-foreground/90 hover:underline"
                      >
                        diego.gualtero@retacar.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-primary-foreground/20">
                  <p className="text-sm text-primary-foreground/80">📍 La Aurora, Manta, Ecuador</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
