import { User } from "./entities"

/**
 * Funciones de autenticación del lado del cliente
 * Estas funciones solo manejan localStorage y no acceden a la base de datos
 */

/**
 * Logout - Eliminar usuario de localStorage
 */
export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("currentUser")
  }
}

/**
 * Get current user - Obtener usuario de localStorage
 */
export function getCurrentUser(): User | null {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("currentUser")
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
  }
  return null
}

/**
 * Guardar usuario en localStorage
 */
export function saveCurrentUser(user: User) {
  if (typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(user))
  }
}

/**
 * Verificar si el usuario actual es admin
 */
export function isAdmin(): boolean {
  const user = getCurrentUser()
  return user?.role === "admin"
}

/**
 * Verificar si hay un usuario autenticado
 */
export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}
