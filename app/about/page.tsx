import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Acerca del Proyecto ROGER</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Plataforma Tecnológica para la Visibilización de Colecciones Patrimoniales Basada en Inteligencia Artificial
            Generativa
          </p>
        </div>

        {/* Roberto Gerstmann Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">El Legado de Roberto Gerstmann</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Roberto Gerstmann (1896-1964) fue un fotógrafo e ingeniero de origen alemán-ruso que recorrió Chile
                entre 1925 y 1964, documentando paisajes, personas y acontecimientos del país con una perspectiva única.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                En 1964, Gerstmann donó más de 47,000 imágenes a la entonces Universidad del Norte (hoy UCN), material
                que incluye fotografías del Norte de Chile, la Antártida, Isla de Pascua, Juan Fernández, y países como
                Perú y Bolivia.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Su trabajo fotográfico se enfocó principalmente en lo patrimonial, con imágenes antropológicas de
                pueblos originarios y paisajes que mostraban a Chile como un país en proceso de industrialización
                durante las décadas del 30 y 40.
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fig08-01-7pEXkZcG5AJKBXReXld64CWtQIAEGl.jpg"
                alt="Retrato de Roberto M. Gerstmann, ca. 1930"
                width={350}
                height={450}
                className="rounded-lg shadow-lg grayscale"
              />

            </div>
          </div>
        </section>


        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Equipo de Investigación</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <h3 className="font-semibold mb-2">Mauricio Matus Barraza</h3>
                <p className="text-sm text-muted-foreground mb-2">Escuela de Periodismo, UCN</p>
                <p className="text-xs text-muted-foreground">
                  Magíster en Cine Documental, autor del documental "La última fotografía de Roberto Gerstmann"
                </p>
              </CardContent>
            </Card>
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <h3 className="font-semibold mb-2">Brian Keith Norambuena</h3>
                <p className="text-sm text-muted-foreground mb-2">Investigador en IA</p>
                <p className="text-xs text-muted-foreground">
                  Secretario de Investigación y Desarrollo Tecnológico
                </p>
              </CardContent>
            </Card>
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <h3 className="font-semibold mb-2">Claudio Meneses Villegas</h3>
                <p className="text-sm text-muted-foreground mb-2">Director del Proyecto</p>
                <p className="text-xs text-muted-foreground">Investigador principal del proyecto FONDEF IDeA</p>
              </CardContent>
            </Card>
              <Card className="p-6 text-center">
              <CardContent className="p-0">
                <h3 className="font-semibold mb-2">Diego Patricio Urrutia Astorga</h3>
                <p className="text-sm text-muted-foreground mb-2">Diseñar proceso metodológico interactivo</p>
                <p className="text-xs text-muted-foreground">Magíster en ingeniería informática</p>
              </CardContent>
            </Card>
              <Card className="p-6 text-center">
              <CardContent className="p-0">
                <h3 className="font-semibold mb-2">Persona parte del proyecto 1</h3>
                <p className="text-sm text-muted-foreground mb-2">Director del Proyecto</p>
                <p className="text-xs text-muted-foreground"></p>
              </CardContent>
            </Card>
              <Card className="p-6 text-center">
              <CardContent className="p-0">
                <h3 className="font-semibold mb-2">Persona parte del proyecto 2</h3>
                <p className="text-sm text-muted-foreground mb-2"></p>
                <p className="text-xs text-muted-foreground"></p>
              </CardContent>
            </Card>
            
          </div>
        </section>

        {/* Institutional Partners */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Instituciones Participantes</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-JvvC92tExRCxWk6UDT6zpoDFmRsV0E.png"
              alt="Universidad Católica del Norte"
              width={80}
              height={80}
              className="object-contain"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-cIUnW45JPxDHwK18KoUPhVIj1M0r2R.png"
              alt="Facultad de Humanidades"
              width={80}
              height={80}
              className="object-contain"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-WA3r1ihZOos5zqevQmkY3DeZ3FjuXb.png"
              alt="Escuela de Periodismo"
              width={80}
              height={80}
              className="object-contain"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-qeL36i4qPgklMHo7q5lKWZAAv91g0H.png"
              alt="DISC UCN"
              width={80}
              height={80}
              className="object-contain"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/imagen-X124Dlrhoz31dpXD2zLfZAp6HyMa9H.png"
              alt="ANID"
              width={100}
              height={60}
              className="object-contain"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
