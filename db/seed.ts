import { config } from "dotenv"
import { resolve } from "path"

// Cargar variables de entorno desde .env.local
config({ path: resolve(process.cwd(), ".env.local") })

import { db } from "./index"
import { users, vehicles, customers } from "./schema"
import bcrypt from "bcryptjs"

/**
 * Script para poblar la base de datos con datos iniciales
 */

async function seed() {
  console.log("🌱 Iniciando seed de la base de datos...")

  try {
    // 1. Crear usuario administrador
    console.log("📝 Creando usuario administrador...")
    const hashedPassword = await bcrypt.hash("admin123", 10)
    await db.insert(users).values({
      username: "admin",
      password: hashedPassword,
      role: "admin",
      name: "Diego Gualtero",
      email: "admin@rentacar.com",
      phone: "+57 300 1234567",
    })
    console.log("✅ Usuario administrador creado")

    // 2. Crear vehículos iniciales
    console.log("🚗 Creando vehículos iniciales...")
    await db.insert(vehicles).values([
      {
        name: "Toyota Corolla 2024",
        category: "sedan",
        description: "Sedán confiable y eficiente",
        year: 2024,
        color: "Plateado",
        price: "45.00",
        passengers: 5,
        luggage: 3,
        transmission: "automatico",
        fuel: "gasolina",
        doors: 4,
        features: "Aire Acondicionado, Bluetooth, Cámara Trasera, Control de Crucero, USB",
        image: "/silver-toyota-corolla-2024-sedan-modern-elegant.jpg",
        available: true,
        mileage: 5000,
        licensePlate: "ABC123",
      },
      {
        name: "Honda CR-V 2024",
        category: "suv",
        description: "SUV espaciosa ideal para familias",
        year: 2024,
        color: "Blanco",
        price: "65.00",
        passengers: 7,
        luggage: 5,
        transmission: "automatico",
        fuel: "gasolina",
        doors: 5,
        features: "4x4, Aire Acondicionado, Sistema de Navegación, Asientos de Cuero, Bluetooth",
        image: "/white-honda-crv-2024-suv-modern-spacious.jpg",
        available: true,
        mileage: 3000,
        licensePlate: "DEF456",
      },
      {
        name: "Nissan Sentra 2024",
        category: "sedan",
        description: "Sedán compacto perfecto para la ciudad",
        year: 2024,
        color: "Azul",
        price: "40.00",
        passengers: 5,
        luggage: 2,
        transmission: "automatico",
        fuel: "gasolina",
        doors: 4,
        features: "Aire Acondicionado, USB, Control Crucero, Bluetooth, Cámara Trasera",
        image: "/blue-nissan-sentra-2024-compact-sedan-modern.jpg",
        available: true,
        mileage: 8000,
        licensePlate: "GHI789",
      },
      {
        name: "Kia Rio 2023",
        category: "sedan",
        description: "Sedán compacto ideal para la ciudad",
        year: 2023,
        color: "Blanco",
        price: "35.00",
        passengers: 5,
        luggage: 2,
        transmission: "manual",
        fuel: "gasolina",
        doors: 4,
        features: "Aire Acondicionado, Radio, USB, Dirección Asistida, Económico",
        image: "/white-kia-rio-2023-compact-sedan-efficient.jpg",
        available: true,
        mileage: 12000,
        licensePlate: "JKL012",
      },
      {
        name: "Chevrolet Spark 2024",
        category: "hatchback",
        description: "Auto perfecto para moverse por la ciudad",
        year: 2024,
        color: "Rojo",
        price: "30.00",
        passengers: 4,
        luggage: 2,
        transmission: "manual",
        fuel: "gasolina",
        doors: 5,
        features: "Aire Acondicionado, Radio, Económico, USB, Dirección Asistida",
        image: "/red-chevrolet-spark-2024-mini-compact-car-city.jpg",
        available: true,
        mileage: 2000,
        licensePlate: "MNO345",
      },
      {
        name: "Suzuki Swift 2023",
        category: "hatchback",
        description: "Hatchback versátil y económico",
        year: 2023,
        color: "Azul",
        price: "32.00",
        passengers: 5,
        luggage: 2,
        transmission: "manual",
        fuel: "gasolina",
        doors: 5,
        features: "Aire Acondicionado, USB, Bluetooth, Económico, Dirección Asistida",
        image: "/blue-suzuki-swift-2023-hatchback-compact-city.jpg",
        available: true,
        mileage: 15000,
        licensePlate: "PQR678",
      },
    ])
    console.log("✅ Vehículos creados")

    // 3. Crear algunos clientes de ejemplo
    console.log("👥 Creando clientes de ejemplo...")
    await db.insert(customers).values([
      {
        firstName: "Juan",
        lastName: "Pérez",
        email: "juan.perez@example.com",
        phone: "+57 300 1111111",
        licenseNumber: "LIC001234",
        licenseExpiry: "2025-12-31",
        birthDate: "1990-05-15",
        address: "Calle 123 #45-67",
        city: "Bogotá",
        zipCode: "110111",
        country: "Colombia",
      },
      {
        firstName: "María",
        lastName: "García",
        email: "maria.garcia@example.com",
        phone: "+57 300 2222222",
        licenseNumber: "LIC005678",
        licenseExpiry: "2026-06-30",
        birthDate: "1985-08-20",
        address: "Carrera 50 #23-45",
        city: "Medellín",
        zipCode: "050001",
        country: "Colombia",
      },
      {
        firstName: "Carlos",
        lastName: "Rodríguez",
        email: "carlos.rodriguez@example.com",
        phone: "+57 300 3333333",
        licenseNumber: "LIC009012",
        licenseExpiry: "2025-09-15",
        birthDate: "1992-03-10",
        address: "Avenida 30 #15-25",
        city: "Cali",
        zipCode: "760001",
        country: "Colombia",
      },
    ])
    console.log("✅ Clientes creados")

    console.log("🎉 ¡Seed completado exitosamente!")
  } catch (error) {
    console.error("❌ Error durante el seed:", error)
    throw error
  }
}

// Ejecutar seed
seed()
  .then(() => {
    console.log("✅ Proceso completado")
    process.exit(0)
  })
  .catch((error) => {
    console.error("❌ Error fatal:", error)
    process.exit(1)
  })
