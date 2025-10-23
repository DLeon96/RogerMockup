"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Search, Filter, Grid, List, Calendar, MapPin, Download } from "lucide-react"
// ❌ elimina: import Image from "next/image"

// Placeholder simple para toda la sección de resultados
function Placeholder({
  className = "",
  label = "Vista previa no disponible",
}: { className?: string; label?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-muted text-xs text-muted-foreground ${className}`}
      aria-label="placeholder"
      role="img"
    >
      {label}
    </div>
  )
}

const mockResults = [
  { id: 1, title: "Plaza de Armas, La Paz", description: "Vista panorámica...", year: 1928, location: "La Paz, Bolivia", tags: ["Urbano","Plaza","Bolivia"] },
  { id: 2, title: "Campamento Base Sacambaya", description: "Instalación del campamento...", year: 1928, location: "Valle de Sacambaya, Bolivia", tags: ["Expedición","Campamento","Aventura"] },
  { id: 3, title: "Retrato de Minero", description: "Trabajador de minas...", year: 1930, location: "Potosí, Bolivia", tags: ["Retrato","Minería","Trabajo"] },
  { id: 4, title: "Mercado Indígena", description: "Escena de mercado...", year: 1932, location: "Cusco, Perú", tags: ["Mercado","Cultura","Tradición"] },
  { id: 5, title: "Paisaje Andino", description: "Vista de los Andes...", year: 1928, location: "Cordillera de los Andes", tags: ["Paisaje","Montañas","Naturaleza"] },
  { id: 6, title: "Ceremonia Religiosa", description: "Festividad religiosa...", year: 1935, location: "Altiplano, Bolivia", tags: ["Religión","Ceremonia","Comunidad"] },
]

export function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [yearRange, setYearRange] = useState([1920, 1960])
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const allTags = ["Urbano","Plaza","Bolivia","Expedición","Campamento","Aventura","Retrato","Minería","Trabajo","Mercado","Cultura","Tradición","Paisaje","Montañas","Naturaleza","Religión","Ceremonia","Comunidad"]

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="container mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-4">Explorar Colecciones</h1>
        <p className="text-muted-foreground">Busca y filtra a través de más de 47,000 fotografías históricas con análisis de IA</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-80 space-y-6">
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <Filter className="h-5 w-5 mr-2 text-primary" />
              <h3 className="font-semibold text-foreground">Filtros de Búsqueda</h3>
            </div>

            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input type="text" placeholder="Buscar por descripción..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
              </div>
            </div>

            <Separator className="mb-6" />

            <div className="mb-6">
              <label className="text-sm font-medium text-foreground mb-3 block">
                Rango de Años: {yearRange[0]} - {yearRange[1]}
              </label>
              <Slider value={yearRange} onValueChange={setYearRange} min={1920} max={1960} step={1} className="mb-2" />
            </div>

            <Separator className="mb-6" />

            <div className="mb-6">
              <label className="text-sm font-medium text-foreground mb-3 block">Etiquetas Temáticas</label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {allTags.map((tag) => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox id={tag} checked={selectedTags.includes(tag)} onCheckedChange={() => toggleTag(tag)} />
                    <label htmlFor={tag} className="text-sm text-foreground cursor-pointer">{tag}</label>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full bg-transparent" variant="outline">Limpiar Filtros</Button>
          </Card>
        </div>

        {/* Results */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">{mockResults.length} resultados encontrados</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}><Grid className="h-4 w-4" /></Button>
              <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}><List className="h-4 w-4" /></Button>
            </div>
          </div>

          <div className={viewMode === "grid" ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
            {mockResults.map((result) => (
              <Card key={result.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                {viewMode === "grid" ? (
                  <>
                    <div className="relative overflow-hidden rounded-t-lg">
                      {/* Placeholder en vez de Image */}
                      <Placeholder className="w-full h-48 rounded-t-lg" />
                      <div className="absolute top-2 right-2">
                        <Button size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{result.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{result.description}</p>
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center text-xs text-muted-foreground"><Calendar className="h-3 w-3 mr-1" />{result.year}</div>
                        <div className="flex items-center text-xs text-muted-foreground"><MapPin className="h-3 w-3 mr-1" />{result.location}</div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {result.tags.map((tag) => (<Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>))}
                      </div>
                    </CardContent>
                  </>
                ) : (
                  <CardContent className="p-4">
                    <div className="flex space-x-4">
                      {/* Placeholder en lista */}
                      <Placeholder className="rounded flex-shrink-0 h-20 w-[120px]" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{result.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{result.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                          <div className="flex items-center"><Calendar className="h-3 w-3 mr-1" />{result.year}</div>
                          <div className="flex items-center"><MapPin className="h-3 w-3 mr-1" />{result.location}</div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {result.tags.map((tag) => (<Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>))}
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity bg-transparent">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg">Cargar Más Resultados</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
