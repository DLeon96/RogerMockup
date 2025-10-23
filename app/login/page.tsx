import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-JvvC92tExRCxWk6UDT6zpoDFmRsV0E.png"
            alt="Universidad Católica del Norte"
            width={80}
            height={80}
            className="mx-auto mb-4 rounded-full"
          />
          <h1 className="text-2xl font-bold text-foreground">Archivo Digital Roberto Gerstmann</h1>
          <p className="text-muted-foreground">Acceso para investigadores</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Iniciar Sesión</CardTitle>
            <CardDescription>Ingresa tus credenciales para acceder a las colecciones completas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input id="email" type="email" placeholder="tu.email@ucn.cl" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" required />
            </div>
            <Button className="w-full">Iniciar Sesión</Button>

            <Separator />

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">¿No tienes cuenta?</p>
              <Button variant="outline" className="w-full bg-transparent">
                Solicitar Acceso de Investigador
              </Button>
            </div>

            <div className="text-center">
              <Link href="/" className="text-sm text-primary hover:underline">
                Volver al inicio
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>Universidad Católica del Norte - Facultad de Humanidades</p>
          <p>Proyecto FONDEF IDeA I+D 2025</p>
        </div>
      </div>
    </div>
  )
}
