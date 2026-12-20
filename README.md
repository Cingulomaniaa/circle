# Circle — aplikasi Android siap uji

Proyek ini membungkus aplikasi web Circle (folder `www/`) menjadi aplikasi Android dengan Capacitor.
Hasil akhirnya adalah file **APK debug** yang bisa langsung dipasang di HP Android untuk pengujian.

Folder `android/` tidak disertakan. Folder itu dibuat otomatis (lengkap dengan ikon, splash, dan izin mikrofon)
saat `npm install` / `npm ci` berjalan, baik di komputermu maupun di GitHub.

## Cara 1 (paling mudah, tanpa Android Studio): build di GitHub

1. Buat repositori di github.com (gratis).
2. Ekstrak zip ini. Buka **di dalam** folder hasil ekstrak, tekan Ctrl+A untuk memilih semua isinya
   (termasuk folder `.github`, `www`, `assets`, `scripts`), lalu seret ke halaman **Add file > Upload files**
   di repositori. Jangan menyeret file zip-nya atau folder induknya. Klik **Commit changes**.
3. Buka tab **Actions**. Workflow **Build APK Android** berjalan otomatis setelah commit.
   Jika belum jalan, pilih workflow itu lalu tekan **Run workflow**.
4. Tunggu sekitar 5–10 menit sampai ada tanda centang hijau.
5. Klik run tersebut, turun ke bagian **Artifacts**, lalu unduh **circle-debug-apk**. Ini file zip berisi `app-debug.apk`.
6. Ekstrak zip, kirim `app-debug.apk` ke HP (kabel USB, Google Drive, atau WhatsApp ke diri sendiri).
7. Di HP, buka file APK dan izinkan **Install dari sumber ini / Install unknown apps** bila diminta. Jika Play Protect
   memberi peringatan, pilih **Install tetap** (wajar untuk APK debug buatan sendiri).

Jika build gagal (tanda silang merah), klik run itu, klik job **apk** di menu kiri, lalu buka langkah yang bertanda
merah. Pesan error di sana adalah petunjuk perbaikan yang paling cepat.

## Cara 2: build di komputer dengan Android Studio

Butuh Node.js 24 atau lebih baru dan Android Studio.

```bash
npm install          # otomatis membuat folder android/
npx cap sync android
npx cap open android
```

Di Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Hasilnya ada di
`android/app/build/outputs/apk/debug/app-debug.apk`.
Untuk langsung menjalankan di HP yang tersambung USB (USB debugging aktif): `npx cap run android`.

## Yang perlu diketahui

- **Internet:** font sudah ikut di dalam aplikasi, tetapi foto avatar dan foto cover memakai tautan Unsplash di
  `www/index.html`, jadi gambar itu baru muncul saat HP online.
- **Data:** disimpan di penyimpanan lokal aplikasi (`localStorage`). Data hilang jika aplikasi di-uninstall atau datanya dihapus.
  Teman di tab Teman masih data contoh di HP ini, belum terhubung ke pengguna lain.
- **Mikrofon:** fitur Suara akan meminta izin mikrofon saat pertama dipakai. Izinnya ditambahkan otomatis oleh
  `scripts/prepare-android.mjs`.
- **Tombol Back:** menutup jendela yang sedang terbuka, lalu kembali ke Timeline, lalu keluar dari aplikasi.
- **Ikon dan splash:** sumbernya di folder `assets/`. Ganti file di sana, commit, dan build ulang.
- **Ikon status bar terbalik** (hitam di atas header merah)? Di `capacitor.config.json`, ubah `"style": "DARK"` menjadi `"LIGHT"`,
  lalu commit dan build ulang.
- **Mengubah nama paket:** ganti `appId` di `capacitor.config.json` (misalnya `com.namakamu.circle`), lalu commit.
- **Mengubah isi aplikasi:** edit `www/index.html`, commit. Build baru berjalan otomatis.
- **APK debug hanya untuk uji.** Untuk Google Play dibutuhkan AAB yang ditandatangani (rilis) dengan keystore pribadi.
