export default function Tentang() {
  return (
    <section id="tentang" className="di-gelap px-tepi bg-tinta py-20 text-white lg:py-28">
      <h2 className="font-tulis text-[clamp(1.625rem,3.300vw,2.750rem)] leading-[1.750] text-balance [-webkit-text-stroke:0.4px]">
        Saat ini kami hanya mengerjakan sekolah
      </h2>
      <div className="mt-10 grid gap-x-16 gap-y-10 text-lg md:grid-cols-2">
        <p className="max-w-[34em]">
          Belum ada versi untuk toko, klinik, atau kantor. Karena itu bahasanya juga bahasa sekolah:
          rapor, RAPBS, wali kelas, UKS, BK. Guru dan staf TU tidak perlu mempelajari istilah baru
          untuk pekerjaan yang sudah mereka kuasai.
        </p>
        <dl className="grid max-w-[34em] grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3">
          <dt className="font-bold text-lampu">Salik</dt>
          <dd>orang yang menempuh jalan.</dd>
          <dt className="font-bold text-lampu">Mubtadi</dt>
          <dd>orang yang baru memulai.</dd>
          <dd className="col-span-2 mt-2">
            Nama ini untuk sekolah yang baru mulai beralih ke digital, dan ingin ditemani dari
            langkah pertama.
          </dd>
        </dl>
      </div>
    </section>
  )
}
