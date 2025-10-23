import { Header } from "@/components/header"
import { SearchInterface } from "@/components/search-interface"
import { Footer } from "@/components/footer"

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8">
        <SearchInterface />
      </main>
      <Footer />
    </div>
  )
}
