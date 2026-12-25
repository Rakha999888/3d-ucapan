# Kartu Natal 3D

Situs untuk membuat kartu ucapan Natal. Ada 20 desain, dan setiap kartu terbuka menjadi adegan animasi 3D yang berbeda. Pengguna menulis penerima, ucapan, dan pengirim, lalu membagikan kartunya lewat tautan.

## Menjalankan

Tidak ada proses build. Sajikan folder ini dengan server statis apa pun:

```
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Menerbitkan dengan GitHub Pages

Buka Settings > Pages, pilih "Deploy from a branch", lalu `main` dan `/ (root)`. Alamatnya: https://rakha999888.github.io/3d-ucapan/

## Isi

- `index.html`, `css/gaya.css`: halaman dan tampilan
- `js/core.js`: mesin 3D bersama (kamera, cahaya, panel ucapan, bahan)
- `js/cards/`: satu berkas untuk setiap kartu
- `js/app.js`: galeri, editor, tautan publik, sawer, FAQ, jumlah pengguna
- `js/musik.js`: lagu Natal domain publik, dimainkan dengan Web Audio
- `img/`: sampul 3D dan gambar pratinjau tautan

## Privasi

Teks ucapan hanya tersimpan di browser pembuatnya dan di dalam tautan yang ia bagikan (bagian setelah `#`, yang tidak dikirim ke server). Siapa pun yang memegang tautan itu bisa membaca kartunya. Jumlah pengguna dihitung satu kali per browser lewat layanan Abacus, tanpa mengirim isi kartu.

Memakai [three.js](https://threejs.org) r160 (lisensi MIT).
