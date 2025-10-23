import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MapPin, Camera, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function MapaPage() {
  const expediciones = [
    {
      region: "Desierto de Atacama",
      lat: "-23.5",
      lng: "-69.2",
      periodo: "1930-1945",
      fotografias: 450,
      descripcion: "Expediciones al desierto más árido del mundo, documentando paisajes, minería y vida local",
      lugares: ["San Pedro de Atacama", "Calama", "Antofagasta", "Valle de la Luna"],
    },
    {
      region: "Valparaíso",
      lat: "-33.0",
      lng: "-71.6",
      periodo: "1925-1950",
      fotografias: 320,
      descripcion: "Registro urbano del puerto principal de Chile, arquitectura y vida cotidiana",
      lugares: ["Puerto", "Cerros", "Plaza Sotomayor", "Ascensores"],
    },
    {
      region: "Isla de Pascua",
      lat: "-27.1",
      lng: "-109.3",
      periodo: "1938",
      fotografias: 180,
      descripcion: "Documentación de los moai, cultura Rapa Nui y paisajes volcánicos",
      lugares: ["Rano Raraku", "Ahu Tongariki", "Hanga Roa", "Orongo"],
    },
    {
      region: "Zona Central",
      lat: "-33.4",
      lng: "-70.6",
      periodo: "1925-1960",
      fotografias: 280,
      descripcion: "Santiago y alrededores, desarrollo urbano y transformación social",
      lugares: ["Santiago Centro", "Cajón del Maipo", "Valparaíso", "Viña del Mar"],
    },
    {
      region: "Norte Chico",
      lat: "-29.9",
      lng: "-71.2",
      periodo: "1932-1948",
      fotografias: 210,
      descripcion: "Valles transversales, minería del cobre y comunidades agrícolas",
      lugares: ["La Serena", "Coquimbo", "Ovalle", "Elqui"],
    },
    {
      region: "Araucanía",
      lat: "-38.7",
      lng: "-72.6",
      periodo: "1935-1955",
      fotografias: 190,
      descripcion: "Pueblos originarios mapuche, paisajes del sur y vida rural",
      lugares: ["Temuco", "Villarrica", "Pucón", "Comunidades Mapuche"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Mapa de Expediciones</h1>
            <p className="text-lg text-muted-foreground">
              Explora las rutas y ubicaciones documentadas por Roberto Gerstmann durante sus expediciones fotográficas
              por Chile entre 1925 y 1964.
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="mb-12 bg-slate-100 rounded-lg overflow-hidden border border-border">
            <div className="relative h-[500px] bg-gradient-to-br from-blue-100 to-slate-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-xl font-semibold text-foreground mb-2">Mapa Interactivo</p>
                <p className="text-muted-foreground">
                  Visualización geográfica de las expediciones de Roberto Gerstmann
                </p>
              </div>
              {/* Simulated map markers */}
              <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-accent rounded-full animate-pulse" />
              <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-accent rounded-full animate-pulse" />
              <div className="absolute top-2/3 left-1/2 w-4 h-4 bg-accent rounded-full animate-pulse" />
              <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-accent rounded-full animate-pulse" />
            </div>
          </div>

          {/* Expeditions List */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Regiones Documentadas</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {expediciones.map((exp, idx) => (
                <Card key={idx} className="border-border hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{exp.region}</CardTitle>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {exp.periodo}
                          </span>
                          <span className="flex items-center gap-1">
                            <Camera className="h-4 w-4" />
                            {exp.fotografias} fotos
                          </span>
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        <MapPin className="h-3 w-3 mr-1" />
                        Ver en mapa
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{exp.descripcion}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.lugares.map((lugar, lugarIdx) => (
                        <Badge key={lugarIdx} variant="outline" className="text-xs">
                          {lugar}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-xl font-semibold text-foreground mb-2">Datos Geográficos</h3>
            <p className="text-muted-foreground">
              Las coordenadas y ubicaciones han sido reconstruidas a partir de los registros originales de Gerstmann,
              documentos históricos y análisis de las fotografías. Este mapa representa aproximadamente 1,630
              fotografías georreferenciadas de un total de más de 3,000 imágenes del archivo.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
