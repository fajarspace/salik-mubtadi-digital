import { BIDANG, type Bidang, type IdBidang } from './modul'

/**
 * Keterangan masa bayar, tampil di samping total. Contoh: 'per tahun' atau
 * 'sekali bayar'. Selama kosong, tidak ada keterangan yang ditampilkan.
 */
export const MASA_BAYAR = ''

export type Biaya = { paket: Bidang[]; total: number }

export function hitungBiaya(pilihan: ReadonlySet<IdBidang>): Biaya {
  const paket = BIDANG.filter((b) => pilihan.has(b.id))
  return { paket, total: paket.reduce((n, b) => n + b.harga, 0) }
}

const angkaId = new Intl.NumberFormat('id-ID')
export const angka = (n: number) => angkaId.format(n)
export const rupiah = (n: number) => `Rp${angka(n)}`

const SATUAN = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas']

/** Angka dalam kata, seperti baris "terbilang" di kuitansi. */
export function terbilang(n: number): string {
  const sisa = (bagi: number) => (n % bagi ? ` ${terbilang(n % bagi)}` : '')
  if (n < 12) return SATUAN[n]
  if (n < 20) return `${SATUAN[n - 10]} belas`
  if (n < 100) return `${SATUAN[Math.floor(n / 10)]} puluh${sisa(10)}`
  if (n < 200) return `seratus${sisa(100)}`
  if (n < 1000) return `${SATUAN[Math.floor(n / 100)]} ratus${sisa(100)}`
  if (n < 2000) return `seribu${sisa(1000)}`
  if (n < 1e6) return `${terbilang(Math.floor(n / 1000))} ribu${sisa(1000)}`
  if (n < 1e9) return `${terbilang(Math.floor(n / 1e6))} juta${sisa(1e6)}`
  return `${terbilang(Math.floor(n / 1e9))} miliar${sisa(1e9)}`
}
