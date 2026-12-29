import { ambilModul } from '../data/modul'

/* Warna kolom jam mengikuti langit pada jam itu. */
const CATATAN = [
  { jam: '06.50', langit: 'bg-[#ffe08a]', isi: 'Naila masuk kelas dan diabsen.', modul: 'kehadiran', lihat: 'Wali kelas, orang tua' },
  { jam: '09.40', langit: 'bg-[#bfe9f5]', isi: 'Membeli roti Rp5.000 di kantin dengan saldonya.', modul: 'kantin', lihat: 'Orang tua, bendahara' },
  { jam: '10.25', langit: 'bg-[#8fd6ee]', isi: 'Pusing, lalu beristirahat di UKS selama satu jam pelajaran.', modul: 'uks', lihat: 'Petugas UKS, wali kelas, orang tua' },
  { jam: '13.15', langit: 'bg-[#8fd6ee]', isi: 'Menyetor hafalan An-Naba ayat 1 sampai 10.', modul: 'tahfizh', lihat: 'Guru tahfizh, orang tua' },
  { jam: '15.35', langit: 'bg-[#f7b267]', isi: 'Ayahnya tiba di gerbang dan Naila dipanggil keluar.', modul: 'penjemputan', lihat: 'Guru piket, orang tua' },
  { jam: '19.30', langit: 'bg-tinta text-white', isi: 'Di rumah, ibunya membaca catatan hari itu dari ponsel.', modul: 'mobile', lihat: 'Orang tua' },
]

export default function Sehari() {
  return (
    <section id="sehari" className="px-tepi bg-langit py-16 lg:py-24">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)]">
        <div>
          <h2 className="text-[clamp(2rem,3.400vw,2.750rem)] leading-[1.080] font-bold tracking-[-0.020em] text-balance">
            Dicatat sekali, terbaca oleh yang perlu
          </h2>
          <p className="mt-5 max-w-[32em] text-lg">
            Dulu catatan seperti ini ditulis di buku penghubung dan dibawa pulang di dalam tas. Di
            sini tiap petugas cukup mencatat bagiannya, dan orang tua membacanya di hari yang sama.
          </p>
        </div>

        <div className="bg-white">
          <h3 className="border-b-2 border-merah px-5 py-4 text-xl leading-snug font-bold text-balance sm:px-7">
            Buku penghubung Naila, kelas 5
          </h3>
          <ol>
            {CATATAN.map((c) => (
              <li key={c.jam} className="grid grid-cols-[5.250rem_minmax(0,1fr)] border-b border-[#9cc4e4] last:border-b-0 sm:grid-cols-[7.500rem_minmax(0,1fr)]">
                <time className={`${c.langit} grid place-items-center text-xl font-bold tabular-nums sm:text-[1.750rem]`}>{c.jam}</time>
                <div className="grid gap-x-8 gap-y-1 px-5 py-4 sm:px-7 md:grid-cols-[minmax(0,1.500fr)_minmax(0,1fr)] md:items-center">
                  <p className="text-lg leading-snug">{c.isi}</p>
                  <p className="text-[15px] leading-snug">
                    <a href={`#${c.modul}`} className="font-bold underline underline-offset-4 hover:decoration-2">
                      {ambilModul(c.modul).nama}
                    </a>
                    <span className="mt-1 block text-tinta/80">Dibaca: {c.lihat}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="border-t border-[#9cc4e4] px-5 py-3 text-[15px] text-tinta/80 sm:px-7">
            Naila dan catatannya adalah contoh.
          </p>
        </div>
      </div>
    </section>
  )
}
