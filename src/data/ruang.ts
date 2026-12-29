export type IdRuang =
  | 'kelas' | 'guru' | 'perpus' | 'musala' | 'bk' | 'uks'
  | 'tu' | 'kepsek' | 'kantin' | 'asrama' | 'gudang' | 'aula' | 'gerbang'

export type Ruang = {
  id: IdRuang
  /** Tulisan di papan nama ruangan, harus muat di kolom sempit. */
  papan: string
  nama: string
  pemakai: string
  modul: string[]
}

/** Tiap modul ditempatkan tepat di satu ruangan. */
export const RUANG: Ruang[] = [
  { id: 'kelas', papan: 'Kelas', nama: 'Ruang kelas', pemakai: 'Dipakai guru dan siswa', modul: ['jadwal', 'mapel', 'kehadiran', 'elearning'] },
  { id: 'guru', papan: 'Guru', nama: 'Ruang guru', pemakai: 'Dipakai guru dan wali kelas', modul: ['rapor', 'p5', 'kalender'] },
  { id: 'perpus', papan: 'Perpustakaan', nama: 'Perpustakaan', pemakai: 'Dipakai pustakawan dan siswa', modul: ['perpustakaan'] },
  { id: 'musala', papan: 'Musala', nama: 'Musala', pemakai: 'Dipakai guru tahfizh dan wali kelas', modul: ['tahfizh', 'pembiasaan'] },
  { id: 'bk', papan: 'BK', nama: 'Ruang BK', pemakai: 'Dipakai guru BK', modul: ['bk', 'kedisiplinan'] },
  { id: 'uks', papan: 'UKS', nama: 'UKS', pemakai: 'Dipakai petugas UKS', modul: ['uks'] },
  { id: 'tu', papan: 'Tata usaha', nama: 'Tata usaha', pemakai: 'Dipakai staf TU dan bendahara', modul: ['ppdb', 'siswa', 'tagihan', 'pegawai'] },
  { id: 'kepsek', papan: 'Kepsek', nama: 'Ruang kepala sekolah', pemakai: 'Dipakai kepala sekolah dan yayasan', modul: ['dasbor', 'rapbs', 'laporan'] },
  { id: 'kantin', papan: 'Kantin', nama: 'Kantin', pemakai: 'Dipakai siswa dan penjaga kantin', modul: ['kantin'] },
  { id: 'asrama', papan: 'Asrama', nama: 'Asrama', pemakai: 'Dipakai pembina asrama', modul: ['asrama'] },
  { id: 'gudang', papan: 'Gudang', nama: 'Gudang', pemakai: 'Dipakai bagian sarana prasarana', modul: ['pembelian', 'inventaris'] },
  { id: 'aula', papan: 'Aula', nama: 'Aula', pemakai: 'Dipakai pembina ekskul dan panitia acara', modul: ['ekskul', 'ruangan'] },
]

export const GERBANG: Ruang = {
  id: 'gerbang',
  papan: 'Gerbang',
  nama: 'Gerbang sekolah',
  pemakai: 'Tempat sekolah bertemu orang tua',
  modul: ['penjemputan', 'mobile', 'berita', 'website'],
}
