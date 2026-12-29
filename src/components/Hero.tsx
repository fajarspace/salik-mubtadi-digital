export default function Hero() {
  return (
    <>
      <header className="px-tepi flex items-center justify-between gap-4 bg-white py-4">
        <a href="#" className="text-lg leading-tight font-bold min-[360px]:whitespace-nowrap">
          Salik Mubtadi Digital
        </a>
        <nav aria-label="Utama" className="flex items-center gap-7 font-medium">
          <a href="#modul" className="hidden whitespace-nowrap underline-offset-4 hover:underline lg:block">Paket dan harga</a>
          <a href="#sehari" className="hidden whitespace-nowrap underline-offset-4 hover:underline lg:block">Sehari di sekolah</a>
          <a href="#tentang" className="hidden whitespace-nowrap underline-offset-4 hover:underline lg:block">Tentang kami</a>
          <a href="#demo" className="rounded-md bg-merah px-4 py-2.5 font-semibold whitespace-nowrap text-white hover:bg-[#9c1825]">
            Minta demo
          </a>
        </nav>
      </header>

      <section className="di-gelap grid bg-tinta text-white lg:min-h-[min(36rem,calc(100svh-5rem))] lg:grid-cols-[minmax(0,1fr)_50vw] xl:grid-cols-[minmax(0,1fr)_52vw]">
        <div className="px-tepi flex flex-col justify-center py-14 lg:py-16 lg:pr-14">
          <h1 className="max-w-[13em] text-[clamp(2.250rem,4.200vw,3.500rem)] leading-[1.080] font-bold tracking-[-0.020em] text-balance">
            Sistem digital untuk mengelola sekolah
          </h1>
          <p className="mt-5 max-w-[32em] text-lg">
            Salik Mubtadi Digital menyediakan sistem untuk sekolah, madrasah, dan pesantren. Urusan
            akademik, kesiswaan, keuangan, dan manajemen tersambung di satu tempat.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-semibold">
            <a href="#demo" className="rounded-md bg-white px-7 py-3.5 text-tinta hover:bg-kuitansi">
              Minta demo
            </a>
            <a href="#modul" className="py-2 underline underline-offset-[6px] hover:decoration-2">
              Lihat paket dan harga
            </a>
          </div>
        </div>
        {/* Foto sementara: Abdul Hady, pexels.com/photo/40523894. Ganti dengan foto sendiri di public/foto-sekolah.webp */}
        <div className="relative aspect-[4/3] lg:aspect-auto">
          <img
            src="/foto-sekolah.webp"
            alt="Dua siswi berseragam putih abu-abu tersenyum, salah satunya menunjuk ke kiri"
            width={1900}
            height={1267}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[18%_30%] lg:object-[55%_30%] xl:object-[18%_30%]"
          />
        </div>
      </section>
    </>
  )
}
