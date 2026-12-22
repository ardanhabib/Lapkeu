# Keuangan Pribadi

Database: Google Sheets. Backend: Apps Script. Frontend: Apps Script atau GitHub Pages.

## 1. Apps Script
1. Buat Spreadsheet baru, buka Ekstensi > Apps Script.
2. Tempel `Code.gs`. Buat file HTML bernama `Index`, tempel isi `index.html`.
3. Setelan Project > Properti Skrip: tambah `KUNCI` berisi kata sandi acak minimal 20 karakter.
4. Jalankan fungsi `doGet` sekali dan beri izin.
5. Deploy > Deployment baru > Aplikasi web. Jalankan sebagai: Saya. Akses: Siapa saja.
6. Salin URL `/exec`.

## 2. Pindahkan data lama (opsional)
Lakukan sebelum membuka aplikasi. Untuk tiap sheet (Transaksi, Target, Kategori): pilih sheet-nya, File > Impor > Upload `data-<NamaSheet>.csv` > "Ganti sheet saat ini".

## 3. GitHub Pages
1. Di `index.html`, ganti `TEMPEL_URL_EXEC_DI_SINI` dengan URL `/exec`.
2. Buat repository, upload `index.html`, `Code.gs`, `README.md`, `.gitignore`. Jangan upload file CSV.
3. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
4. Buka `https://USERNAME.github.io/NAMA-REPO/`, masukkan kunci.

## Memperbarui
- Tampilan di GitHub: commit `index.html` yang baru.
- Apps Script: tempel kode baru, lalu Deploy > Kelola deployment > Edit > Versi baru.

## Keamanan
Akses "Siapa saja" diperlukan untuk GitHub Pages; data dilindungi oleh `KUNCI`. Jangan tulis kunci di kode. Jika hanya memakai Apps Script, akses bisa diubah ke "Hanya saya".
