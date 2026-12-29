import { useState } from 'react'
import DaftarModul from './components/DaftarModul'
import FormDemo from './components/FormDemo'
import Hero from './components/Hero'
import Sehari from './components/Sehari'
import Tentang from './components/Tentang'
import type { IdBidang } from './data/modul'

export default function App() {
  const [pilihan, setPilihan] = useState<ReadonlySet<IdBidang>>(new Set())

  return (
    <>
      <main>
        <Hero />
        <DaftarModul pilihan={pilihan} onPilihan={setPilihan} />
        <Sehari />
        <Tentang />
        <FormDemo pilihan={pilihan} />
      </main>
      <footer className="di-gelap px-tepi flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 bg-tinta py-9 text-white">
        <p>
          <span className="font-bold">Salik Mubtadi Digital</span>
          <span className="block">Sistem digital untuk sekolah</span>
        </p>
        <nav aria-label="Kaki halaman" className="flex flex-wrap gap-x-7 gap-y-2">
          <a href="#modul" className="py-1 underline-offset-4 hover:underline">Paket dan harga</a>
          <a href="#sehari" className="py-1 underline-offset-4 hover:underline">Sehari di sekolah</a>
          <a href="#tentang" className="py-1 underline-offset-4 hover:underline">Tentang kami</a>
          <a href="#demo" className="py-1 underline-offset-4 hover:underline">Minta demo</a>
        </nav>
      </footer>
    </>
  )
}
