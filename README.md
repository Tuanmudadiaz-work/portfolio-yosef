# Portfolio Yosef Bartolumeus Dias

Website portfolio satu halaman. Semua teks, tampilan, dan animasi ada di `public/index.html`.

## Menjalankan di komputer

Butuh Node.js versi 18 ke atas.

```bash
npm install
npm start
```

Buka http://localhost:3000.

## Mengubah isi

- **Teks dan angka project:** cari `const work=` di `public/index.html`.
- **Karakter di atas panel:** gerakan dan daftar kegiatannya di `public/me.js` (`ACTS`), gambarnya di `public/me-pose.js` (dibuat otomatis dari `_bahan/karakter`, jangan diedit manual).
- **Mode kanvas (seleksi ala Figma saat hover):** `public/canvas.js`; daftar elemennya di `LAYERS`.
- **Terjemahan (Jepang, Jerman, Prancis, Spanyol):** `public/lang.js`. Kalau teks Inggris diubah, ubah juga barisnya di sana.
- **Video project:** ganti `public/video/<id>.mp4` dan sampulnya `public/video/<id>.jpg` (1280x720). Kalau isi videonya berubah, ubah juga deskripsinya di `const alts=`.
- **CV (tombol Resume):** ganti `public/cv-yosef-dias.pdf`.
- **Foto halaman About:** `public/img/room.jpg`.

Path file ditulis relatif (`video/...`, bukan `/video/...`) supaya tetap jalan di alamat `/portfolio-yosef/`.

## Online-kan

Setiap push ke branch `main`, GitHub Actions (`.github/workflows/pages.yml`) menjalankan `npm run build` lalu mempublikasikan folder `dist/` ke GitHub Pages.

## Bahan video

Folder `_bahan/` berisi file mentah pembuat video dan preview lama. Folder ini hanya ada di komputer, tidak ikut ke GitHub.
