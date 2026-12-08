# Aljabar Fishing

Game edukasi matematika interaktif untuk mempelajari pola ubin, operasi aljabar, dan pecahan bentuk aljabar.

## Menjalankan

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Hasil produksi berada di folder `dist/`.

## GitHub Pages

1. Unggah seluruh isi folder ini ke repository GitHub pada branch `main`.
2. Buka **Settings → Pages** dan pilih **GitHub Actions** sebagai source.
3. Push ke `main`. Workflow di `.github/workflows/deploy.yml` akan membangun dan menerbitkan `dist/`.
4. Situs akan tersedia di `https://USERNAME.github.io/NAMA-REPOSITORY/`.

Komponen permainan lama tetap menggunakan pola global `window.React`, `window.LucideReact`, dan `window.*`; `src/main.jsx` menginisialisasi dependensi sesuai urutan. Progres tersimpan di `localStorage` browser. Catatan keamanan: `algebraEngine.js` memakai `new Function` untuk evaluasi ekspresi; gunakan hanya untuk input latihan yang tervalidasi dan pertimbangkan parser matematika khusus untuk pengembangan lanjutan.
