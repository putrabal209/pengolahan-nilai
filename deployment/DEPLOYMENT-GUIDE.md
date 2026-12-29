# Panduan Deployment

## 0. Sebelum mengganti versi yang sudah dipakai
1. Buka aplikasi lama > Pengaturan > Backup & Recovery > **Backup lengkap**. Simpan file `.json`.
2. Data melekat pada **alamat situs**. Jika alamat tetap sama, data tetap ada. Jika alamat berubah (misalnya pindah dari Netlify ke GitHub Pages), pulihkan dari file backup di alamat baru.

## 1. Unggah ke GitHub
1. Masuk ke github.com > **New repository**, misalnya `pengolahan-nilai-rapor`.
2. Pilih **Add file > Upload files** (atau tautan "uploading an existing file").
3. Seret **isi** folder `PENGOLAHAN-NILAI-RAPOR-DEPLOY` (bukan foldernya), sehingga `index.html` berada di bagian paling atas repository. Gunakan laptop/komputer agar folder ikut terunggah.
4. Tekan **Commit changes**.

**Jangan unggah** folder `CADANGAN-PRIBADI-JANGAN-DIUNGGAH`, ZIP cadangan lama, atau file backup `.json`.

## 2. Aktifkan GitHub Pages
1. Repository > **Settings > Pages**.
2. Source: **Deploy from a branch**. Branch: `main`, folder `/ (root)`. **Save**.
3. Tunggu beberapa menit. Alamatnya berbentuk `https://NAMA-AKUN.github.io/pengolahan-nilai-rapor/`.

Untuk akun gratis, GitHub Pages umumnya memerlukan repository publik. Paket ini aman dari nama murid, tetapi nama sekolah, nama dan NIP guru, serta logo akan terlihat publik.

## 3. Deployment Netlify
- **Situs yang sudah ada:** buka situs di Netlify > tab **Deploys** > seret folder `PENGOLAHAN-NILAI-RAPOR-DEPLOY` ke area unggah. Alamat tidak berubah, data tetap ada.
- **Situs baru:** app.netlify.com > **Add new site > Deploy manually** > seret folder yang sama.
- Dari GitHub: **Import from Git**, build command dikosongkan, publish directory: root.

Selalu unggah **seluruh folder**. Mengunggah `index.html` saja ke Netlify akan menghilangkan `sw.js`, manifest, dan ikon.

## 4. Pasang di HP atau komputer
Buka alamat situs > Pengaturan > Aplikasi & Pembaruan > **Pasang di perangkat ini**, atau menu browser > "Tambahkan ke layar utama". Buka sekali dengan internet agar mode offline siap.

## 5. Memperbarui aplikasi
1. Ganti `index.html` di GitHub atau unggah ulang folder ke Netlify.
2. Di perangkat pengguna:
   - **Otomatis:** saat dibuka dengan internet, versi baru dipasang dan halaman dimuat ulang. Jika sedang dipakai, muncul pemberitahuan.
   - **Manual:** muncul pemberitahuan; tekan **Perbarui sekarang**, atau Pengaturan > Aplikasi & Pembaruan > **Periksa pembaruan**.
3. `sw.js` tidak perlu diubah. Jika ikon atau manifest diganti, naikkan `pnr-shell-v1` menjadi `v2` di `sw.js`.

## 6. Backup dan pemulihan
- **Backup:** Pengaturan > Backup & Recovery > Backup lengkap. Minimal seminggu sekali; simpan di Google Drive pribadi dan flashdisk.
- **Restore:** menu yang sama > Pilih file backup. Aplikasi membuat salinan pengaman sebelum menimpa.
- **Perangkat baru:** buka situs, lalu restore dari backup terbaru.

## 7. Portal aplikasi induk
- Portal cukup menaruh **tautan** ke alamat aplikasi ini (buka penuh, bukan di dalam iframe). Di dalam iframe, browser dapat memisahkan penyimpanan atau memblokir unduhan, sehingga data terlihat kosong.
- Kunci data aplikasi: `nilaiRaporV1*` (LocalStorage) dan `nilaiRaporDB` (IndexedDB). Aplikasi lain pada domain yang sama tidak boleh memakai nama itu atau menjalankan `localStorage.clear()`.
- Jangan menaruh dua salinan aplikasi ini pada satu domain: keduanya akan berbagi data.
