# BelanjaJelas

Mini app contoh toko online yang jujur dan ramah pemula maupun lansia: ada **Mode Mudah** (teks besar),
tombol **Bacakan Info Produk**, **checkout transparan** tanpa centang otomatis, dan **kontrol privasi**.

## Cara menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

> Font (Sora, Instrument Sans, Red Hat Mono) dan ikon (Material Symbols) dimuat dari Google Fonts,
> jadi perlu koneksi internet agar tampilannya sama persis.

## Struktur folder

```
belanjajelas/
├── index.html              Markup 4 layar: Beranda (#s1), Detail (#s2), Checkout (#s3), Privasi (#s4)
├── favicon.svg             Ikon tab browser
├── manifest.webmanifest    Metadata agar bisa "Tambahkan ke layar utama"
├── css/
│   ├── tailwind.css        Tailwind v3.4.17 hasil kompilasi (jangan diedit manual)
│   └── style.css           Aturan kustom: ikon Material Symbols, atribut [hidden], dasar halaman
├── js/                     Dimuat berurutan di akhir index.html (urutan penting)
│   ├── assets.js           Lokasi gambar utama halaman detail (HERO)
│   ├── home.js             Mode Mudah, filter kategori, tombol suara pencarian
│   ├── product-detail.js   Pilihan ukuran kemasan, tombol Bacakan Info Produk
│   ├── checkout.js         Tambahan opsional, metode bayar, total biaya
│   ├── privacy.js          Sakelar pengaturan privasi
│   └── navigation.js       Pindah layar, data produk, sinkronisasi harga ke checkout
└── assets/images/
    ├── beras-detail.png    Gambar besar halaman detail (354×220)
    ├── beras-thumb.png     Thumbnail beras (92×92), dipakai di Beranda dan Checkout
    ├── blender-thumb.png   Thumbnail blender (92×92)
    └── kemeja-thumb.png    Thumbnail kemeja batik (92×92)
```

## Catatan untuk pengembangan

- **Mengubah tampilan:** `css/tailwind.css` hanya berisi class Tailwind yang *sudah dipakai* di `index.html`.
  Class baru yang belum ada di file itu tidak akan berefek sampai CSS dikompilasi ulang dengan Tailwind
  (atau tambahkan aturan manual di `css/style.css`).
- **Menambah produk:** tambahkan kartu di `#product-list` pada `index.html`, lalu tambahkan datanya
  (nama, toko, harga, ongkir, ringkasan) pada array `P` di `js/navigation.js`. Urutan kartu = urutan array.
- **Urutan skrip:** `navigation.js` memakai `window.baseTotal` (dari `checkout.js`) dan `HERO` (dari `assets.js`),
  jadi pertahankan urutan pemuatannya.
