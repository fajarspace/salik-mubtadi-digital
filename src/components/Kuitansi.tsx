import { Fragment } from 'react'
import { MASA_BAYAR, angka, hitungBiaya, rupiah, terbilang } from '../data/harga'
import { BIDANG, type IdBidang } from '../data/modul'

type Props = { pilihan: ReadonlySet<IdBidang>; onGanti: (ids: IdBidang[]) => void }

export default function Kuitansi({ pilihan, onGanti }: Props) {
  const biaya = hitungBiaya(pilihan)
  const kosong = biaya.paket.length === 0

  return (
    <div className="flex max-h-[inherit] flex-col bg-kuitansi">
      <div className="flex items-baseline justify-between gap-4 border-b-2 border-tinta px-6 pt-5 pb-3">
        <h3 className="text-2xl leading-tight font-bold">Rincian biaya</h3>
        {!kosong && (
          <button type="button" onClick={() => onGanti([])} className="cursor-pointer py-1 text-[15px] font-semibold underline underline-offset-4 hover:decoration-2">
            Kosongkan
          </button>
        )}
      </div>

      {kosong ? (
        <div className="px-6 py-6">
          <p>Pilih paket yang sekolah Anda perlukan. Rinciannya langsung muncul di sini.</p>
          <button type="button" onClick={() => onGanti(BIDANG.map((b) => b.id))} className="mt-3 cursor-pointer py-1 font-semibold underline underline-offset-4 hover:decoration-2">
            Pilih semua paket
          </button>
        </div>
      ) : (
        <ul tabIndex={0} aria-label="Paket yang dipilih" className="min-h-0 space-y-4 overflow-y-auto px-6 py-4 focus-visible:-outline-offset-3">
          {biaya.paket.map((b) => (
            <li key={b.id}>
              <p className="flex items-center gap-2.5 font-bold">
                <span aria-hidden="true" className={`size-3 shrink-0 ${b.latar}`} />
                <span className="grow">Paket {b.nama}</span>
                <span className="tabular-nums">{angka(b.harga)}</span>
              </p>
              <p className="mt-0.5 pl-[1.375rem] text-[15px] leading-snug text-tinta/85">
                {b.modul.map((m, i) => (
                  <Fragment key={m.id}>
                    {i > 0 && ', '}
                    <span className="whitespace-nowrap">{m.nama}</span>
                  </Fragment>
                ))}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="shrink-0 border-t border-tinta/40 px-6 pt-3 pb-6">
        <div role="status">
          {!kosong && (
            <div className="mb-4">
              <p className="font-bold">Perkiraan total, {biaya.paket.length} paket</p>
              {/* Kotak miring tempat nominal, seperti di kuitansi */}
              <p className="mt-2 -ml-0.5 w-fit -skew-x-12 border-2 border-tinta bg-white px-5 py-1.5">
                <span className="block skew-x-12 text-[1.75rem] leading-tight font-bold tabular-nums">{rupiah(biaya.total)}</span>
              </p>
              {MASA_BAYAR && <p className="mt-2 font-semibold">{MASA_BAYAR}</p>}
              <p className="mt-3 leading-snug">
                <span className="font-bold">Terbilang:</span> {terbilang(biaya.total)} rupiah
              </p>
            </div>
          )}
        </div>
        <a href="#demo" className="mt-1 block rounded-md bg-merah px-5 py-3.5 text-center font-semibold text-white hover:bg-[#9c1825]">
          {kosong ? 'Minta demo' : 'Minta demo dengan pilihan ini'}
        </a>
        <p className="mt-3 text-[15px] leading-snug text-tinta/80">
          Harga fleksibel. Angka akhirnya dibicarakan setelah demo, sesuai kebutuhan sekolah Anda.
        </p>
      </div>
    </div>
  )
}
