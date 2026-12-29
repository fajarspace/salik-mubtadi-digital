import { hitungBiaya, rupiah } from '../data/harga'
import { BIDANG, JUMLAH_MODUL, type Bidang, type IdBidang } from '../data/modul'
import Kuitansi from './Kuitansi'

type Props = { pilihan: ReadonlySet<IdBidang>; onPilihan: (p: ReadonlySet<IdBidang>) => void }

export default function DaftarModul({ pilihan, onPilihan }: Props) {
  const { paket, total } = hitungBiaya(pilihan)

  function ubah(id: IdBidang, dipilih: boolean) {
    const baru = new Set(pilihan)
    if (dipilih) baru.add(id)
    else baru.delete(id)
    onPilihan(baru)
  }

  return (
    <section id="modul">
      <div className="px-tepi grid gap-x-16 gap-y-4 py-16 md:grid-cols-[minmax(0,1.200fr)_minmax(0,1fr)] md:items-end lg:py-20">
        <h2 className="text-[clamp(2rem,4vw,3.250rem)] leading-[1.080] font-bold tracking-[-0.020em] text-balance">
          {JUMLAH_MODUL} modul dalam empat paket
        </h2>
        <p className="max-w-[36em] text-lg">
          Satu paket sudah berisi semua modul di bidangnya. Pilih yang perlu, biayanya langsung
          terhitung. Warnanya dari seragam yang sudah Anda hafal: merah SD, biru SMP,{' '}
          <span className="whitespace-nowrap">abu-abu</span> SMA, dan cokelat Pramuka.
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-8 lg:pr-[var(--tepi)] xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div>
          {BIDANG.map((b) => (
            <BarisPaket key={b.id} bidang={b} aktif={pilihan.has(b.id)} onUbah={(v) => ubah(b.id, v)} />
          ))}
          {/* Di layar kecil rincian ada di bawah daftar, jadi totalnya ikut terlihat selama memilih */}
          <a
            href="#rincian"
            className="px-tepi sticky bottom-0 z-20 flex items-center justify-between gap-4 border-t-2 border-tinta bg-kuitansi py-3 lg:hidden"
          >
            {paket.length > 0 ? (
              <span>
                <span className="block text-[15px] leading-tight">{paket.length} paket</span>
                <span className="text-xl leading-tight font-bold tabular-nums">{rupiah(total)}</span>
              </span>
            ) : (
              <span className="leading-snug">Belum ada paket</span>
            )}
            <span className="font-semibold whitespace-nowrap underline underline-offset-4">Lihat rincian</span>
          </a>
        </div>

        <aside id="rincian" aria-label="Rincian biaya" className="px-tepi scroll-mt-4 py-10 lg:p-0 lg:pb-12">
          <div className="lg:sticky lg:top-5 lg:max-h-[calc(100dvh-2.500rem)]">
            <Kuitansi pilihan={pilihan} onGanti={(ids) => onPilihan(new Set(ids))} />
          </div>
        </aside>
      </div>
    </section>
  )
}

function BarisPaket({ bidang, aktif, onUbah }: { bidang: Bidang; aktif: boolean; onUbah: (dipilih: boolean) => void }) {
  return (
    <div className="grid border-white not-first:border-t-2 md:grid-cols-[calc(var(--tepi)+12rem)_minmax(0,1fr)] xl:grid-cols-[calc(var(--tepi)+14rem)_minmax(0,1fr)]">
      <div className={`${bidang.latar} di-gelap px-tepi py-7 text-white md:py-10 md:pr-5`}>
        <div className="md:sticky md:top-10">
          <h3 className="text-3xl leading-tight font-bold">{bidang.nama}</h3>
          <p className="mt-2 max-w-[22em]">{bidang.ringkas}</p>
          <p className="mt-5 text-2xl leading-tight font-bold tabular-nums">{rupiah(bidang.harga)}</p>
          <p>untuk {bidang.modul.length} modul</p>
          <label
            className={`mt-4 flex w-fit cursor-pointer items-center gap-3 rounded-md px-4 py-3 font-semibold text-tinta outline-offset-3 outline-lampu has-focus-visible:outline-3 ${
              aktif ? 'bg-kuitansi' : 'bg-white hover:bg-kuitansi'
            }`}
          >
            <input
              type="checkbox"
              checked={aktif}
              onChange={(e) => onUbah(e.target.checked)}
              className="size-5 cursor-pointer accent-tinta outline-none"
            />
            <span>
              Pilih paket<span className="sr-only"> {bidang.nama}</span>
            </span>
          </label>
        </div>
      </div>

      <dl
        className={`grid content-start gap-x-10 gap-y-6 px-[var(--tepi)] py-8 transition-colors sm:grid-cols-2 md:py-11 md:pr-6 md:pl-9 lg:grid-cols-1 xl:grid-cols-2 ${
          aktif ? 'bg-kuitansi' : ''
        }`}
      >
        {bidang.modul.map((m) => (
          <div key={m.id} id={m.id} className="modul scroll-mt-24">
            <dt className="text-lg leading-snug font-bold">{m.nama}</dt>
            <dd className="mt-0.5 leading-snug text-tinta/85">{m.guna}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
