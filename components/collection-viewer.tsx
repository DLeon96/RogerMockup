"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Download,
  Share2,
  Calendar,
  MapPin,
  Camera,
  Sparkles,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react"
import Image from "next/image"

interface CollectionViewerProps {
  collectionId: string
}

const mockCollection = {
  id: "sacambaya-expedition",
  title: "Expedición de Sacambaya (1928)",
  description:
    "Documentación fotográfica completa de la expedición en busca del tesoro jesuita perdido en el valle de Sacambaya, Bolivia. Esta colección representa uno de los registros visuales más completos de una expedición de búsqueda de tesoros del siglo XX.",
  year: "1928",
  location: "Valle de Sacambaya, Bolivia",
  photographer: "Roberto Gerstmann",
  totalImages: 156,
  tags: ["Expedición", "Bolivia", "Tesoro", "Aventura", "Historia"],
  aiNarrative: `La Expedición de Sacambaya de 1928, documentada meticulosamente por el fotógrafo alemán Roberto Gerstmann, representa una fascinante crónica visual de la búsqueda del legendario tesoro jesuita en Bolivia. 

Las fotografías revelan una narrativa épica que comienza con escenas marítimas tranquilas, capturando el océano sereno y la topografía costera mientras la expedición británica se aproximaba a su destino. A bordo del barco, la tripulación se muestra en un momento de camaradería y preparación, seguido de una breve estancia en un puerto fluvial que indica la integración de diferentes modos de transporte.

Al llegar al Valle de Sacambaya, la expedición enfrentó el terreno accidentado del valle, vadeando ríos y navegando por paisajes montañosos, atravesando densos matorrales. Las fotografías capturan la naturaleza desafiante de su viaje, destacando tanto los obstáculos físicos como logísticos encontrados.

A medida que la expedición progresaba, la carga de transportar maquinaria pesada a través del valle seco es evidente, reflejando la mezcla de esperanza y dificultad. Se capturan momentos de descanso y esfuerzos mecánicos, así como actividades industriosas en medio de ruinas naturales, subrayando la dependencia de la expedición en la tecnología de la época.

Las imágenes finales se centran en la excavación y el trabajo manual involucrado en la búsqueda del tesoro, ambientado en un telón de fondo de paisajes naturales e históricos. Esta narrativa, tejida a través de las fotografías de Gerstmann, cuenta una historia de determinación, desafío y el espíritu humano perdurable en la búsqueda de tesoros históricos.`,
  currentImage: {
    id: 1,
    title: "Campamento Base en el Valle",
    description: "Vista del campamento principal establecido por la expedición en el valle de Sacambaya",
    url: "/1928-expedition-camp-tents-bolivia-valley-mountain.jpg",
    metadata: {
      date: "Octubre 1928",
      location: "Valle de Sacambaya, Bolivia",
      technique: "Fotografía en placa de vidrio",
      dimensions: "18 x 24 cm",
    },
  },
}

export function CollectionViewer({ collectionId }: CollectionViewerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [activeTab, setActiveTab] = useState("image")

  return (
    <div className="container mx-auto px-4">
      {/* Collection Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
          <span>Colecciones</span>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{mockCollection.title}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{mockCollection.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {mockCollection.year}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {mockCollection.location}
              </div>
              <div className="flex items-center">
                <Camera className="h-4 w-4 mr-1" />
                {mockCollection.totalImages} imágenes
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Compartir
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Descargar
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="image">Visualización</TabsTrigger>
              <TabsTrigger value="narrative">Narrativa IA</TabsTrigger>
              <TabsTrigger value="timeline">Línea de Tiempo</TabsTrigger>
            </TabsList>

            <TabsContent value="image" className="mt-6">
              <Card>
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={mockCollection.currentImage.url || "/placeholder.svg"}
                      alt={mockCollection.currentImage.title}
                      width={800}
                      height={600}
                      className="w-full h-auto rounded-t-lg"
                    />

                    {/* Image Controls */}
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <Button size="sm" variant="secondary" className="bg-background/90">
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="bg-background/90">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Navigation */}
                    <div className="absolute inset-y-0 left-4 flex items-center">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-background/90"
                        onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute inset-y-0 right-4 flex items-center">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-background/90"
                        onClick={() =>
                          setCurrentImageIndex(Math.min(mockCollection.totalImages - 1, currentImageIndex + 1))
                        }
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{mockCollection.currentImage.title}</h3>
                    <p className="text-muted-foreground mb-4">{mockCollection.currentImage.description}</p>

                    <div className="text-sm text-muted-foreground">
                      Imagen {currentImageIndex + 1} de {mockCollection.totalImages}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="narrative" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-accent" />
                    Narrativa Generada por IA
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none text-foreground">
                    {mockCollection.aiNarrative.split("\n\n").map((paragraph, index) => (
                      <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="flex space-x-2">
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Descargar Narrativa
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Compartir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-primary" />
                    Línea de Tiempo de la Expedición
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      {
                        date: "Marzo 1928",
                        event: "Partida desde Liverpool",
                        description: "La expedición inicia su viaje marítimo",
                      },
                      {
                        date: "Abril 1928",
                        event: "Llegada a Sudamérica",
                        description: "Arribo a puertos sudamericanos",
                      },
                      {
                        date: "Mayo 1928",
                        event: "Viaje terrestre",
                        description: "Travesía hacia el interior de Bolivia",
                      },
                      {
                        date: "Junio 1928",
                        event: "Establecimiento del campamento",
                        description: "Instalación en el valle de Sacambaya",
                      },
                      {
                        date: "Julio-Septiembre 1928",
                        event: "Búsqueda activa",
                        description: "Excavaciones y exploración del área",
                      },
                      { date: "Octubre 1928", event: "Conclusión", description: "Finalización de la expedición" },
                    ].map((item, index) => (
                      <div key={index} className="flex space-x-4">
                        <div className="flex-shrink-0 w-24 text-sm font-medium text-primary">{item.date}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{item.event}</h4>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Metadata Sidebar */}
        <div className="space-y-6">
          {/* Image Metadata */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Metadatos de la Imagen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Fecha</label>
                <p className="text-sm text-foreground">{mockCollection.currentImage.metadata.date}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Ubicación</label>
                <p className="text-sm text-foreground">{mockCollection.currentImage.metadata.location}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Técnica</label>
                <p className="text-sm text-foreground">{mockCollection.currentImage.metadata.technique}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Dimensiones</label>
                <p className="text-sm text-foreground">{mockCollection.currentImage.metadata.dimensions}</p>
              </div>
            </CardContent>
          </Card>

          {/* Collection Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Información de la Colección</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{mockCollection.description}</p>

              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Fotógrafo</label>
                  <p className="text-sm text-foreground">{mockCollection.photographer}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Total de Imágenes</label>
                  <p className="text-sm text-foreground">{mockCollection.totalImages}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Etiquetas</label>
                <div className="flex flex-wrap gap-2">
                  {mockCollection.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Virtual Library Location */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ubicación en Biblioteca Virtual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg">
                <div className="text-center text-muted-foreground">
                  <BookOpen className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-sm">Vista interactiva de la ubicación física del archivo</p>
                  <Button size="sm" className="mt-2">
                    Ver en Biblioteca Virtual
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
