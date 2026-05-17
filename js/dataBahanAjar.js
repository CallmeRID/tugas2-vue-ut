// Daftar UT Daerah (UPBJJ)
var upbjjList = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"];

// Daftar kategori mata kuliah
var kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

// Daftar jenis pengiriman / ekspedisi
var pengirimanList = [
  { kode: "REG", nama: "JNE Reguler (3-5 hari)" },
  { kode: "EXP", nama: "JNE Ekspres (1-2 hari)" }
];

// Daftar paket bahan ajar
var paketList = [
  {
    kode: "PAKET-UT-001",
    nama: "PAKET IPS Dasar",
    isi: ["EKMA4116", "EKMA4115"],
    harga: 120000
  },
  {
    kode: "PAKET-UT-002",
    nama: "PAKET IPA Dasar",
    isi: ["BIOL4201", "FISIP4001"],
    harga: 140000
  },
  {
    kode: "PAKET-UT-003",
    nama: "PAKET MKDU",
    isi: ["MKDU4110"],
    harga: 45000
  }
];

// Data stok bahan ajar
var stokData = [
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru tersedia</strong>"
  },
  {
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  },
  {
    kode: "MKDU4110",
    judul: "Bahasa Indonesia",
    kategori: "MK Wajib",
    upbjj: "Padang",
    lokasiRak: "R1-B1",
    harga: 45000,
    qty: 0,
    safety: 10,
    catatanHTML: "<strong style='color:#c0392b'>Stok habis, segera reorder!</strong>"
  },
  {
    kode: "PANG4201",
    judul: "Pengantar Ilmu Pertanian",
    kategori: "Problem-Based",
    upbjj: "Denpasar",
    lokasiRak: "R4-D2",
    harga: 70000,
    qty: 35,
    safety: 15,
    catatanHTML: "Tersedia dalam jumlah cukup"
  },
  {
    kode: "ADPU4130",
    judul: "Pengantar Ilmu Administrasi Negara",
    kategori: "MK Pilihan",
    upbjj: "Surabaya",
    lokasiRak: "R2-A5",
    harga: 58000,
    qty: 5,
    safety: 12,
    catatanHTML: "Revisi modul <em>semester genap 2024</em>"
  },
  {
    kode: "STAT4110",
    judul: "Statistika Dasar",
    kategori: "MK Wajib",
    upbjj: "Denpasar",
    lokasiRak: "R1-C3",
    harga: 62000,
    qty: 18,
    safety: 10,
    catatanHTML: "Dilengkapi <u>tabel distribusi</u>"
  }
];

// Data awal tracking Delivery Order
var trackingDataAwal = [
  {
    noDO: "DO2025-001",
    nim: "123456789",
    nama: "Rina Wulandari",
    ekspedisi: "REG",
    paket: "PAKET-UT-001",
    tanggalKirim: "2025-08-25",
    total: 120000,
    status: "Dalam Perjalanan",
    perjalanan: [
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
      { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
      { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
    ]
  },
  {
    noDO: "DO2025-002",
    nim: "987654321",
    nama: "Budi Santoso",
    ekspedisi: "EXP",
    paket: "PAKET-UT-002",
    tanggalKirim: "2025-09-01",
    total: 140000,
    status: "Terkirim",
    perjalanan: [
      { waktu: "2025-09-01 09:00:00", keterangan: "Paket diproses di gudang" },
      { waktu: "2025-09-01 13:30:00", keterangan: "Paket diserahkan ke kurir" },
      { waktu: "2025-09-02 11:15:00", keterangan: "Paket terkirim ke penerima" }
    ]
  }
];
