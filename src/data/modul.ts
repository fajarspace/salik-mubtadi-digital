export type IdBidang = 'akademik' | 'kesiswaan' | 'keuangan' | 'manajemen'

export type Modul = { id: string; nama: string; guna: string }

export type Bidang = {
  id: IdBidang
  nama: string
  /** Kelas latar Tailwind, warna diambil dari seragam sekolah. */
  latar: string
  ringkas: string
  /** Harga satu paket dalam rupiah, sudah berisi semua modulnya. Rincian biaya ikut berubah. */
  harga: number
  modul: Modul[]
}

export const BIDANG: Bidang[] = [
  {
    id: 'akademik',
    nama: 'Akademik',
    latar: 'bg-merah',
    ringkas: 'Kegiatan belajar, dari jadwal sampai rapor.',
    harga: 5_000_000,
    modul: [
      { id: 'jadwal', nama: 'Jadwal pelajaran', guna: 'Jam mengajar tiap kelas dan guru.' },
      { id: 'mapel', nama: 'Mata pelajaran', guna: 'Daftar mapel per jenjang dan guru pengampunya.' },
      { id: 'rapor', nama: 'Penilaian & rapor', guna: 'Nilai harian, ujian, sampai rapor siap cetak.' },
      { id: 'p5', nama: 'Kokurikuler P5', guna: 'Projek, kelompok, dan catatan perkembangan siswa.' },
      { id: 'kalender', nama: 'Kalender akademik', guna: 'Hari efektif, ujian, libur, dan acara sekolah.' },
      { id: 'perpustakaan', nama: 'Perpustakaan', guna: 'Katalog buku, peminjaman, dan pengembalian.' },
      { id: 'elearning', nama: 'E-learning', guna: 'Materi, tugas, dan kuis untuk dikerjakan daring.' },
      { id: 'tahfizh', nama: 'Tahfizh & tahsin', guna: 'Setoran hafalan dan perbaikan bacaan tiap siswa.' },
    ],
  },
  {
    id: 'kesiswaan',
    nama: 'Kesiswaan',
    latar: 'bg-tinta',
    ringkas: 'Semua tentang siswa sejak mendaftar.',
    harga: 5_000_000,
    modul: [
      { id: 'ppdb', nama: 'PPDB online', guna: 'Pendaftaran, berkas, dan seleksi siswa baru.' },
      { id: 'siswa', nama: 'Data siswa', guna: 'Biodata, wali, kelas, dan riwayat siswa.' },
      { id: 'kehadiran', nama: 'Kehadiran', guna: 'Absensi harian dan rekap per kelas.' },
      { id: 'kedisiplinan', nama: 'Kedisiplinan', guna: 'Catatan pelanggaran dan tindak lanjutnya.' },
      { id: 'pembiasaan', nama: 'Pembiasaan', guna: 'Kebiasaan baik harian yang dipantau guru.' },
      { id: 'bk', nama: 'Konseling BK', guna: 'Jadwal dan catatan sesi bimbingan.' },
      { id: 'ekskul', nama: 'Ekstrakurikuler', guna: 'Anggota, pembina, jadwal, dan kehadiran latihan.' },
      { id: 'asrama', nama: 'Asrama', guna: 'Kamar, penghuni, dan izin keluar masuk.' },
      { id: 'uks', nama: 'UKS', guna: 'Kunjungan, keluhan, dan penanganan siswa sakit.' },
      { id: 'penjemputan', nama: 'Penjemputan', guna: 'Siapa menjemput siapa, dan kapan.' },
    ],
  },
  {
    id: 'keuangan',
    nama: 'Keuangan',
    latar: 'bg-abu',
    ringkas: 'Uang masuk, uang keluar, dan barang yang dibeli.',
    harga: 5_000_000,
    modul: [
      { id: 'tagihan', nama: 'Biaya & tagihan siswa', guna: 'SPP, uang kegiatan, dan status pembayarannya.' },
      { id: 'kantin', nama: 'E-wallet & e-kantin', guna: 'Saldo jajan siswa dan transaksi kantin.' },
      { id: 'rapbs', nama: 'RAPBS & anggaran', guna: 'Rencana anggaran dan realisasinya.' },
      { id: 'laporan', nama: 'Laporan keuangan', guna: 'Arus kas dan laporan untuk yayasan.' },
      { id: 'pembelian', nama: 'Pembelian', guna: 'Pengajuan, persetujuan, dan pesanan barang.' },
      { id: 'inventaris', nama: 'Inventaris', guna: 'Barang milik sekolah, lokasi, dan kondisinya.' },
    ],
  },
  {
    id: 'manajemen',
    nama: 'Manajemen',
    latar: 'bg-coklat',
    ringkas: 'Pegawai, ruangan, dan kabar untuk orang tua.',
    harga: 5_000_000,
    modul: [
      { id: 'pegawai', nama: 'Data pegawai & penggajian', guna: 'Data guru dan staf sampai slip gaji.' },
      { id: 'ruangan', nama: 'Booking ruangan', guna: 'Pesan aula, lab, atau ruang rapat tanpa bentrok.' },
      { id: 'berita', nama: 'Informasi & berita', guna: 'Pengumuman untuk guru, siswa, dan orang tua.' },
      { id: 'mobile', nama: 'Aplikasi mobile', guna: 'Akses dari ponsel untuk guru dan orang tua.' },
      { id: 'dasbor', nama: 'Dasbor', guna: 'Ringkasan keadaan sekolah untuk pimpinan.' },
      { id: 'website', nama: 'Website & portal', guna: 'Situs resmi sekolah dan pintu masuk ke sistem.' },
    ],
  },
]

export const JUMLAH_MODUL = BIDANG.reduce((n, b) => n + b.modul.length, 0)

const semua = new Map(
  BIDANG.flatMap((b) => b.modul.map((m) => [m.id, { ...m, bidang: b }] as const)),
)

export function ambilModul(id: string) {
  const m = semua.get(id)
  if (!m) throw new Error(`Modul "${id}" tidak ada di BIDANG`)
  return m
}
