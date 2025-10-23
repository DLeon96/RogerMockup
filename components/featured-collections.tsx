"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const featuredCollections = [
  {
    id: "sacambaya-expedition",
    title: "Expedición de Sacambaya",
    subtitle: "Bolivia, 1928",
    description:
      "La fallida búsqueda del tesoro jesuita en Bolivia documentada por Gerstmann. Caso de estudio del proyecto ROGER con 545 negativos analizados mediante IA.",
    imageCount: 545,
    year: "1928",
    location: "Bolivia - Valle de Sacambaya",
    tags: ["Expedición", "Bolivia", "Tesoro Jesuita"],
  },
  {
    id: "northern-chile-landscapes",
    title: "Paisajes del Norte de Chile",
    subtitle: "Antofagasta, 1930-1950",
    description:
      "Documentación visual del desierto de Atacama y la región minera durante las décadas de industrialización del país.",
    imageCount: 3200,
    year: "1930-1950",
    location: "Norte de Chile - Antofagasta",
    tags: ["Desierto", "Minería", "Paisajes"],
  },
  {
    id: "antarctic-expeditions",
    title: "Expediciones Antárticas",
    subtitle: "Antártida, 1940-1960",
    description:
      "Registro único de tres viajes a la Antártida, un logro extraordinario para la época que documenta paisajes inexplorados.",
    imageCount: 892,
    year: "1940-1960",
    location: "Antártida",
    tags: ["Antártida", "Exploración", "Paisajes Polares"],
  },
  {
    id: "easter-island-juan-fernandez",
    title: "Islas del Pacífico",
    subtitle: "Isla de Pascua, 1935-1955",
    description:
      "Documentación de Isla de Pascua y Juan Fernández, capturando la cultura y geografía de estos territorios remotos.",
    imageCount: 756,
    year: "1935-1955",
    location: "Isla de Pascua, Juan Fernández",
    tags: ["Islas", "Cultura", "Moai"],
  },
  {
    id: "indigenous-communities",
    title: "Pueblos Originarios",
    subtitle: "Chile, Perú, Bolivia, 1925-1964",
    description:
      "Registro antropológico de comunidades indígenas de Chile, Perú y Bolivia, preservando tradiciones y formas de vida.",
    imageCount: 1450,
    year: "1925-1964",
    location: "Chile, Perú, Bolivia",
    tags: ["Etnografía", "Pueblos Originarios", "Tradiciones"],
  },
  {
    id: "urban-development",
    title: "Chile en Transformación",
    subtitle: "Ciudades principales, 1925-1964",
    description: "Testimonio visual del proceso de modernización e industrialización de Chile durante el siglo XX.",
    imageCount: 2100,
    year: "1925-1964",
    location: "Chile - Ciudades principales",
    tags: ["Modernización", "Ciudades", "Industria"],
  },
]

export function FeaturedCollections() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + itemsPerPage >= featuredCollections.length ? 0 : prev + itemsPerPage))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - itemsPerPage < 0 ? Math.max(0, featuredCollections.length - itemsPerPage) : prev - itemsPerPage,
    )
  }

  const visibleCollections = featuredCollections.slice(currentIndex, currentIndex + itemsPerPage)

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Colecciones Digitales</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explora las colecciones más significativas del Fondo Roberto Gerstmann, organizadas temáticamente con
            narrativas generadas por inteligencia artificial que revelan nuevas perspectivas históricas
          </p>
        </div>
        {/* </CHANGE> */}

        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {visibleCollections.map((collection) => (
              <Card className="h-full border-2 border-slate-200 hover:border-primary hover:shadow-xl transition-all duration-300 overflow-hidden bg-white">
                {/* Image placeholder with icon */}
                <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 h-72 flex items-center justify-center group-hover:from-slate-200 group-hover:via-slate-100 group-hover:to-slate-200 transition-all duration-500">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(148,163,184,0.1),transparent_50%)]"></div>
                  <ImageIcon className="h-32 w-32 text-slate-300 group-hover:scale-110 group-hover:text-slate-400 transition-all duration-500 relative z-10" />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-primary text-white text-sm px-4 py-1.5 font-semibold shadow-lg">
                      {collection.imageCount.toLocaleString()} fotografías
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-4 pt-6 px-6">
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2 leading-tight">
                    {collection.title}
                  </CardTitle>
                  <p className="text-sm font-semibold text-accent uppercase tracking-wide mb-3">
                    {collection.subtitle}
                  </p>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {collection.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-6 pb-6">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {collection.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs border-slate-300 text-slate-600 group-hover:border-primary group-hover:text-primary transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center text-primary font-semibold group-hover:gap-3 gap-2 transition-all">
                    Visita Colección Digital
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {/* </CHANGE> */}

          <div className="flex justify-center items-center gap-6">
            <Button
              onClick={prevSlide}
              variant="outline"
              size="icon"
              className="h-14 w-14 rounded-full border-2 border-slate-300 hover:border-primary hover:bg-primary hover:text-white transition-all disabled:opacity-30 bg-transparent"
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <div className="flex gap-3">
              {Array.from({ length: Math.ceil(featuredCollections.length / itemsPerPage) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index * itemsPerPage)}
                  className={`h-3 rounded-full transition-all ${Math.floor(currentIndex / itemsPerPage) === index
                      ? "w-12 bg-primary"
                      : "w-3 bg-slate-300 hover:bg-slate-400"
                    }`}
                  aria-label={`Ir a página ${index + 1}`}
                />
              ))}
            </div>

            <Button
              onClick={nextSlide}
              variant="outline"
              size="icon"
              className="h-14 w-14 rounded-full border-2 border-slate-300 hover:border-primary hover:bg-primary hover:text-white transition-all disabled:opacity-30 bg-transparent"
              disabled={currentIndex + itemsPerPage >= featuredCollections.length}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
          {/* </CHANGE> */}
        </div>


        <div className="text-center">
          <br />
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
          >
            <Link href="/search">
              Ver Todas las Colecciones
       
            </Link>
          </Button>
        </div>
      </div>

    </section>
  )
}
