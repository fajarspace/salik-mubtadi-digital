import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { NOMOR_WHATSAPP } from '../data/kontak'
import { hitungBiaya, rupiah, type Biaya } from '../data/harga'
import type { IdBidang } from '../data/modul'

const JENJANG = ['TK / RA', 'SD / MI', 'SMP / MTs', 'SMA / MA', 'SMK', 'Pesantren', 'Beberapa jenjang']

const LANGKAH = [
  'Kami membalas lewat WhatsApp untuk mencocokkan waktu.',
  'Demo berjalan dengan paket yang Anda pilih.',
  'Anda menentukan paket mana yang dipakai lebih dulu.',
]

function susunPesan(d: FormData, biaya: Biaya) {
  const paket = biaya.paket.map((b) => b.nama).join(', ')
  return [
    `Assalamu'alaikum, saya ${d.get('nama')} dari ${d.get('sekolah')} (${d.get('jenjang')}).`,
    'Kami ingin melihat demo Salik Mubtadi Digital.',
    paket && `Paket yang kami pilih: ${paket}.`,
    paket && `Perkiraan biaya di website: ${rupiah(biaya.total)}.`,
    `Nomor saya: ${d.get('telepon')}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export default function FormDemo({ pilihan }: { pilihan: ReadonlySet<IdBidang> }) {
  const [data, setData] = useState<FormData | null>(null)
  const biaya = hitungBiaya(pilihan)
  const pesan = data && susunPesan(data, biaya)

  function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const isi = new FormData(e.currentTarget)
    setData(isi)
    if (NOMOR_WHATSAPP) {
      const teks = susunPesan(isi, biaya)
      window.open(`https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(teks)}`, '_blank', 'noopener')
    }
  }

  return (
    <section id="demo" className="px-tepi bg-sampul py-16 lg:py-24">
      <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3.250rem)] leading-[1.080] font-bold tracking-[-0.020em] text-balance">
            Lihat dulu dengan urusan sekolah Anda sendiri
          </h2>
          <h3 className="mt-8 text-lg font-bold">Setelah formulir dikirim</h3>
          <ol className="mt-3 max-w-[30em] list-decimal space-y-2 pl-6 text-lg marker:font-bold">
            {LANGKAH.map((l) => (
              <li key={l} className="pl-1">{l}</li>
            ))}
          </ol>
        </div>

        {/* Label sampul buku tulis */}
        <div className="rounded-lg bg-white p-2.5">
          <div className="rounded-[4px] border-[3px] border-merah p-[3px]">
            <div className="rounded-[2px] border border-merah px-5 py-7 sm:px-9">
              {pesan === null ? (
                <form onSubmit={kirim}>
                  <Baris label="Nama" htmlFor="nama">
                    <input id="nama" name="nama" required autoComplete="name" className={isian} />
                  </Baris>
                  <Baris label="Sekolah" htmlFor="sekolah">
                    <input id="sekolah" name="sekolah" required autoComplete="organization" className={isian} />
                  </Baris>
                  <Baris label="Jenjang" htmlFor="jenjang">
                    <select id="jenjang" name="jenjang" required defaultValue="" className={isian}>
                      <option value="" disabled>Pilih jenjang</option>
                      {JENJANG.map((j) => <option key={j}>{j}</option>)}
                    </select>
                  </Baris>
                  <Baris label="No. WhatsApp" htmlFor="telepon">
                    <input
                      id="telepon"
                      name="telepon"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      pattern="[+0-9][0-9 \-]{8,16}"
                      title="Tulis nomor dengan angka, misalnya 0812 3456 7890"
                      className={isian}
                    />
                  </Baris>
                  <Baris label="Paket">
                    <p className="pt-2 pb-2.5 text-lg leading-snug">
                      {biaya.paket.length > 0
                        ? `${biaya.paket.map((b) => b.nama).join(', ')}. Perkiraan ${rupiah(biaya.total)}. `
                        : 'Belum ada yang dipilih, boleh menyusul. '}
                      <a href="#modul" className="font-semibold underline underline-offset-4 hover:decoration-2">
                        {biaya.paket.length > 0 ? 'Ubah pilihan' : 'Pilih paket'}
                      </a>
                    </p>
                  </Baris>
                  <button type="submit" className={`${tombol} mt-6 w-full sm:w-auto`}>Minta demo</button>
                </form>
              ) : (
                <Hasil pesan={pesan} onUbah={() => setData(null)} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const isian =
  'h-12 w-full min-w-0 rounded-none border-b-2 border-[#7fb0d8] bg-transparent text-lg focus:border-tinta focus:bg-[#eef6fc] focus:outline-none'
const tombol = 'cursor-pointer rounded-md bg-merah px-7 py-3.5 font-semibold text-white hover:bg-[#9c1825]'

function Baris({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="mb-3 grid items-end gap-x-4 sm:grid-cols-[8.500rem_minmax(0,1fr)]">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="font-bold sm:pb-2.5">{label}</label>
      ) : (
        <span className="self-start pt-2 font-bold">{label}</span>
      )}
      {children}
    </div>
  )
}

function Hasil({ pesan, onUbah }: { pesan: string; onUbah: () => void }) {
  const [status, setStatus] = useState<'awal' | 'tersalin' | 'gagal'>('awal')

  const judul = useRef<HTMLHeadingElement>(null)

  // Tombol kirim hilang setelah formulir berganti, jadi fokus dipindah ke hasilnya.
  useEffect(() => judul.current?.focus(), [])

  async function salin() {
    try {
      await navigator.clipboard.writeText(pesan)
      setStatus('tersalin')
    } catch {
      setStatus('gagal')
    }
  }

  return (
    <div role="status">
      <h3 ref={judul} tabIndex={-1} className="text-2xl font-bold outline-none">Pesan Anda sudah siap</h3>
      <p className="mt-2">
        {NOMOR_WHATSAPP
          ? 'WhatsApp terbuka di tab baru. Tekan kirim di sana untuk menyelesaikan permintaan.'
          : 'Pesan belum terkirim karena nomor WhatsApp kami belum dipasang di halaman ini. Salin pesannya untuk dikirim nanti.'}
      </p>
      <p className="mt-5 bg-[#e6f4f1] px-4 py-3 break-words whitespace-pre-line">{pesan}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" onClick={salin} className={tombol}>
          {status === 'tersalin' ? 'Pesan tersalin' : 'Salin pesan'}
        </button>
        <button type="button" onClick={onUbah} className="cursor-pointer py-2 font-semibold underline underline-offset-4">
          Isi ulang formulir
        </button>
      </div>
      {status === 'gagal' && <p className="mt-3">Browser menolak menyalin. Blok teks di atas, lalu salin manual.</p>}
    </div>
  )
}
