import Image from "next/image"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Project Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-JvvC92tExRCxWk6UDT6zpoDFmRsV0E.png"
                alt="UCN"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div>
                <h3 className="font-semibold text-foreground">Archivo Digital Roberto Gerstmann</h3>
                <p className="text-sm text-muted-foreground">Universidad Católica del Norte</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Plataforma tecnológica para la visibilización de colecciones patrimoniales basada en inteligencia
              artificial generativa. Proyecto FONDEF IDeA 2025.
            </p>

            {/* Institutional Logos */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 items-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-X124Dlrhoz31dpXD2zLfZAp6HyMa9H.png"
                alt="ANID - Agencia Nacional de Investigación y Desarrollo"
                width={80}
                height={40}
                className="object-contain"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-cIUnW45JPxDHwK18KoUPhVIj1M0r2R.png"
                alt="Facultad de Humanidades - UCN"
                width={50}
                height={50}
                className="object-contain"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-WA3r1ihZOos5zqevQmkY3DeZ3FjuXb.png"
                alt="Escuela de Periodismo - UCN"
                width={50}
                height={50}
                className="object-contain"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-3xD5b92xIMHLTZxom5Cq2CY82GzO3B.png"
                alt="Fondo Roberto Gerstmann - UCN"
                width={60}
                height={30}
                className="object-contain"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-qeL36i4qPgklMHo7q5lKWZAAv91g0H.png"
                alt="DISC - Departamento de Ingeniería de Sistemas y Computación"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/search" className="text-muted-foreground hover:text-primary">
                  Explorar Colecciones
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary">
                  Acerca del Proyecto
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Recursos</h4>

          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2024 Universidad Católica del Norte. Todos los derechos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary">
              Política de Privacidad
            </Link>
            <Link href="/terms" className="hover:text-primary">
              Términos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
