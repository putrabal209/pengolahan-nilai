# Pengolahan Nilai Rapor

Aplikasi pengolahan nilai rapor untuk guru: input nilai, asesmen awal dan formatif, presensi, deskripsi, peringkat, cetak PDF, ekspor Excel, serta backup dan restore.

Developed by SURIANI, S.Pd.

## Isi folder
| Berkas | Fungsi |
|---|---|
| `index.html` | Aplikasi (HTML, CSS, JavaScript, logo, dan kop sudah menyatu) |
| `manifest.json`, `sw.js`, `assets/icons/` | Pemasangan di perangkat dan mode offline |
| `source-backup/` | Kode sumber untuk pengembangan; `python rakit.py` membuat ulang `index.html` |
| `deployment/DEPLOYMENT-GUIDE.md` | Panduan GitHub, GitHub Pages, Netlify, pembaruan, backup |

## Data dan privasi
- Data tersimpan di browser pengguna (LocalStorage dan IndexedDB), tidak di GitHub atau Netlify.
- Paket ini tidak memuat nama atau nilai murid. Jangan pernah mengunggah file backup `.json` ke repository.
- Wajib backup rutin: Pengaturan > Backup & Recovery > Backup lengkap.

## Backend
Tidak diperlukan. Sinkron Google Sheets bersifat opsional dan memakai Google Apps Script milik pengguna. URL dan kunci diisi di aplikasi, jangan ditulis di berkas publik. Aplikasi ini tidak memiliki login: siapa pun yang membuka perangkat/browser Anda dapat melihat datanya, jadi kunci layar perangkat.
