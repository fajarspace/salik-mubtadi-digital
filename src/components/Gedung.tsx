import { GERBANG, RUANG, type Ruang } from '../data/ruang'
import { ISI_RUANG } from './IsiRuang'

type Props = { terpilih: Ruang; onPilih: (r: Ruang) => void }

/** Gedung sekolah. Tiap ruangan adalah tombol yang mengganti isi papan di hero. */
export default function Gedung({ terpilih, onPilih }: Props) {
  return (
    <div role="group" aria-label="Pilih ruangan untuk melihat modulnya" className="relative">
      <div className="relative mx-auto max-w-[1080px] px-3 sm:px-8">
        <Atap />
        <div className="grid grid-cols-3 border-x-4 border-white bg-white md:grid-cols-6">
          {RUANG.map((r, i) => (
            <Kamar key={r.id} ruang={r} urut={i} aktif={r.id === terpilih.id} onPilih={onPilih} />
          ))}
        </div>
        <Pohon className="absolute bottom-0 -left-16 hidden h-56 xl:block" />
        <Bendera className="absolute -right-24 bottom-0 hidden h-[270px] xl:block" />
      </div>
      <Halaman aktif={terpilih.id === 'gerbang'} onPilih={() => onPilih(GERBANG)} />
    </div>
  )
}

function Kamar({ ruang, urut, aktif, onPilih }: { ruang: Ruang; urut: number; aktif: boolean; onPilih: Props['onPilih'] }) {
  if (ruang.id === 'gerbang') return null
  return (
    <button
      type="button"
      aria-pressed={aktif}
      aria-label={ruang.nama}
      onClick={() => onPilih(ruang)}
      className="group relative cursor-pointer border-b-[6px] border-[#d5dedd] bg-linear-to-b from-white from-55% to-telur to-55% px-1.5 pt-1 focus-visible:z-10 sm:px-2.5"
    >
      <span
        className={`relative z-10 mx-auto -mb-1.5 block w-fit rounded-[2px] px-2 text-[13px] leading-5 font-semibold whitespace-nowrap transition-colors ${
          aktif ? 'bg-merah text-white' : 'bg-tinta text-white group-hover:bg-merah'
        }`}
      >
        {ruang.papan}
      </span>
      <svg viewBox="0 0 160 100" className="block w-full" aria-hidden="true">
        <rect
          width="160"
          height="100"
          className={`dinding-dalam ${aktif ? 'fill-lampu' : 'fill-[#e3f3f0] group-hover:fill-[#ffeeb8]'}`}
          style={{ animationDelay: `${150 + urut * 70}ms` }}
        />
        <rect y="88" width="160" height="12" fill={aktif ? '#e0a93a' : '#b9d6d1'} />
        {ISI_RUANG[ruang.id]}
      </svg>
    </button>
  )
}

function Atap() {
  return (
    <svg viewBox="0 0 1080 60" preserveAspectRatio="none" className="relative -mx-3 block h-9 w-[calc(100%+24px)] sm:-mx-5 sm:h-14 sm:w-[calc(100%+40px)]" aria-hidden="true">
      <path d="M0 54 74 4h932l74 50z" fill="#c4593a" />
      <path d="M59 14h962M44 24h992M30 34h1020M15 44h1050" stroke="#a5452a" strokeWidth="2.500" />
      <path d="M74 0h932v7H74z" fill="#e07a55" />
      <path d="M0 53h1080v7H0z" fill="#8f3a22" />
    </svg>
  )
}

