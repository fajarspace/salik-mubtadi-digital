import type { ReactElement } from 'react'
import type { IdRuang } from '../data/ruang'

/* Isi tiap ruangan, digambar pada kanvas 160x100 dengan lantai di y=88.
   Cahaya datang dari kiri atas. */

const PUTIH = '#ffffff'
const TINTA = '#1b2a5c'
const MERAH = '#b9202e'
const TELUR = '#4fa79c'
const TELUR_TUA = '#2f7f76'
const KAYU = '#d99a5b'
const KAYU_TUA = '#9c6433'
const LAMPU = '#ffd45e'
const GENTENG = '#c4593a'
const PAPAN = '#23544c'

const BUKU = [MERAH, TINTA, LAMPU, TELUR_TUA, GENTENG, PUTIH, TINTA, MERAH, TELUR]

function Meja({ x, y = 64, l = 34 }: { x: number; y?: number; l?: number }) {
  return (
    <g>
      <path d={`M${x + 3} ${y}v${88 - y}M${x + l - 3} ${y}v${88 - y}`} stroke={KAYU_TUA} strokeWidth="3" />
      <rect x={x} y={y} width={l} height="5" rx="1" fill={KAYU} />
    </g>
  )
}

function BarisBuku({ x, y, n, geser = 0 }: { x: number; y: number; n: number; geser?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = 13 + ((i * 5 + geser * 3) % 6)
        return <rect key={i} x={x + i * 6} y={y - t} width="5" height={t} fill={BUKU[(i + geser) % BUKU.length]} />
      })}
    </g>
  )
}

