import { Header } from "@/components/header"
import { CollectionViewer } from "@/components/collection-viewer"
import { Footer } from "@/components/footer"

export default function CollectionPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8">
        <CollectionViewer collectionId={params.id} />
      </main>
      <Footer />
    </div>
  )
}
