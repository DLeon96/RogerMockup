import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Camera, Sparkles, BookOpen, Brain, ScanSearch, BadgeCheck } from "lucide-react"

export function HeroSection() {
  return (
    <>
      {/* Hero Banner with Institutional Messaging */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-900 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6834_santiago-1959-2-preview-TWZDjD928Uhc89RklAbqIoiCbG7q16.jpeg')",
          }}
        ></div>
        {/* </CHANGE> */}
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="inline-block bg-accent text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              Patrimonio Digital
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Explora el Legado Visual de Roberto Gerstmann
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-8 max-w-3xl text-pretty">
              Descubre más de 47,000 fotografías históricas que documentan Sudamérica entre 1925 y 1964, ahora
              accesibles a través de tecnología de inteligencia artificial.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg px-8">
                <Link href="/search">Explorar Colecciones</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
              >
                <Link href="/about">Conocer el Proyecto</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* </CHANGE> */}

<section className="relative overflow-hidden py-24 bg-gradient-to-br from-background to-muted">

  <div className="container relative mx-auto px-4">
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="mt-2 text-4xl font-semibold text-foreground">Explora el legado con inteligencia transparente</h2>
      <p className="mt-3 text-muted-foreground">
        Accede a fotografías históricas con narrativas generadas y trazabilidad de evidencias.
      </p>
    </div>

    {/* Tarjetas con borde degradado */}
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {/* Archivo */}
      <div className="group relative rounded-xl bg-gradient-to-br from-primary/40 to-accent/40 p-[1px]">
        <div className="h-full rounded-xl border border-border bg-card p-6 transition-all group-hover:shadow-xl">
          <Camera className="mx-auto mb-4 h-8 w-8 text-primary" />
          <h3 className="mb-2 text-center font-semibold text-foreground">Archivo Histórico Único</h3>
          <p className="text-center text-sm text-muted-foreground">
            47,000+ fotos de Chile, Bolivia, Perú y Antártica (1925–1964)
          </p>
        </div>
      </div>

      {/* Metodología ROGER + pipeline IA */}
      <div className="group relative rounded-xl bg-gradient-to-br from-primary/40 to-accent/40 p-[1px]">
        <div className="h-full rounded-xl border border-border bg-card p-6 transition-all group-hover:shadow-xl">
          <Sparkles className="mx-auto mb-4 h-8 w-8 text-accent" />
          <h3 className="mb-2 text-center font-semibold text-foreground">Metodología ROGER</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center justify-center gap-2">
              <ScanSearch className="h-4 w-4 text-primary" /> Detección de objetos (DETR)
            </li>
            <li className="flex items-center justify-center gap-2">
              <Brain className="h-4 w-4 text-primary" /> Coherencia narrativa
            </li>
            <li className="flex items-center justify-center gap-2">
              <BadgeCheck className="h-4 w-4 text-primary" /> Validación humana
            </li>
          </ul>

        </div>
      </div>

      {/* Investigación */}
      <div className="group relative rounded-xl bg-gradient-to-br from-primary/40 to-accent/40 p-[1px]">
        <div className="h-full rounded-xl border border-border bg-card p-6 transition-all group-hover:shadow-xl">
          <BookOpen className="mx-auto mb-4 h-8 w-8 text-secondary" />
          <h3 className="mb-2 text-center font-semibold text-foreground">Investigación FONDEF</h3>
          <p className="text-center text-sm text-muted-foreground">
            Proyecto UCN para visibilizar colecciones patrimoniales con IA.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  )
}