export const ISI_RUANG: Record<Exclude<IdRuang, 'gerbang'>, ReactElement> = {
  kelas: (
    <>
      <rect x="34" y="14" width="92" height="40" rx="1" fill={KAYU_TUA} />
      <rect x="37" y="17" width="86" height="34" fill={PAPAN} />
      <path d="M44 26h26M44 33h34M44 40h18" stroke={PUTIH} strokeWidth="2" strokeLinecap="round" />
      <path d="M94 44l10-18 10 18z" fill="none" stroke={LAMPU} strokeWidth="2" strokeLinejoin="round" />
      <Meja x={12} y={68} />
      <Meja x={63} y={68} />
      <Meja x={114} y={68} />
      <path d="M22 68v-4h14v4zM73 68v-4h14v4zM124 68v-4h14v4z" fill={PUTIH} />
    </>
  ),
  guru: (
    <>
      <rect x="18" y="14" width="60" height="34" fill={PUTIH} />
      <rect x="18" y="14" width="60" height="8" fill={MERAH} />
      <path d="M18 30.500h60M18 39h60M33 22v26M48 22v26M63 22v26" stroke={TINTA} strokeWidth="1" />
      <path d="M34 31h13v7H34zM64 23h13v7H64zM49 40h13v7H49z" fill={TELUR} />
      <Meja x={14} y={64} l={132} />
      <path d="M26 64v-5h26v5zM29 59v-5h22v5zM27 54v-5h24v5z" fill={TINTA} />
      <path d="M29 59v-5h22v5z" fill={MERAH} />
      <path d="M92 64V44h34v20z" fill={TINTA} />
      <path d="M95 47h28v14H95z" fill={PUTIH} />
      <path d="M99 57v-4M105 57v-7M111 57v-5M117 57v-8" stroke={TELUR_TUA} strokeWidth="3" />
      <path d="M66 64v-9h10v9zM76 57h4v4h-4" fill={PUTIH} stroke={TINTA} strokeWidth="1.500" />
    </>
  ),
  perpus: (
    <>
      <rect x="10" y="10" width="92" height="78" fill={KAYU_TUA} />
      <path d="M14 14h84v20H14zM14 38h84v20H14zM14 62h84v22H14z" fill="#6f4522" />
      <BarisBuku x={16} y={34} n={13} />
      <BarisBuku x={16} y={58} n={9} geser={4} />
      <path d="M74 58l9-17 5 3-8 14z" fill={LAMPU} />
      <BarisBuku x={28} y={84} n={11} geser={7} />
      <Meja x={110} y={66} l={42} />
      <path d="M131 66c-6-5-13-5-16-3v-8c4-2 11-2 16 3 5-5 12-5 16-3v8c-3-2-10-2-16 3z" fill={PUTIH} stroke={TINTA} strokeWidth="1.500" />
    </>
  ),
  musala: (
    <>
      <path d="M52 88V44c0-16 14-26 28-34 14 8 28 18 28 34v44z" fill={TELUR_TUA} />
      <path d="M62 88V48c0-11 9-18 18-24 9 6 18 13 18 24v40z" fill={PUTIH} />
      <path d="M80 10V2M80 24v12" stroke={TINTA} strokeWidth="2" />
      <path d="M75 36h10l-2 9h-6z" fill={LAMPU} stroke={TINTA} strokeWidth="1.500" />
      <path d="M6 88h40v-7H6zM114 88h40v-7h-40z" fill={MERAH} />
      <path d="M10 84.500h32M118 84.500h32" stroke={LAMPU} strokeWidth="1.500" strokeDasharray="4 3" />
      <path d="M70 88l20-18M90 88L70 70" stroke={KAYU_TUA} strokeWidth="4" />
      <path d="M80 72c-5-4-11-5-15-4v-6c5-1 11 0 15 4 4-4 10-5 15-4v6c-4-1-10 0-15 4z" fill={LAMPU} stroke={TINTA} strokeWidth="1.500" />
    </>
  ),
  bk: (
    <>
      <rect x="58" y="14" width="44" height="32" fill={PUTIH} />
      <path d="M61 17h38v26H61z" fill="#8fd0ea" />
      <path d="M61 43l13-14 9 9 6-6 10 11z" fill={TELUR_TUA} />
      <path d="M80 17v26" stroke={PUTIH} strokeWidth="3" />
      <path d="M16 88V50c0-6 12-6 12 0v16h24v22z" fill={TINTA} />
      <path d="M144 88V50c0-6-12-6-12 0v16h-24v22z" fill={GENTENG} />
      <path d="M28 66h24v6H28zM108 66h24v6h-24z" fill={PUTIH} opacity=".25" />
      <Meja x={64} y={74} l={32} />
      <path d="M76 74v-7h8v7z" fill={MERAH} />
      <path d="M80 67c-8-2-9-9-7-12 5 1 7 6 7 12 0-7 3-12 8-12 1 5-2 11-8 12z" fill={TELUR_TUA} />
    </>
  ),
  uks: (
    <>
      <rect x="14" y="16" width="34" height="34" rx="2" fill={TELUR_TUA} />
      <path d="M27 22h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill={PUTIH} />
      <path d="M62 10h90" stroke={TINTA} strokeWidth="2" />
      <path d="M126 10h26v58c-4-3-5 3-9 0s-5 3-9 0-5 2-8 0z" fill="#8fd0ea" />
      <path d="M135 10v57M143 10v57" stroke="#5fb3d4" strokeWidth="2" />
      <path d="M40 58v30M136 66v22" stroke={TINTA} strokeWidth="4" />
      <rect x="40" y="70" width="98" height="8" fill={TINTA} />
      <rect x="44" y="61" width="92" height="10" rx="4" fill={PUTIH} />
      <rect x="46" y="53" width="24" height="10" rx="5" fill={LAMPU} />
      <path d="M78 58h50c6 0 8 4 8 8v9H78z" fill={MERAH} />
      <path d="M78 58h8v17h-8z" fill={PUTIH} />
    </>
  ),
  tu: (
    <>
      <path d="M12 12h136v26H12z" fill={KAYU_TUA} />
      <path d="M15 15h130v20H15z" fill="#6f4522" />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i}>
          <rect x={17 + i * 9} y="17" width="8" height="18" fill={[TINTA, TINTA, MERAH, TELUR_TUA][i % 4]} />
          <rect x={19 + i * 9} y="21" width="4" height="5" fill={PUTIH} />
        </g>
      ))}
      <rect x="6" y="62" width="148" height="26" fill={KAYU} />
      <rect x="6" y="58" width="148" height="6" fill={KAYU_TUA} />
      <path d="M22 58V42h30v16z" fill={TINTA} />
      <path d="M25 45h24v10H25z" fill={PUTIH} />
      <path d="M72 58l4-7h24l-4 7z" fill={PUTIH} stroke={TINTA} strokeWidth="1.500" />
      <path d="M120 58v-3h18v3zM126 55v-9h6v9z" fill={MERAH} />
      <path d="M54 70h52v11H54z" fill={PUTIH} />
      <path d="M60 75.500h40" stroke={TINTA} strokeWidth="2.500" />
    </>
  ),
  kepsek: (
    <>
      <path d="M46 14h20v26H46zM94 14h20v26H94z" fill={KAYU_TUA} />
      <path d="M49 17h14v20H49zM97 17h14v20H97z" fill={PUTIH} />
      <path d="M52 37c0-9 8-9 8 0zM100 37c0-9 8-9 8 0z" fill={TINTA} />
      <circle cx="56" cy="25" r="3.500" fill={TINTA} />
      <circle cx="104" cy="25" r="3.500" fill={TINTA} />
      <path d="M20 88V22" stroke={KAYU_TUA} strokeWidth="3" />
      <path d="M21.500 24c8 3 12 10 11 22l-11-4z" fill={MERAH} />
      <path d="M21.500 42l11 4c0 7-3 12-11 14z" fill={PUTIH} />
      <path d="M66 88V46c0-6 28-6 28 0v42z" fill={TINTA} />
      <rect x="40" y="64" width="104" height="24" fill={KAYU} />
      <rect x="36" y="60" width="112" height="6" fill={KAYU_TUA} />
      <path d="M116 60h12v-3h-4v-5c5-1 7-6 7-12h-18c0 6 2 11 7 12v5h-4z" fill={LAMPU} stroke={TINTA} strokeWidth="1.500" />
      <path d="M52 60v-7h28v7z" fill={PUTIH} />
      <path d="M57 56.500h18" stroke={TINTA} strokeWidth="2" />
    </>
  ),
  kantin: (
    <>
      <path d="M40 30v22M52 30v18M108 30v20" stroke={TINTA} strokeWidth="1" />
      <path d="M36 34h8v5h-8zM36 41h8v5h-8zM36 48h8v5h-8zM104 34h8v5h-8zM104 41h8v5h-8z" fill={GENTENG} />
      <path d="M48 34h8v5h-8zM48 41h8v5h-8zM104 48h8v5h-8z" fill={TELUR_TUA} />
      <path d="M16 20v68M144 20v68" stroke={KAYU_TUA} strokeWidth="4" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${8 + i * 18} 10h18v16a9 7 0 0 1-18 0z`} fill={i % 2 ? PUTIH : MERAH} />
      ))}
      <rect x="10" y="66" width="140" height="22" fill={KAYU} />
      <rect x="6" y="62" width="148" height="6" fill={KAYU_TUA} />
      <path d="M22 62V48h14v14zM40 62V48h14v14z" fill={PUTIH} opacity=".9" />
      <path d="M22 62v-9h14v9z" fill={LAMPU} />
      <path d="M40 62v-6h14v6z" fill={MERAH} />
      <path d="M21 45h16v4H21zM39 45h16v4H39z" fill={TINTA} />
      <path d="M70 52h28c0 6-4 10-8 10H78c-4 0-8-4-8-10z" fill={PUTIH} stroke={TINTA} strokeWidth="1.500" />
      <path d="M78 47c-3-3 3-5 0-8M88 47c-3-3 3-5 0-8" stroke={TINTA} strokeWidth="1.500" fill="none" strokeLinecap="round" />
      <path d="M116 62l3-16h12l3 16z" fill="#8fd0ea" />
      <path d="M127 46l3-9" stroke={MERAH} strokeWidth="2" />
    </>
  ),
  asrama: (
    <>
      <rect x="14" y="16" width="34" height="34" fill={PUTIH} />
      <rect x="17" y="19" width="28" height="28" fill={TINTA} />
      <path d="M35 24a9 9 0 1 0 5 15 10 10 0 0 1-5-15z" fill={LAMPU} />
      <path d="M58 12v76M150 12v76" stroke={KAYU_TUA} strokeWidth="5" />
      <path d="M58 38h92v6H58zM58 74h92v6H58z" fill={KAYU_TUA} />
      <path d="M61 30h86v8H61zM61 66h86v8H61z" fill={PUTIH} />
      <path d="M63 24h20v8H63zM63 60h20v8H63z" fill={LAMPU} />
      <path d="M90 27h53c3 0 4 2 4 5v8H90z" fill={TELUR_TUA} />
      <path d="M90 63h53c3 0 4 2 4 5v8H90z" fill={MERAH} />
      <path d="M132 44v44M144 44v44M132 54h12M132 64h12M132 82h12" stroke={KAYU} strokeWidth="3" />
      <path d="M16 88V66h26v22z" fill={KAYU} />
      <path d="M16 76h26M27 71h4M27 82h4" stroke={KAYU_TUA} strokeWidth="2" />
    </>
  ),
  gudang: (
    <>
      <path d="M14 10v78M110 10v78" stroke={TINTA} strokeWidth="4" />
      <path d="M12 34h100v4H12zM12 60h100v4H12zM12 84h100v4H12z" fill={TINTA} />
      <path d="M20 14h26v20H20zM52 42h30v18H52zM20 66h36v18H20z" fill={KAYU} />
      <path d="M50 20h22v14H50zM86 46h18v14H86zM62 70h22v14H62z" fill={GENTENG} />
      <path d="M30 14h6v8h-6zM64 42h6v7h-6zM35 66h6v7h-6z" fill={PUTIH} />
      <path d="M80 34V18h22v16zM20 60V46h26v14z" fill={TELUR_TUA} />
      <path d="M84 23h14M24 51h18" stroke={PUTIH} strokeWidth="2.500" />
      <path d="M90 84V70h16v14z" fill={MERAH} />
      <path d="M122 88l10-66M150 88l-10-66M125 72h22M127 57h18M129 42h14M131 28h10" stroke={KAYU_TUA} strokeWidth="3.500" strokeLinecap="round" />
    </>
  ),
  aula: (
    <>
      <path d="M0 0h160v14H0z" fill={MERAH} />
      <path d="M0 14c8 26 14 40 4 60H0zM160 14c-8 26-14 40-4 60h4zM12 14c18 16 22 40 4 60H4c10-20 8-40-4-60zM148 14c-18 16-22 40-4 60h12c-10-20-8-40 4-60z" fill={MERAH} />
      <path d="M12 14c10 18 12 42-2 60M148 14c-10 18-12 42 2 60" stroke="#8c1621" strokeWidth="2" fill="none" />
      <path d="M0 74h160v14H0z" fill={KAYU} />
      <path d="M0 74h160v3H0z" fill={KAYU_TUA} />
      <path d="M50 74h20M60 74V36" stroke={TINTA} strokeWidth="2.500" />
      <circle cx="60" cy="33" r="5" fill={TINTA} />
      <path d="M84 48h40v22H84z" fill={PUTIH} />
      <path d="M84 48l10 22 10-22 10 22 10-22" stroke={TINTA} strokeWidth="1.500" fill="none" />
      <path d="M82 44h44v5H82zM82 69h44v5H82z" fill={TINTA} />
      <path d="M92 43l22-13M116 43L96 28" stroke={KAYU_TUA} strokeWidth="2.500" strokeLinecap="round" />
    </>
  ),
}
