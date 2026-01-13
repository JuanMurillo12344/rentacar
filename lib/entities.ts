/**
 * Entidades del Sistema de Renta de Vehículos
 * Define los tipos y interfaces principales del aplicativo
 */

// ==================== USUARIO ====================
export interface User {
  id: number
  username: string
  password?: string // Solo en base de datos
  role: "admin" | "customer"
  name: string
  email?: string
  phone?: string
  createdAt?: Date
  updatedAt?: Date
}

// ==================== VEHÍCULO ====================
export interface Vehicle {
  id: number
  name: string
  category: "sedan" | "suv" | "minivan" | "hatchback" | "pickup"
  description: string
  year: number
  color: string
  price: number // Precio por día
  passengers: number
  luggage: number
  transmission: "automatico" | "manual"
  fuel: "gasolina" | "diesel" | "hibrido" | "electrico"
  doors: number
  features: string
  image: string
  available: boolean
  mileage?: number
  licensePlate?: string
  createdAt?: Date
  updatedAt?: Date
}

// ==================== CLIENTE ====================
export interface Customer {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  licenseNumber: string
  licenseExpiry: Date
  birthDate: Date
  address: string
  city: string
  zipCode: string
  country: string
  createdAt: Date
  updatedAt: Date
}

// ==================== RESERVA ====================
export interface Reservation {
  id: number
  vehicleId: number
  customerId?: number
  customerName: string
  customerEmail: string
  customerPhone: string
  licenseNumber: string
  pickupDate: Date | string
  returnDate: Date | string
  pickupTime: string
  returnTime: string
  days: number
  dailyPrice: number
  totalPrice: number
  paymentMethod: "tarjeta" | "efectivo" | "transferencia"
  status: "pending" | "confirmed" | "completed" | "cancelled"
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// ==================== PAGO ====================
export interface Payment {
  id: number
  reservationId: number
  amount: number
  paymentMethod: "tarjeta" | "efectivo" | "transferencia"
  status: "pending" | "completed" | "failed" | "refunded"
  transactionId?: string
  paymentDate: Date
  receiptNumber?: string
  createdAt: Date
  updatedAt: Date
}

// ==================== CONFIRMACIÓN ====================
export interface Confirmation {
  id: number
  reservationId: number
  paymentId: number
  vehicleName: string
  pickupDate: string
  pickupTime: string
  dropoffDate: string
  dropoffTime: string
  totalPrice: number
  customerName: string
  createdAt: Date
}

// ==================== DISPONIBILIDAD ====================
export interface Availability {
  id: number
  vehicleId: number
  date: Date
  available: boolean
  reservationId?: number
}

// ==================== TIPOS AUXILIARES ====================

export type ReservationStatus = "pending" | "confirmed" | "completed" | "cancelled"
export type PaymentStatus = "pending" | "completed" | "failed" | "refunded"
export type PaymentMethod = "tarjeta" | "efectivo" | "transferencia"
export type VehicleCategory = "sedan" | "suv" | "minivan" | "hatchback" | "pickup"
export type Transmission = "automatico" | "manual"
export type FuelType = "gasolina" | "diesel" | "hibrido" | "electrico"
export type UserRole = "admin" | "customer"

// ==================== DTO (Data Transfer Objects) ====================

export interface CreateReservationDTO {
  vehicleId: number
  customerName: string
  customerEmail: string
  customerPhone: string
  licenseNumber: string
  pickupDate: string
  returnDate: string
  pickupTime: string
  returnTime: string
  notes?: string
}

export interface UpdateReservationDTO {
  status?: ReservationStatus
  paymentMethod?: PaymentMethod
  notes?: string
}

export interface CreatePaymentDTO {
  reservationId: number
  amount: number
  paymentMethod: PaymentMethod
  transactionId?: string
}

export interface CreateVehicleDTO {
  name: string
  category: VehicleCategory
  description: string
  year: number
  color: string
  price: number
  passengers: number
  luggage: number
  transmission: Transmission
  fuel: FuelType
  doors: number
  features: string
  image: string
  licensePlate?: string
}

export interface UpdateVehicleDTO {
  name?: string
  color?: string
  price?: number
  available?: boolean
  mileage?: number
}
