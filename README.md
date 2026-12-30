# Dashboard Cuti CKB

- `index.html`: form karyawan (bisa diinstal di HP)
- `supervisor.html`: monitoring supervisor
- `Code.gs`: kode backend, ditempel di Apps Script

## 1. Apps Script
1. Buka project Apps Script yang lama, ganti isi `Code.gs`, hapus semua file HTML.
2. Deploy > Manage deployments > Edit > New version. Execute as: Me. Akses: Anyone.
3. Salin URL yang berakhiran `/exec`.
4. Jalankan fungsi `buatLinkSupervisor` dan salin `#key=...` dari Execution log.

## 2. GitHub
1. Buka `config.js`, tempel URL `/exec`.
2. Buat repository publik, lalu Add file > Upload files, unggah semua file.
3. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.

## 3. Alamat
- Karyawan: `https://USERNAME.github.io/NAMA-REPO/`
- Supervisor: `https://USERNAME.github.io/NAMA-REPO/supervisor.html#key=...`

Jangan pernah menulis kunci supervisor ke dalam file di GitHub.
