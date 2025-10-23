import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, User, Search } from "lucide-react"

export function Header() {
  return (
    <>
      <div className="bg-slate-600 text-white text-sm py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-end items-center space-x-4">
            <Link href="/ayuda" className="hover:text-slate-200">
              Ayuda
            </Link>
            <Link href="/contacto" className="hover:text-slate-200">
              Contacto
            </Link>
            <Link href="/english" className="hover:text-slate-200">
              English
            </Link>
          </div>
        </div>
      </div>

      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-YF8g6vcurCfJFXj5AOkFVEBkpAxXcW.png"
                  alt="Universidad Católica del Norte"
                  className="w-12 h-12"
                />
                <div className="hidden md:block">
                  <h1 className="text-xl font-bold text-primary">Fondo Roberto Gerstmann</h1>
                  <p className="text-sm text-muted-foreground">Universidad Católica del Norte</p>
                </div>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Buscar en el archivo..."
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Login Button */}
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                <Link href="/login">
                  <User className="h-4 w-4 mr-2" />
                  Iniciar Sesión
                </Link>
              </Button>

              {/* Mobile Menu */}
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-8 py-3">
            <Link href="/" className="hover:text-blue-200 transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/search" className="hover:text-blue-200 transition-colors">
              Colecciones Digitales
            </Link>
            <Link href="/mapa" className="hover:text-blue-200 transition-colors">
              Mapa
            </Link>
            <Link href="/investigacion" className="hover:text-blue-200 transition-colors">
              Investigación
            </Link>
            <Link href="/about" className="hover:text-blue-200 transition-colors">
              Acerca del Proyecto
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
