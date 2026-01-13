"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Car, Menu, X, LayoutDashboard, BookOpen, LogOut, LogIn } from "lucide-react"
import { useState, useEffect } from "react"
import { getCurrentUser, logout } from "@/lib/auth-client"
import type { User } from "@/lib/entities"

export function Navigation() {
  const router = useRouter()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    setCurrentUser(getCurrentUser())
  }, [pathname])

  const handleLogout = () => {
    logout()
    setCurrentUser(null)
    router.push("/")
  }

  const isAdmin = currentUser?.role === "admin"

  return (
    <nav
      className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border"
      aria-label="Navegación principal"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
          >
            <Car className="h-6 w-6 text-primary" aria-hidden="true" />
            <span>Retacar La Aurora</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {isAdmin && (
              <>
                <Link
                  href="/admin/dashboard"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg px-2 py-1 flex items-center gap-2"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Dashboard
                </Link>
                <Link
                  href="/manual"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg px-2 py-1 flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Manual
                </Link>
              </>
            )}
            <Link
              href="/flota"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg px-2 py-1"
            >
              Flota
            </Link>
            {!isAdmin && (
              <>
                <Link
                  href="/contacto"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg px-2 py-1"
                >
                  Contacto
                </Link>
                <Link
                  href="/faq"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg px-2 py-1"
                >
                  FAQ
                </Link>
              </>
            )}

            {currentUser && isAdmin ? (
              <div className="flex items-center gap-3 ml-2">
                <span className="text-sm text-muted-foreground">Hola, {currentUser.name}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-transparent"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Salir
                </Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" asChild className="ml-2">
                <Link href="/login" className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Admin
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {isAdmin && (
                <>
                  <Link
                    href="/admin/dashboard"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1 flex items-center gap-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    Dashboard
                  </Link>
                  <Link
                    href="/manual"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1 flex items-center gap-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Manual
                  </Link>
                </>
              )}
              <Link
                href="/flota"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Flota
              </Link>
              {!isAdmin && (
                <>
                  <Link
                    href="/contacto"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contacto
                  </Link>
                  <Link
                    href="/faq"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    FAQ
                  </Link>
                </>
              )}

              <div className="pt-4 border-t border-border">
                {currentUser ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground px-2">Hola, {currentUser.name}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        handleLogout()
                        setMobileMenuOpen(false)
                      }}
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Salir
                    </Button>
                  </div>
                ) : (
                  <Button variant="ghost" size="sm" asChild className="w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/login" className="flex items-center justify-center gap-2">
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                      Admin
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