function Halaman({ aktif, onPilih }: { aktif: boolean; onPilih: () => void }) {
  const pagar =
    'h-11 flex-1 border-y-4 border-tinta bg-[repeating-linear-gradient(90deg,var(--color-tinta)_0_4px,transparent_4px_16px)]'
  return (
    <div className="relative bg-linear-to-b from-[#e8c79a] to-[#dcb27c] pt-5">
      <div className="flex items-end">
        <div className={pagar} />
        <button
          type="button"
          aria-pressed={aktif}
          aria-label={GERBANG.nama}
          onClick={onPilih}
          className="group relative w-[250px] shrink-0 cursor-pointer sm:w-[320px]"
        >
          <svg viewBox="0 0 320 96" className="block w-full" aria-hidden="true">
            <path d="M22 26h276v70H22z" className={`transition-[fill] ${aktif ? 'fill-lampu' : 'fill-[#f3dcb9] group-hover:fill-[#ffeeb8]'}`} />
            <path d="M22 88h276v8H22z" fill="#8a8f98" />
            <Mobil />
            <path d="M4 20h26v76H4zM290 20h26v76h-26z" fill="#fff" />
            <path d="M4 58h26v38H4zM290 58h26v38h-26z" fill="#4fa79c" />
            <path d="M24 20h6v76h-6zM310 20h6v76h-6z" fill="#1b2a5c" opacity=".14" />
            <path d="M0 14h34v8H0zM286 14h34v8h-34z" fill="#c4593a" />
          </svg>
          <span
            className={`absolute inset-x-[10.600%] top-0 text-[15px] leading-7 font-semibold text-white transition-colors sm:leading-8 ${
              aktif ? 'bg-merah' : 'bg-tinta group-hover:bg-merah'
            }`}
          >
            {GERBANG.papan}
          </span>
        </button>
        <div className={pagar} />
      </div>
    </div>
  )
}

function Mobil() {
  return (
    <g>
      <path d="M104 82V64c0-3 2-5 5-5h14l12-17c1-2 3-3 5-3h44c3 0 5 1 6 3l10 17h12c4 0 6 3 6 6v17z" fill="#b9202e" />
      <path d="M130 59l9-13h20v13zM164 46h19l8 13h-27z" fill="#d9f1f5" />
      <path d="M104 74h114v8H104z" fill="#8c1621" />
      <path d="M210 64h8v6h-8z" fill="#ffd45e" />
      <circle cx="130" cy="83" r="10" fill="#1b2a5c" />
      <circle cx="194" cy="83" r="10" fill="#1b2a5c" />
      <circle cx="130" cy="83" r="4" fill="#fff" />
      <circle cx="194" cy="83" r="4" fill="#fff" />
      <path d="M246 88V68c0-6 14-6 14 0v20z" fill="#fff" />
      <path d="M246 88V78h14v10z" fill="#b9202e" />
      <circle cx="253" cy="57" r="6.500" fill="#a9713f" />
      <path d="M246.500 56c0-9 13-9 13 0z" fill="#b9202e" />
      <path d="M241 66h6v13h-6z" fill="#1b2a5c" />
    </g>
  )
}

function Pohon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 224" className={className} aria-hidden="true">
      <path d="M52 224c2-40 2-70 0-104h14c-3 34-2 64 2 104z" fill="#774f2d" />
      <path d="M58 150l24-24M59 166L36 144" stroke="#774f2d" strokeWidth="6" />
      <path d="M12 118c-18-20-6-46 12-48C22 36 48 18 68 26c26-6 44 18 38 42 18 12 14 44-6 50-16 22-72 24-88 0z" fill="#2f7f76" />
      <path d="M18 104c-10-16 0-32 14-33-2-26 20-40 36-34-12 10-14 22-10 32-16 2-26 18-40 35z" fill="#4fa79c" />
    </svg>
  )
}

function Bendera({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 110 330" className={className} aria-hidden="true">
      <path d="M12 318h34v12H12zM18 308h22v10H18z" fill="#fff" />
      <path d="M12 326h34v4H12z" fill="#d5dedd" />
      <path d="M29 310V8" stroke="#fff" strokeWidth="5" />
      <circle cx="29" cy="7" r="5" fill="#ffd45e" />
      <path d="M32 18c22-10 40 10 72 0v24c-32 10-50-10-72 0z" fill="#b9202e" />
      <path d="M32 42c22-10 40 10 72 0v24c-32 10-50-10-72 0z" fill="#fff" />
    </svg>
  )
}
