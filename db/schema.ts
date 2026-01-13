import {
  serial,
  varchar,
  text,
  integer,
  date,
  time,
  decimal,
  boolean,
  timestamp,
  pgTable,
  check,
  uniqueIndex,
  foreignKey,
  pgEnum,
} from "drizzle-orm/pg-core"

// ==================== ENUMS ====================
export const userRoleEnum = pgEnum("user_role", ["admin", "customer"])
export const vehicleCategoryEnum = pgEnum("vehicle_category", [
  "sedan",
  "suv",
  "minivan",
  "hatchback",
  "pickup",
])
export const transmissionEnum = pgEnum("transmission", ["automatico", "manual"])
export const fuelEnum = pgEnum("fuel", ["gasolina", "diesel", "hibrido", "electrico"])
export const paymentMethodEnum = pgEnum("payment_method", ["tarjeta", "efectivo", "transferencia"])
export const reservationStatusEnum = pgEnum("reservation_status", [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
])
export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "completed",
  "failed",
  "refunded",
])

// ==================== USUARIOS ====================
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).unique().notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  role: userRoleEnum("role").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).unique(),
  phone: varchar("phone", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

// ==================== CLIENTES ====================
export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  licenseNumber: varchar("license_number", { length: 50 }).unique().notNull(),
  licenseExpiry: date("license_expiry").notNull(),
  birthDate: date("birth_date").notNull(),
  address: varchar("address", { length: 255 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  zipCode: varchar("zip_code", { length: 20 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

// ==================== VEHÍCULOS ====================
export const vehicles = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  category: vehicleCategoryEnum("category").notNull(),
  description: text("description").notNull(),
  year: integer("year").notNull(),
  color: varchar("color", { length: 50 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  passengers: integer("passengers").notNull(),
  luggage: integer("luggage").notNull(),
  transmission: transmissionEnum("transmission").notNull(),
  fuel: fuelEnum("fuel").notNull(),
  doors: integer("doors").notNull(),
  features: text("features").notNull(),
  image: varchar("image", { length: 255 }).notNull(),
  available: boolean("available").default(true).notNull(),
  mileage: integer("mileage"),
  licensePlate: varchar("license_plate", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

// ==================== RESERVAS ====================
export const reservations = pgTable("reservations", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id")
    .references(() => vehicles.id)
    .notNull(),
  customerId: integer("customer_id").references(() => customers.id),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerEmail: varchar("customer_email", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 20 }).notNull(),
  licenseNumber: varchar("license_number", { length: 50 }).notNull(),
  pickupDate: date("pickup_date").notNull(),
  returnDate: date("return_date").notNull(),
  pickupTime: time("pickup_time").notNull(),
  returnTime: time("return_time").notNull(),
  days: integer("days").notNull(),
  dailyPrice: decimal("daily_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: paymentMethodEnum("payment_method").notNull(),
  status: reservationStatusEnum("status").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

// ==================== PAGOS ====================
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  reservationId: integer("reservation_id")
    .references(() => reservations.id)
    .notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: paymentMethodEnum("payment_method").notNull(),
  status: paymentStatusEnum("status").notNull(),
  transactionId: varchar("transaction_id", { length: 255 }),
  paymentDate: timestamp("payment_date").notNull(),
  receiptNumber: varchar("receipt_number", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

// ==================== CONFIRMACIONES ====================
export const confirmations = pgTable("confirmations", {
  id: serial("id").primaryKey(),
  reservationId: integer("reservation_id")
    .references(() => reservations.id)
    .notNull(),
  paymentId: integer("payment_id")
    .references(() => payments.id)
    .notNull(),
  vehicleName: varchar("vehicle_name", { length: 100 }).notNull(),
  pickupDate: varchar("pickup_date", { length: 50 }).notNull(),
  pickupTime: varchar("pickup_time", { length: 10 }).notNull(),
  dropoffDate: varchar("dropoff_date", { length: 50 }).notNull(),
  dropoffTime: varchar("dropoff_time", { length: 10 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// ==================== DISPONIBILIDAD ====================
export const availability = pgTable("availability", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id")
    .references(() => vehicles.id)
    .notNull(),
  date: date("date").notNull(),
  available: boolean("available").notNull(),
  reservationId: integer("reservation_id").references(() => reservations.id),
})

// ==================== TIPOS EXPORTADOS ====================
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

export type Customer = typeof customers.$inferSelect
export type NewCustomer = typeof customers.$inferInsert

export type Vehicle = typeof vehicles.$inferSelect
export type NewVehicle = typeof vehicles.$inferInsert

export type Reservation = typeof reservations.$inferSelect
export type NewReservation = typeof reservations.$inferInsert

export type Payment = typeof payments.$inferSelect
export type NewPayment = typeof payments.$inferInsert

export type Confirmation = typeof confirmations.$inferSelect
export type NewConfirmation = typeof confirmations.$inferInsert

export type Availability = typeof availability.$inferSelect
export type NewAvailability = typeof availability.$inferInsert
