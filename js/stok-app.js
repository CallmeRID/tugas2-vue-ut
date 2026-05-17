var stokApp = new Vue({
  el: '#app',

  // ── DATA ────────────────────────────────────────────────
  data: {
    // Judul halaman
    pageTitle:    'Stok Bahan Ajar',
    pageSubtitle: 'Kelola ketersediaan bahan ajar seluruh UT Daerah (UPBJJ).',

    // Data master stok (deep copy agar data global tidak termodifikasi)
    stok: JSON.parse(JSON.stringify(stokData)),

    // Referensi daftar
    upbjjList: upbjjList,
    kategoriList: kategoriList,

    // ── State Filter ──
    filterUPBJJ:   '',   // v-model filter UT Daerah
    filterKategori:'',   // v-model filter Kategori (dependent)
    filterMenipis: false,// v-model checkbox stok menipis
    filterKosong:  false,// v-model checkbox stok kosong
    sortBy:        '',   // v-model sort option

    // ── State Form ──
    showForm:   false,  // v-if tampil/sembunyi modal form
    isEditing:  false,  // apakah mode edit
    editIndex:  -1,     // index item yang diedit

    // Object form (v-model dua arah)
    form: {
      kode:       '',
      judul:      '',
      kategori:   '',
      upbjj:      '',
      lokasiRak:  '',
      harga:      '',
      qty:        '',
      safety:     '',
      catatanHTML:''
    },

    // Error validasi per field
    formErrors: {},

    // Preview status (dari watcher qty & safety)
    previewStatus: '', // 'aman' | 'menipis' | 'kosong' | ''

    // Toast notifikasi
    notification: { show: false, message: '', type: '' }
  },

  // ── COMPUTED ─────────────────────────────────────────────
  computed: {
    /**
     * filteredAndSortedStock
     * Mengembalikan array stok yang sudah difilter & diurutkan.
     * Menggunakan computed agar tidak recompute kecuali dependency berubah.
     */
    filteredAndSortedStock: function () {
      var result = this.stok.slice(); // salin array

      // Filter berdasarkan UT Daerah (UPBJJ)
      if (this.filterUPBJJ) {
        result = result.filter(function (item) {
          return item.upbjj === this.filterUPBJJ;
        }, this);
      }

      // Filter Kategori – hanya aktif jika UPBJJ sudah dipilih (dependent)
      if (this.filterUPBJJ && this.filterKategori) {
        result = result.filter(function (item) {
          return item.kategori === this.filterKategori;
        }, this);
      }

      // Filter stok menipis (qty > 0 && qty < safety)
      if (this.filterMenipis) {
        result = result.filter(function (item) {
          return item.qty > 0 && item.qty < item.safety;
        });
      }

      // Filter stok kosong (qty === 0)
      if (this.filterKosong) {
        result = result.filter(function (item) {
          return item.qty === 0;
        });
      }

      // Sorting
      if (this.sortBy === 'judul') {
        result.sort(function (a, b) {
          return a.judul.localeCompare(b.judul);
        });
      } else if (this.sortBy === 'qty') {
        result.sort(function (a, b) {
          return a.qty - b.qty;
        });
      } else if (this.sortBy === 'harga') {
        result.sort(function (a, b) {
          return a.harga - b.harga;
        });
      }

      return result;
    },

    // Statistik ringkas untuk stat-card
    totalStok: function () { return this.stok.length; },
    jumlahAman: function () {
      return this.stok.filter(function (s) { return s.qty >= s.safety; }).length;
    },
    jumlahMenipis: function () {
      return this.stok.filter(function (s) { return s.qty > 0 && s.qty < s.safety; }).length;
    },
    jumlahKosong: function () {
      return this.stok.filter(function (s) { return s.qty === 0; }).length;
    }
  },

  // ── METHODS ──────────────────────────────────────────────
  methods: {
    /**
     * getStatus(item)
     * Mengembalikan object { label, cls } berdasarkan qty vs safety.
     * Digunakan di template dengan v-bind:class dan mustache.
     */
    getStatus: function (item) {
      if (item.qty === 0) {
        return { label: '⛔ Kosong',  cls: 'status-kosong' };
      }
      if (item.qty < item.safety) {
        return { label: '⚠️ Menipis', cls: 'status-menipis' };
      }
      return { label: '✅ Aman',     cls: 'status-aman' };
    },

    /**
     * formatHarga(harga)
     * Memformat angka menjadi format rupiah.
     */
    formatHarga: function (harga) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency', currency: 'IDR', minimumFractionDigits: 0
      }).format(harga);
    },

    /**
     * updatePreviewStatus()
     * Menghitung preview status saat form qty/safety berubah (dipanggil watcher).
     */
    updatePreviewStatus: function () {
      var qty    = parseInt(this.form.qty);
      var safety = parseInt(this.form.safety);
      if (isNaN(qty) || isNaN(safety) || this.form.qty === '' || this.form.safety === '') {
        this.previewStatus = '';
        return;
      }
      if (qty === 0)         this.previewStatus = 'kosong';
      else if (qty < safety) this.previewStatus = 'menipis';
      else                   this.previewStatus = 'aman';
    },

    // ── Form Actions ──

    /** Buka modal dalam mode tambah */
    showAddForm: function () {
      this.isEditing = false;
      this.editIndex = -1;
      this.resetForm();
      this.showForm = true;
    },

    /**
     * editItem(item)
     * Buka modal dalam mode edit, prefill form dengan data item.
     */
    editItem: function (item) {
      this.isEditing  = true;
      this.editIndex  = this.stok.indexOf(item);
      // Salin semua property item ke form (spread operator)
      this.form = Object.assign({}, item);
      this.showForm   = true;
      this.formErrors = {};
      this.updatePreviewStatus();
    },

    /**
     * addItem()
     * Tambah bahan ajar baru setelah validasi lolos.
     */
    addItem: function () {
      if (!this.validateForm()) return;
      var newItem = {
        kode:        this.form.kode.trim().toUpperCase(),
        judul:       this.form.judul.trim(),
        kategori:    this.form.kategori,
        upbjj:       this.form.upbjj,
        lokasiRak:   this.form.lokasiRak.trim(),
        harga:       parseInt(this.form.harga),
        qty:         parseInt(this.form.qty),
        safety:      parseInt(this.form.safety),
        catatanHTML: this.form.catatanHTML.trim()
      };
      this.stok.push(newItem);
      this.showForm = false;
      this.resetForm();
      this.showNotification('✅ Bahan ajar baru berhasil ditambahkan!', 'success');
    },

    /**
     * updateItem()
     * Simpan perubahan data bahan ajar yang sedang diedit.
     */
    updateItem: function () {
      if (!this.validateForm()) return;
      var updated = {
        kode:        this.form.kode.trim().toUpperCase(),
        judul:       this.form.judul.trim(),
        kategori:    this.form.kategori,
        upbjj:       this.form.upbjj,
        lokasiRak:   this.form.lokasiRak.trim(),
        harga:       parseInt(this.form.harga),
        qty:         parseInt(this.form.qty),
        safety:      parseInt(this.form.safety),
        catatanHTML: this.form.catatanHTML.trim()
      };
      // Vue.set agar reaktivitas terjaga saat mengganti object di array
      Vue.set(this.stok, this.editIndex, updated);
      this.showForm = false;
      this.resetForm();
      this.showNotification('✅ Data bahan ajar berhasil diperbarui!', 'success');
    },

    /**
     * validateForm()
     * Validasi semua field form. Mengembalikan true jika valid.
     */
    validateForm: function () {
      this.formErrors = {};
      var f = this.form;

      if (!f.kode || !f.kode.trim())
        this.formErrors.kode = 'Kode mata kuliah wajib diisi.';
      if (!f.judul || !f.judul.trim())
        this.formErrors.judul = 'Judul wajib diisi.';
      if (!f.kategori)
        this.formErrors.kategori = 'Kategori wajib dipilih.';
      if (!f.upbjj)
        this.formErrors.upbjj = 'UT Daerah wajib dipilih.';
      if (!f.lokasiRak || !f.lokasiRak.trim())
        this.formErrors.lokasiRak = 'Lokasi rak wajib diisi.';
      if (f.harga === '' || isNaN(f.harga) || Number(f.harga) < 0)
        this.formErrors.harga = 'Harga harus berupa angka positif.';
      if (f.qty === '' || isNaN(f.qty) || Number(f.qty) < 0)
        this.formErrors.qty = 'Qty harus berupa angka (≥ 0).';
      if (f.safety === '' || isNaN(f.safety) || Number(f.safety) <= 0)
        this.formErrors.safety = 'Safety stock harus berupa angka > 0.';

      // Cek duplikat kode (skip jika sedang edit item yang sama)
      if (f.kode && f.kode.trim()) {
        var kodeUpper = f.kode.trim().toUpperCase();
        var self = this;
        var duplikat = this.stok.some(function (item, idx) {
          return item.kode === kodeUpper && idx !== self.editIndex;
        });
        if (duplikat)
          this.formErrors.kode = 'Kode sudah terdaftar. Gunakan kode lain.';
      }

      return Object.keys(this.formErrors).length === 0;
    },

    /**
     * resetFilter()
     * Reset semua filter & sort ke kondisi awal.
     */
    resetFilter: function () {
      this.filterUPBJJ   = '';
      this.filterKategori= '';
      this.filterMenipis = false;
      this.filterKosong  = false;
      this.sortBy        = '';
    },

    /** Reset form ke nilai kosong */
    resetForm: function () {
      this.form = {
        kode: '', judul: '', kategori: '', upbjj: '',
        lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: ''
      };
      this.formErrors   = {};
      this.previewStatus= '';
    },

    /** Batal dan tutup modal */
    cancelForm: function () {
      this.showForm = false;
      this.resetForm();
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
     * Watcher 1: filterUPBJJ
     * Setiap kali UT Daerah diganti, reset pilihan kategori.
     * Ini mengimplementasikan "dependent options".
     */
    filterUPBJJ: function (newVal) {
      this.filterKategori = '';
      // Jika UPBJJ dikosongkan, kosongkan juga kategori
      if (!newVal) {
        this.filterKategori = '';
      }
    },

    /**
     * Watcher 2: form.qty
     * Setiap kali nilai qty di form berubah, update preview status.
     */
    'form.qty': function () {
      this.updatePreviewStatus();
    },

    /**
     * Watcher 3: form.safety
     * Setiap kali nilai safety di form berubah, update preview status.
     */
    'form.safety': function () {
      this.updatePreviewStatus();
    }
  }
});
