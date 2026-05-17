# 📦 SITTA — Sistem Informasi Tiras dan Transaksi Bahan Ajar
### Tugas Praktik 2 · STSI4209 Framework JavaScript · Universitas Terbuka

---

## 🎯 Deskripsi Proyek

Aplikasi website sederhana berbasis **Vue.js 2** untuk sistem pemesanan bahan ajar Universitas Terbuka (SITTA). Dibangun tanpa build tools — cukup buka `index.html` di browser, langsung jalan.

Proyek ini merupakan implementasi dari Tugas Praktik 2 mata kuliah **STSI4209 Framework JavaScript** yang mencakup penggunaan directive, computed property, methods, dan watchers pada Vue.js.

---

## 📁 Struktur Proyek

```
tugas2-vue-ut/
├── index.html              ← Halaman navigasi / landing page
├── stok.html               ← Halaman 1: Stok Bahan Ajar
├── tracking.html           ← Halaman 2: Tracking Delivery Order
│
├── css/
│   └── style.css           ← Stylesheet global (CSS Variables)
│
└── js/
    ├── dataBahanAjar.js    ← Data dummy global (dimuat pertama)
    ├── stok-app.js         ← Vue instance untuk stok.html
    └── tracking-app.js     ← Vue instance untuk tracking.html
```

---

## 🚀 Cara Menjalankan

Tidak perlu install apapun. Tidak perlu server.

1. **Clone** repository ini
   ```bash
   git clone https://github.com/[username]/tugas2-vue-ut.git
   ```

2. **Buka** folder hasil clone

3. **Double click** file `index.html`

4. Aplikasi langsung berjalan di browser ✅

---

## 📄 Halaman Aplikasi

### 1. `index.html` — Halaman Navigasi
Halaman landing page dengan dua tombol navigasi ke halaman Stok dan Tracking.

### 2. `stok.html` — Stok Bahan Ajar
| Fitur | Keterangan |
|---|---|
| Stat Cards | Ringkasan Total, Aman, Menipis, Kosong |
| Tabel Stok | 10 kolom data dengan status badge berwarna |
| Filter UPBJJ | Filter berdasarkan UT Daerah |
| Dependent Options | Filter Kategori muncul setelah UPBJJ dipilih |
| Filter Khusus | Checkbox stok menipis & stok kosong |
| Sort | Urutkan berdasarkan Judul / Qty / Harga |
| Tambah Data | Form dengan validasi lengkap + preview status |
| Edit Data | Prefill form dengan data existing |
| Toast | Notifikasi berhasil/gagal |

### 3. `tracking.html` — Tracking Delivery Order
| Fitur | Keterangan |
|---|---|
| Stat Cards | Total DO, Dalam Perjalanan, Terkirim, Menunggu |
| Tabel DO | Daftar semua Delivery Order |
| Detail DO | Modal timeline riwayat perjalanan paket |
| Buat DO Baru | Nomor DO otomatis, pilih paket + harga otomatis |
| Validasi Realtime | Indikator NIM dan Nama saat mengetik |

---

## ✅ Directive Vue.js yang Digunakan

| Directive | Fungsi |
|---|---|
| `{{ }}` | Mustache — tampilkan nilai data/computed |
| `v-text` | Ganti textContent elemen |
| `v-html` | Render string HTML dari data |
| `v-bind:class` | Binding class CSS dinamis |
| `v-bind:style` | Binding style inline dinamis |
| `v-bind:value` | One-way binding ke input read-only |
| `v-bind:href` | Binding URL dari data |
| `v-bind:disabled` | Disable input secara kondisional |
| `v-model` | Two-way data binding |
| `v-if` | Render/hapus elemen dari DOM |
| `v-else-if` | Kondisi kedua |
| `v-else` | Fallback kondisi |
| `v-show` | Toggle display tanpa hapus DOM |
| `v-for` | Render list dari array |

---

## ⚙️ Computed Property

| Computed | File | Fungsi |
|---|---|---|
| `filteredAndSortedStock` | stok-app.js | Filter + sort data stok (di-cache) |
| `totalStok` | stok-app.js | Jumlah total bahan ajar |
| `jumlahAman` | stok-app.js | Jumlah stok qty >= safety |
| `jumlahMenipis` | stok-app.js | Jumlah stok qty < safety |
| `jumlahKosong` | stok-app.js | Jumlah stok qty = 0 |
| `nextDONumber` | tracking-app.js | Nomor DO otomatis (DO2026-001 dst) |
| `nimValid` | tracking-app.js | Validasi format NIM |
| `namaValid` | tracking-app.js | Validasi panjang nama |
| `jumlahDalamPerjalanan` | tracking-app.js | Statistik DO |
| `jumlahTerkirim` | tracking-app.js | Statistik DO |
| `jumlahMenunggu` | tracking-app.js | Statistik DO |

---

## 🔁 Watchers (6 total, minimum 2)

| # | Watcher | File | Fungsi |
|---|---|---|---|
| 1 | `filterUPBJJ` | stok-app.js | Reset filterKategori (dependent options) |
| 2 | `form.qty` | stok-app.js | Update preview status realtime |
| 3 | `form.safety` | stok-app.js | Update preview status realtime |
| 4 | `form.paket` | tracking-app.js | Isi detail paket + total harga otomatis |
| 5 | `form.nim` | tracking-app.js | Validasi NIM realtime |
| 6 | `form.nama` | tracking-app.js | Validasi Nama realtime |

---

## 🛠️ Teknologi

- **Vue.js 2** via CDN (`cdn.jsdelivr.net/npm/vue@2`)
- **HTML5** + **CSS3** (CSS Variables, Flexbox, Grid)
- **Vanilla JavaScript** (ES6)
- **Google Fonts** — Plus Jakarta Sans + DM Mono
- **Intl.NumberFormat** — format Rupiah
- Tidak menggunakan build tools (Vite/Webpack/npm)

---

## 📊 Rubrik Penilaian

| Kriteria | Poin |
|---|---|
| Arsitektur & Struktur Proyek Vue.js | 5 |
| Data Binding & Directive | 20 |
| Conditional (v-if, v-show) | 10 |
| Computed Property & Methods | 10 |
| Watchers (min. 2) | 10 |
| Form Input & Validasi | 20 |
| Kreativitas UI/UX | 10 |
| Penjelasan Video | 15 |
| **Total** | **100** |

---

## 👤 Identitas

| | |
|---|---|
| **Nama** | Farid Wajdi |
| **NIM** | 051428695 |
| **Mata Kuliah** | STSI4209 – Pemrograman Berbasis Web|
| **Universitas** | Universitas Terbuka |

---

## 📜 Lisensi

Proyek ini dibuat untuk keperluan akademik Tugas Praktik 2 mata kuliah STSI4209 Universitas Terbuka.
