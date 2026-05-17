var trackingApp = new Vue({
  el: '#app',

  // ── DATA ────────────────────────────────────────────────
  data: {
    // Referensi data master dari dataBahanAjar.js
    pengirimanList: pengirimanList,
    paketList:      paketList,

    // Daftar DO yang ada (deep copy dari data awal)
    doList: JSON.parse(JSON.stringify(trackingDataAwal)),

    // ── State Form Tambah DO ──
    showForm: false,    // v-if tampil/sembunyi modal

    // Object form (v-model dua arah)
    form: {
      nim:          '',
      nama:         '',
      ekspedisi:    '',
      paket:        '',
      tanggalKirim: new Date().toISOString().split('T')[0] // default hari ini
    },

    // Error validasi per field
    formErrors: {},

    // Data paket yang terpilih (diisi oleh watcher)
    paketTerpilih: null,

    // Total harga otomatis (dari paket terpilih)
    totalHarga: 0,

    // DO yang sedang dilihat detailnya
    selectedDO: null,

    // Toast notifikasi
    notification: { show: false, message: '', type: '' }
  },

  // ── COMPUTED ─────────────────────────────────────────────
  computed: {
    /**
     * nextDONumber
     * Menghasilkan nomor DO otomatis: DO{tahun}-{sequence 3 digit}
     */
    nextDONumber: function () {
      var year  = new Date().getFullYear();
      var seq   = this.doList.length + 1;
      return 'DO' + year + '-' + String(seq).padStart(3, '0');
    },

    /**
     * nimValid — validasi NIM secara realtime
     * Digunakan v-show untuk menampilkan indikator valid/invalid
     */
    nimValid: function () {
      return /^\d{8,}$/.test(this.form.nim);
    },

    /**
     * namaValid — validasi Nama secara realtime
     */
    namaValid: function () {
      return this.form.nama.trim().length >= 3;
    },

    /**
     * nimHasValue — untuk menentukan apakah indikator perlu ditampilkan
     */
    nimHasValue: function () {
      return this.form.nim.length > 0;
    },

    namaHasValue: function () {
      return this.form.nama.length > 0;
    },

    /** Statistik DO berdasarkan status */
    jumlahDalamPerjalanan: function () {
      return this.doList.filter(function (d) { return d.status === 'Dalam Perjalanan'; }).length;
    },
    jumlahTerkirim: function () {
      return this.doList.filter(function (d) { return d.status === 'Terkirim' || d.status === 'Selesai'; }).length;
    },
    jumlahMenunggu: function () {
      return this.doList.filter(function (d) {
        return d.status !== 'Dalam Perjalanan' && d.status !== 'Terkirim' && d.status !== 'Selesai';
      }).length;
    },

    /** Subtitle halaman */
    pageSubtitle: function () {
      return 'Pantau status pengiriman Delivery Order bahan ajar seluruh mahasiswa UT.';
    }
  },

  // ── METHODS ──────────────────────────────────────────────
  methods: {
    /**
     * getEkspedisiNama(kode)
     * Lookup nama ekspedisi dari kode.
     */
    getEkspedisiNama: function (kode) {
      var e = this.pengirimanList.find(function (p) { return p.kode === kode; });
      return e ? e.nama : kode;
    },

    /**
     * getPaketNama(kode)
     * Lookup nama paket dari kode.
     */
    getPaketNama: function (kode) {
      var p = this.paketList.find(function (item) { return item.kode === kode; });
      return p ? p.nama : kode;
    },

    /**
     * getJudulByKode(kode)
     * Lookup judul buku dari kode mata kuliah (dari stokData global).
     */
    getJudulByKode: function (kode) {
      var item = stokData.find(function (s) { return s.kode === kode; });
      return item ? item.judul : kode;
    },

    /**
     * formatHarga(harga)
     * Format angka ke rupiah.
     */
    formatHarga: function (harga) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency', currency: 'IDR', minimumFractionDigits: 0
      }).format(harga);
    },

    /**
     * formatTanggal(tanggal)
     * Format tanggal ke format Indonesia panjang.
     */
    formatTanggal: function (tanggal) {
      return new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', {
        year: 'numeric', month: 'long', day: 'numeric'
      });
    },

    /**
     * getStatusClass(status)
     * Mengembalikan class CSS berdasarkan status DO.
     */
    getStatusClass: function (status) {
      if (status === 'Terkirim' || status === 'Selesai') return 'status-selesai';
      if (status === 'Dalam Perjalanan')                 return 'status-kirim';
      return 'status-proses';
    },

    /** Buka modal form tambah DO */
    showAddForm: function () {
      this.showForm = true;
      this.form = {
        nim:          '',
        nama:         '',
        ekspedisi:    '',
        paket:        '',
        tanggalKirim: new Date().toISOString().split('T')[0]
      };
      this.formErrors  = {};
      this.paketTerpilih = null;
      this.totalHarga  = 0;
    },

    /** Batal dan tutup modal */
    cancelForm: function () {
      this.showForm      = false;
      this.paketTerpilih = null;
      this.totalHarga    = 0;
    },

    /**
     * validateForm()
     * Validasi semua field. Mengembalikan true jika valid.
     */
    validateForm: function () {
      this.formErrors = {};
      var f = this.form;

      if (!f.nim || !/^\d{8,}$/.test(f.nim))
        this.formErrors.nim = 'NIM harus berupa minimal 8 digit angka.';
      if (!f.nama || f.nama.trim().length < 3)
        this.formErrors.nama = 'Nama wajib diisi (minimal 3 karakter).';
      if (!f.ekspedisi)
        this.formErrors.ekspedisi = 'Ekspedisi wajib dipilih.';
      if (!f.paket)
        this.formErrors.paket = 'Paket bahan ajar wajib dipilih.';
      if (!f.tanggalKirim)
        this.formErrors.tanggalKirim = 'Tanggal kirim wajib diisi.';

      return Object.keys(this.formErrors).length === 0;
    },

    /**
     * addDO()
     * Tambah Delivery Order baru setelah validasi lolos.
     */
    addDO: function () {
      if (!this.validateForm()) return;

      var noDO  = this.nextDONumber;
      var waktu = new Date().toLocaleString('id-ID', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });

      var newDO = {
        noDO:         noDO,
        nim:          this.form.nim,
        nama:         this.form.nama.trim(),
        ekspedisi:    this.form.ekspedisi,
        paket:        this.form.paket,
        tanggalKirim: this.form.tanggalKirim,
        total:        this.totalHarga,
        status:       'Menunggu Proses',
        perjalanan: [
          { waktu: waktu, keterangan: 'DO dibuat, menunggu proses pengiriman.' }
        ]
      };

      this.doList.push(newDO);
      this.showForm      = false;
      this.paketTerpilih = null;
      this.totalHarga    = 0;
      this.showNotification('📦 ' + noDO + ' berhasil ditambahkan!', 'success');
    },

    /**
     * viewDetail(doItem)
     * Tampilkan modal detail perjalanan DO.
     */
    viewDetail: function (doItem) {
      this.selectedDO = doItem;
    },

    /** Tutup modal detail */
    closeDetail: function () {
      this.selectedDO = null;
    },

    /**
     * showNotification(message, type)
     * Tampilkan toast notifikasi selama 3 detik.
     */
    showNotification: function (message, type) {
      this.notification = { show: true, message: message, type: type };
      var self = this;
      setTimeout(function () {
        self.notification.show = false;
      }, 3000);
    }
  },

  // ── WATCHERS ─────────────────────────────────────────────
  watch: {
    /**
     * Watcher 1: form.paket
     * Saat paket dipilih, otomatis update paketTerpilih dan totalHarga.
     * Ini adalah inti dari fitur "total harga otomatis dari paket".
     */
    'form.paket': function (newKode) {
      if (newKode) {
        var ditemukan = this.paketList.find(function (p) { return p.kode === newKode; });
        this.paketTerpilih = ditemukan || null;
        this.totalHarga    = ditemukan ? ditemukan.harga : 0;
      } else {
        this.paketTerpilih = null;
        this.totalHarga    = 0;
      }
    },

    /**
     * Watcher 2: form.nim
     * Validasi NIM secara realtime saat pengguna mengetik.
     * Menampilkan pesan error langsung tanpa perlu submit.
     */
    'form.nim': function (newVal) {
      if (!newVal) {
        // Hapus error jika field dikosongkan
        Vue.delete(this.formErrors, 'nim');
        return;
      }
      if (!/^\d+$/.test(newVal)) {
        Vue.set(this.formErrors, 'nim', 'NIM hanya boleh berisi angka.');
      } else if (newVal.length < 8) {
        Vue.set(this.formErrors, 'nim', 'NIM minimal 8 digit angka.');
      } else {
        Vue.delete(this.formErrors, 'nim');
      }
    },

    /**
     * Watcher 3: form.nama
     * Validasi Nama secara realtime.
     */
    'form.nama': function (newVal) {
      if (!newVal) {
        Vue.delete(this.formErrors, 'nama');
        return;
      }
      if (newVal.trim().length < 3) {
        Vue.set(this.formErrors, 'nama', 'Nama minimal 3 karakter.');
      } else {
        Vue.delete(this.formErrors, 'nama');
      }
    }
  }
});
