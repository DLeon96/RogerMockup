import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Globe, Landmark } from "lucide-react"

export function ComparativeTimeline() {
  const eventos = [
    {
      year: 1925,
      gerstmann: "Llegada de Roberto Gerstmann a Chile",
      mundial: "Exposición Internacional de Artes Decorativas en París",
      chile: "Constitución de 1925 promulgada por Arturo Alessandri",
    },
    {
      year: 1930,
      gerstmann: "Primera expedición al Desierto de Atacama",
      mundial: "Gran Depresión afecta economías mundiales",
      chile: "Caída de Carlos Ibáñez del Campo",
    },
    {
      year: 1935,
      gerstmann: "Expediciones a la Araucanía y documentación mapuche",
      mundial: "Alemania Nazi promulga Leyes de Núremberg",
      chile: "Gobierno de Arturo Alessandri Palma (segundo periodo)",
    },
    {
      year: 1938,
      gerstmann: "Expedición histórica a Isla de Pascua",
      mundial: "Anexión de Austria por Alemania (Anschluss)",
      chile: "Elección de Pedro Aguirre Cerda, Frente Popular",
    },
    {
      year: 1945,
      gerstmann: "Documentación de Valparaíso y desarrollo urbano",
      mundial: "Fin de la Segunda Guerra Mundial",
      chile: "Gabriel González Videla elegido presidente",
    },
    {
      year: 1950,
      gerstmann: "Registro fotográfico de la industrialización chilena",
      mundial: "Inicio de la Guerra de Corea",
      chile: "Censo nacional: Chile alcanza 6 millones de habitantes",
    },
    {
      year: 1960,
      gerstmann: "Últimas expediciones al Norte Grande",
      mundial: "Independencia de 17 países africanos",
      chile: "Terremoto de Valdivia, el más fuerte registrado",
    },
    {
      year: 1964,
      gerstmann: "Fallecimiento de Roberto Gerstmann en Santiago",
      mundial: "Guerra de Vietnam se intensifica",
      chile: "Eduardo Frei Montalva elegido presidente",
    },
  ]

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Línea de Tiempo Comparativa</h2>
            <p className="text-lg text-muted-foreground">
              Las expediciones de Roberto Gerstmann en el contexto de los acontecimientos históricos de Chile y el mundo
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 hidden lg:block" />

            <div className="space-y-12">
              {eventos.map((evento, idx) => (
                <div key={idx} className="relative">
                  {/* Year marker */}
                  <div className="flex justify-center mb-6">
                    <div className="bg-primary text-white px-6 py-2 rounded-full font-bold text-xl shadow-lg z-10">
                      {evento.year}
                    </div>
                  </div>

                  {/* Events grid */}
                  <div className="grid lg:grid-cols-3 gap-4">
                    {/* Gerstmann */}
                    <Card className="border-2 border-accent bg-white">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Camera className="h-5 w-5 text-accent" />
                          <Badge variant="secondary" className="bg-accent/10 text-accent">
                            Gerstmann
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-foreground">{evento.gerstmann}</p>
                      </CardContent>
                    </Card>

                    {/* Chile */}
                    <Card className="border-2 border-primary bg-white">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Landmark className="h-5 w-5 text-primary" />
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            Chile
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-foreground">{evento.chile}</p>
                      </CardContent>
                    </Card>

                    {/* Mundial */}
                    <Card className="border-2 border-slate-400 bg-white">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Globe className="h-5 w-5 text-slate-600" />
                          <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                            Mundial
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-foreground">{evento.mundial}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
