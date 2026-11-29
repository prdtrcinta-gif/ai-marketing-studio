# AI Marketing Studio — MVP 1.0

Aplikasi awal untuk membuat materi promosi produk affiliate atau usaha lokal.

## Fitur
- Mode Produk Affiliate atau Usaha/Tempat.
- Form nama, keunggulan, target audiens, dan gaya promosi.
- Unggah foto dari HP.
- Generator hook, naskah video pendek, caption, dan hashtag berbasis template.
- Salin semua teks.
- Buat dan unduh poster PNG sederhana.

## Batasan
Generator naskah masih berbasis template lokal, bukan AI generatif online. Belum ada pembuatan model manusia AI, text-to-speech AI, pengambilan detail otomatis dari link affiliate, atau rendering video otomatis. Fitur tersebut memerlukan integrasi layanan tambahan; layanan gratis biasanya memiliki batas penggunaan dan ketentuan sendiri.

## Membuat APK lewat GitHub
1. Buat repository GitHub baru.
2. Ekstrak ZIP ini, lalu unggah **isi folder proyek** ke repository (jangan unggah ZIP sebagai satu file).
3. Pastikan branch utama bernama `main`.
4. Buka tab **Actions** dan pilih workflow **Build Android APK**.
5. Tekan **Run workflow**. Workflow juga otomatis berjalan setiap ada push ke `main`.
6. Setelah selesai, buka proses yang berhasil dan cari bagian **Artifacts**.
7. Unduh `ai-marketing-studio-debug-apk`, ekstrak, lalu instal `app-debug.apk` di Android. Izinkan instalasi dari sumber tersebut jika diminta.

## Build lokal
Butuh Node.js 20+ dan Android SDK:
- `npm install`
- `npm run build`
- `npx cap add android`
- `npx cap sync android`

APK dari workflow adalah APK debug untuk pengujian. Untuk distribusi publik, buat build release dan tanda tangani dengan keystore sendiri.
