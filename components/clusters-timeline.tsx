import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ClustersTimeline() {
  const clusters = [
    {
      id: 1,
      title: "Expedición Sacambaya",
      description: "Búsqueda del tesoro jesuita en Bolivia, 1928",
      imageCount: 545,
      themes: ["Exploración", "Bolivia", "Tesoro"],
      timeline: "Marzo - Octubre 1928",
    },
    {
      id: 2,
      title: "Paisajes Andinos",
      description: "Documentación de la geografía del norte de Chile",
      imageCount: 1200,
      themes: ["Paisaje", "Andes", "Geografía"],
      timeline: "1920-1940",
    },
    {
      id: 3,
      title: "Vida Urbana",
      description: "Retratos de la sociedad chilena de principios del siglo XX",
      imageCount: 800,
      themes: ["Sociedad", "Urbano", "Retratos"],
      timeline: "1925-1950",
    },
  ]

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Análisis Visual con IA</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Utilizando algoritmos de aprendizaje automático, hemos identificado patrones temáticos y construido líneas
            de tiempo coherentes a partir de las fotografías históricas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {clusters.map((cluster) => (
            <Card key={cluster.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="aspect-video bg-gray-200 rounded-lg mb-4 relative overflow-hidden">
                  <Image
                    src={`/historical-photography-.jpg?key=10w88&key=4dtpx&height=200&width=300&query=historical+photography+${cluster.title.toLowerCase()}`}
                    alt={cluster.title}
                    fill
                    className="object-cover filter grayscale contrast-125 brightness-75 invert"
                  />
                </div>
                <CardTitle className="text-xl">{cluster.title}</CardTitle>
                <CardDescription>{cluster.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Fotografías:</span>
                    <span className="font-semibold">{cluster.imageCount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Período:</span>
                    <span className="font-semibold">{cluster.timeline}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {cluster.themes.map((theme) => (
                      <Badge key={theme} variant="secondary" className="text-xs">
                        {theme}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Timeline Visualization */}
        <div className="bg-white rounded-lg p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Línea de Tiempo de la Expedición Sacambaya
          </h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-emerald-600"></div>
            <div className="space-y-8">
              {[
                { date: "Marzo 1928", event: "Partida desde Liverpool", side: "left" },
                { date: "Abril 1928", event: "Llegada a Bolivia", side: "right" },
                { date: "Mayo-Agosto 1928", event: "Exploración del Valle Sacambaya", side: "left" },
                { date: "Septiembre 1928", event: "Excavaciones intensivas", side: "right" },
                { date: "Octubre 1928", event: "Fin de la expedición", side: "left" },
              ].map((item, index) => (
                <div key={index} className={`flex items-center ${item.side === "right" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-1/2 ${item.side === "right" ? "text-right pr-8" : "text-left pl-8"}`}>
                    <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                      <div className="font-semibold text-emerald-800">{item.date}</div>
                      <div className="text-gray-700">{item.event}</div>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-emerald-600 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
