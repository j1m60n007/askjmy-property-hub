# ASKJMY Property Hub — Revised Prototype

## Menjalankan
Buka `index.html` di browser atau gunakan Live Server dari VS Code.

## Struktur
- `index.html`
- `css/style.css`
- `js/main.js`
- `public/images/brand/askjmy-logo.png` — logo dari file yang diberikan user
- `public/images/projects/` — folder untuk aset proyek lokal

## Pembaruan
- Logo ASKJMY yang diberikan telah dipotong dari ruang kosong dan latar belakangnya dibuat transparan.
- Foto hero menggunakan foto arsitektur rumah generik dari sumber Squarespace/Modern DB; bukan proyek yang dipasarkan.
- Foto proyek memakai gambar yang ditemukan dari website proyek atau sumber publik terkait: Amesta Living, Puri Galaxy, Central Park MERR, Pantai Mentari, Grand Sunrise, dan Harvest Link.
- Foto Astha Prambanan dan Verdant Grove belum dipasang karena belum berhasil memperoleh URL gambar proyek yang dapat diverifikasi pada pencarian ini. Kedua kartu memakai placeholder, bukan foto rumah generik yang berisiko disalahartikan sebagai aset proyek.
- Foto-foto proyek saat ini dimuat melalui URL sumber (hotlink). Untuk produksi, sebaiknya gunakan aset yang Anda miliki/diizinkan untuk digunakan, simpan ke `public/images/projects/`, lalu ubah URL di `js/main.js` menjadi path lokal agar lebih stabil dan optimal.

## Catatan hak penggunaan
Foto dari situs pihak ketiga tetap tunduk pada ketentuan pemilik/penerbit. Sebelum deployment publik, pastikan izin penggunaan atau ganti dengan foto proyek yang diberikan developer/marketing.

## Pemeriksaan sebelum produksi
- Konfirmasi penggunaan foto dan hak publikasi.
- Ganti placeholder Astha Prambanan dan Verdant Grove dengan foto proyek yang benar.
- Optimalkan foto ke WebP/AVIF dan simpan lokal.
- Tambahkan sitemap.xml, robots.txt, favicon, OG image, schema valid, GA4 dan event tracking WhatsApp.
- Uji tautan, responsive layout, aksesibilitas, dan Core Web Vitals.
