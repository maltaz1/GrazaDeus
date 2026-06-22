import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Sobre from '@/components/Sobre'
import Menu from '@/components/Menu'
import Avaliacoes from '@/components/Avaliacoes'
import Reservas from '@/components/Reservas'
import Localizacao from '@/components/Localizacao'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Sobre />
      <Menu />
      <Avaliacoes />
      <Reservas />
      <Localizacao />
      <Footer />
    </main>
  )
}
