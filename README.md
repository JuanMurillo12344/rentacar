# 🚀 Setup Rápido del Proyecto

## Después de clonar desde GitHub

### 1. Instalar Dependencias
```bash
pnpm install
```
*Si no tienes pnpm: `npm install -g pnpm`*

---

### 2. Crear Archivo `.env.local`
Crea el archivo en la raíz del proyecto:

```bash
# .env.local
DATABASE_URL="postgresql://usuario:password@host/database?sslmode=require"
```

**¿Dónde conseguir la URL?**
- Si usas **Neon**: Ve a tu proyecto → Connection String
- Si usas **Supabase**: Settings → Database → Connection String (URI)
- Si usas **Railway**: Variables → DATABASE_URL

---

### 3. Push del Schema a la Base de Datos
```bash
pnpm db:push
```

Esto crea todas las tablas en tu base de datos.

---

### 4. Poblar con Datos Iniciales (Opcional pero recomendado)
```bash
pnpm db:seed
```

**Esto crea:**
- ✅ Usuario admin (username: `admin`, password: `admin123`)
- ✅ 6 vehículos de ejemplo
- ✅ 3 clientes de prueba

---

### 5. Iniciar el Servidor
```bash
pnpm dev
```

Abre: http://localhost:3000

---

## ✅ Checklist

- [ ] `pnpm install` ejecutado
- [ ] `.env.local` creado con DATABASE_URL
- [ ] `pnpm db:push` ejecutado (tablas creadas)
- [ ] `pnpm db:seed` ejecutado (datos iniciales)
- [ ] Servidor corriendo en localhost:3000
- [ ] Login funciona con admin/admin123

---

## 📦 Archivos Importantes

### NO subir a GitHub (ya en .gitignore):
- ❌ `.env.local` (contiene DATABASE_URL)
- ❌ `node_modules/`
- ❌ `.next/`

### SÍ subir a GitHub:
- ✅ Todo el código fuente
- ✅ `package.json`
- ✅ `db/schema.ts`
- ✅ `db/seed.ts`
- ✅ `.env.example` (plantilla sin datos sensibles)

---

## 🔑 Credenciales por Defecto

Después de ejecutar `pnpm db:seed`:

**Admin:**
- Usuario: `admin`
- Contraseña: `admin123`

---

## 🐛 Problemas Comunes

### "DATABASE_URL is not set"
**Solución**: Verifica que existe `.env.local` en la raíz

### "pnpm: command not found"
**Solución**: `npm install -g pnpm`

### "Failed to connect to database"
**Solución**: Verifica que la DATABASE_URL es correcta y la base de datos está activa

### "Password no funciona en login"
**Solución**: Ejecuta `pnpm db:update-passwords` para hashear contraseñas

---

## 🌐 Deploy a Vercel

1. Push tu código a GitHub
2. Conecta el repo en Vercel
3. Agregar variable de entorno:
   - Key: `DATABASE_URL`
   - Value: Tu connection string de Neon/Supabase
4. Deploy

**Nota**: El seed NO se ejecuta automáticamente. Ejecútalo localmente antes del deploy.

---

## 📝 Comandos Útiles

```bash
# Desarrollo
pnpm dev              # Iniciar servidor desarrollo

# Base de Datos
pnpm db:push          # Actualizar schema en BD
pnpm db:seed          # Poblar datos iniciales
pnpm db:studio        # Ver BD en navegador (Drizzle Studio)
pnpm db:update-passwords  # Hashear contraseñas

# Producción
pnpm build            # Build para producción
pnpm start            # Iniciar en producción
```
