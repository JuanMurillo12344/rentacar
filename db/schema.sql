-- ==================== USUARIOS ====================
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== CLIENTES ====================
CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  license_number VARCHAR(50) UNIQUE NOT NULL,
  license_expiry DATE NOT NULL,
  birth_date DATE NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  zip_code VARCHAR(20) NOT NULL,
  country VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== VEHÍCULOS ====================
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('sedan', 'suv', 'minivan', 'hatchback', 'pickup')),
  description TEXT NOT NULL,
  year INTEGER NOT NULL,
  color VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  passengers INTEGER NOT NULL,
  luggage INTEGER NOT NULL,
  transmission VARCHAR(20) NOT NULL CHECK (transmission IN ('automatico', 'manual')),
  fuel VARCHAR(20) NOT NULL CHECK (fuel IN ('gasolina', 'diesel', 'hibrido', 'electrico')),
  doors INTEGER NOT NULL,
  features TEXT NOT NULL,
  image VARCHAR(255) NOT NULL,
  available BOOLEAN DEFAULT true,
  mileage INTEGER,
  license_plate VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== RESERVAS ====================
CREATE TABLE reservations (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  customer_id INTEGER REFERENCES customers(id),
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  license_number VARCHAR(50) NOT NULL,
  pickup_date DATE NOT NULL,
  return_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  return_time TIME NOT NULL,
  days INTEGER NOT NULL,
  daily_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN ('tarjeta', 'efectivo', 'transferencia')),
  status VARCHAR(50) NOT NULL CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== PAGOS ====================
CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  reservation_id INTEGER NOT NULL REFERENCES reservations(id),
  amount DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN ('tarjeta', 'efectivo', 'transferencia')),
  status VARCHAR(50) NOT NULL CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  transaction_id VARCHAR(255),
  payment_date TIMESTAMP NOT NULL,
  receipt_number VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== CONFIRMACIONES ====================
CREATE TABLE confirmations (
  id SERIAL PRIMARY KEY,
  reservation_id INTEGER NOT NULL REFERENCES reservations(id),
  payment_id INTEGER NOT NULL REFERENCES payments(id),
  vehicle_name VARCHAR(100) NOT NULL,
  pickup_date VARCHAR(50) NOT NULL,
  pickup_time VARCHAR(10) NOT NULL,
  dropoff_date VARCHAR(50) NOT NULL,
  dropoff_time VARCHAR(10) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== DISPONIBILIDAD ====================
CREATE TABLE availability (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  date DATE NOT NULL,
  available BOOLEAN NOT NULL,
  reservation_id INTEGER REFERENCES reservations(id),
  UNIQUE(vehicle_id, date)
);

-- ==================== ÍNDICES ====================
CREATE INDEX idx_vehicles_category ON vehicles(category);
CREATE INDEX idx_vehicles_available ON vehicles(available);
CREATE INDEX idx_reservations_vehicle_id ON reservations(vehicle_id);
CREATE INDEX idx_reservations_customer_id ON reservations(customer_id);
CREATE INDEX idx_reservations_status ON reservations(status);
CREATE INDEX idx_reservations_pickup_date ON reservations(pickup_date);
CREATE INDEX idx_payments_reservation_id ON payments(reservation_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_availability_vehicle_id ON availability(vehicle_id);
CREATE INDEX idx_availability_date ON availability(date);
CREATE INDEX idx_confirmations_reservation_id ON confirmations(reservation_id);
