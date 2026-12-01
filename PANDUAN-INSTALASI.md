# Panduan Instalasi — UjianKu CBT (Tahap Inti)

## A. Backend (Google Apps Script)
1. Buka https://script.google.com → **Proyek baru**.
2. Ganti isi `Code.gs` dengan isi berkas **Kode.gs** (salin-tempel).
3. ⚙️ Setelan Proyek → centang **Show "appsscript.json"** → ganti isinya dengan berkas **appsscript.json**.
4. Pilih fungsi `setupAppEnvironment` → ▶ Run → izinkan akses. **Cukup sekali** (aman diulang, tidak menimpa rahasia).
5. Buka **Execution log** dan **catat sekarang** username + sandi `admin` dan `siswa1`, serta token demo `DEMO123`. Sandi hanya tampil sekali.
6. **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone** → salin URL berakhiran `/exec`.
7. Setiap mengubah kode: **Deploy → Manage deployments → ✏️ → New version** (jangan New deployment).

Rahasia (`SESSION_SECRET`, ID spreadsheet) dibuat otomatis dan hanya disimpan di **Script Properties**. Jangan menambah editor proyek sembarangan dan jangan membagikan spreadsheet database.

## B. Frontend (GitHub Pages)
1. Ekstrak `ujianku-cbt-frontend.zip` → hasilnya folder **`ujianku-cbt`**. Folder inilah yang di-`git init`.
2. Buka `js/config.js`, ganti `GANTI_DENGAN_ID_DEPLOYMENT` dengan URL `/exec` dari langkah A6.
3. Buka PowerShell/Terminal **di dalam folder `ujianku-cbt`**, lalu pastikan `dir` / `ls` menampilkan `index.html` di daftar teratas **sebelum** `git init`.
4. Buat repository **Public** baru di github.com (jangan centang README), lalu:
   ```
   git init
   git add .
   git commit -m "UjianKu CBT"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
   Saat diminta password, tempel **Personal Access Token** (layar tidak menampilkan karakter — itu normal).
5. Repo → Settings → Pages → Branch `main`, folder `/ (root)` → Save. Tunggu 1–2 menit.
6. Jangan upload lewat tombol "Upload files" di web GitHub (struktur folder `css/` dan `js/` rusak → halaman tanpa gaya).

## C. Pasang di HP (PWA)
- **Android (Chrome):** buka situs → menu ⋮ → **Instal aplikasi** / **Tambahkan ke layar utama**.
- **iPhone (Safari):** tombol Bagikan → **Tambah ke Layar Utama**. Catatan: iOS tidak mendukung mode layar penuh dari web; pindah aplikasi tetap terdeteksi.

## D. Uji cepat
1. Login `siswa1` → token `DEMO123` → jawab 3 soal → Kirim.
2. Login `admin` → Monitoring: peserta, status, jumlah pelanggaran.
3. Ulangi sebagai siswa, pindah tab 3×: modal peringatan muncul, lalu ujian dikirim otomatis.

## E. Menu Admin/Guru (baru)
Dashboard, Monitoring, Bank Soal, Jadwal, Pengguna, Mapel, Koreksi Esai, Hasil (unduh CSV). Guru hanya melihat menu bank soal, mapel, monitoring, koreksi, dan hasil.
- Soal: tulis satu opsi per baris (huruf A, B, C… dibuat otomatis), isi kunci dengan hurufnya.
- **Update backend:** tempel Kode.gs terbaru → Deploy → Manage deployments → ✏️ → **New version**. Frontend: salin file baru ke folder repo → `git add .` → `git commit` → `git push` → Ctrl+Shift+R.

## F. Modul CRM + Notifikasi WhatsApp/Email (baru)
1. Tempel **Kode.gs** dan **appsscript.json** terbaru (scope baru: kirim email, akses eksternal, trigger) → Save.
2. Jalankan fungsi **`setupModulNotif`** sekali (aman diulang) → izinkan akses baru. Ini membuat sheet `CRM_Kontak` dan `AntrianNotif` dan memasang trigger 1 menit.
3. Deploy → Manage deployments → ✏️ → **New version**. Frontend: salin file baru → `git add .` → `git commit` → `git push` → Ctrl+Shift+R.
4. Menu **CRM Kontak** → *Sinkron dari Pengguna* → isi email/WhatsApp tiap peserta (atau *Impor*: `nama,email,wa,segmen`).
5. Daftar di fonnte.com → Device → scan QR nomor WA sekolah → salin token → menu **WhatsApp & Notifikasi** → tempel token → nyalakan saklar → **Kirim tes**.
6. Token hanya disimpan di Script Properties dan hanya tampil tersamar. Notifikasi ujian tidak pernah memuat nilai.
- Batas jujur: pengiriman bergantung pada status perangkat Fonnte; email dibatasi kuota harian akun Google; balasan WA masuk tidak tercatat.

## G. Modul Template Dokumen (baru, tahap inti)
1. Tempel **Kode.gs** + **appsscript.json** terbaru (scope baru: Google Docs) → Save → jalankan **`setupModulDokumen`** sekali → izinkan akses. Log menampilkan folder **📁 UjianKu Dokumen**.
2. Deploy → Manage deployments → ✏️ → **New version**. Frontend: salin file baru → `git add .` → `git commit` → `git push` → Ctrl+Shift+R.
3. Buat template di Google Docs, **pindahkan ke folder UjianKu Dokumen**. Contoh isi:
   `{{INSTITUSI_NAMA|kapital}}` · `Nomor: {{NOMOR}}` · `Perihal: {{PERIHAL}}` · `Kepada: {{TUJUAN}}` · `{{ISI}}` · `Tanggal acara: {{TGL_ACARA}}` · `{{TANGGAL}}` · `{{NAMA_PEJABAT}}` · `{{JABATAN}}` · `{{NIP}}` · `{{QR}}`
   Penanda mewarisi huruf/ukuran/tebal dari tempat Anda menulisnya. Pengubah: `|kapital` `|judul` `|rupiah` `|terbilang` `|tanggal:dd/MM/yyyy` `|bawaan:teks`.
4. Menu **Template Dokumen**: isi **URL frontend** (GitHub Pages), tambah **pejabat + PIN 6 digit**, lalu **Pindai** (kode mis. `SK`).
5. Menu **Buat Dokumen**: pilih jenis → isi formulir → **Pratinjau PDF** → **Terbitkan** (pejabat memasukkan PIN). Nomor otomatis `001/SK/XII/2026`; PDF tersimpan di Drive; QR membuka halaman verifikasi publik.
- Dokumen terbit tidak dapat diubah; perbaikan lewat **Tarik** (wajib alasan) lalu terbitkan ulang. QR + PIN adalah tanda tangan elektronik **tidak tersertifikasi**: cukup untuk surat internal/keterangan/sertifikat kegiatan, bukan untuk dokumen yang butuh kekuatan hukum penuh.
- QR dibuat lewat layanan api.qrserver.com; hanya alamat verifikasi publik yang dikirim ke sana.

## H. Belum ada
Blok berulang `{{#…}}`/`{{?…}}`, template Sheets/Slides, multi-penanda tangan, generate massal, keluaran DOCX, editor kolom (label/tipe), deteksi nomor WA, impor soal Excel, grafik dashboard, migrasi database.

## I. Optimasi 470 peserta & uji beban (PRD 8.2)
**Yang dioptimalkan:** sesi dicari lewat indeks cache (bukan memindai sheet), sesi + urutan soal teracak disiapkan **sebelum** ujian (login tanpa lock), jadwal/pengguna/soal di-cache, autosave menulis 1 baris per peserta tanpa antre, lock hanya untuk penulisan nilai akhir, monitor tidak membaca kolom jawaban (cache 5 dtk), dan Dashboard menampilkan peserta online, jumlah permintaan/gagal, dan rata-rata respons.
**Langkah:** tempel Kode.gs terbaru → jalankan **`setupModulPerforma`** sekali → New version. Sebelum tiap ujian: menu **Monitoring → ⚙ Siapkan sesi peserta** (admin) setelah jadwal dan peserta final.

**Uji beban** (jalankan di PC dengan Node.js 18+, **bukan** saat ujian sungguhan; lebih aman di salinan spreadsheet/deployment terpisah):
```
node uji-beban.js --url=URL_EXEC --admin=admin --adminpass=SANDI_ADMIN --skenario=A --jumlah=470 --sandi=SandiUji123
node uji-beban.js --url=URL_EXEC --admin=admin --adminpass=SANDI_ADMIN --skenario=B --jumlah=470 --sandi=SandiUji123
```
Skenario A ≈ 3 menit (470 login dalam 60 detik); skenario B ≈ 15 menit (5 gelombang × 94, jeda 3 menit). Hasil: `hasil-uji-beban.md` dengan p50/p95, jumlah error/timeout, dan verdict LULUS/GAGAL terhadap target PRD. Data uji dihapus otomatis (tambahkan `--simpan-data` untuk menahan). Jika B gagal: kecilkan gelombang atau pindah ke Supabase (skill migrasi).

## J. Template & Impor File (Bank Soal, Pengguna)
- Menu **Bank Soal** dan **Pengguna** kini punya tombol **⬇ Template** (Excel, berisi contoh + petunjuk; template soal juga memuat daftar mapel yang ada) dan **⬆ Impor File** (.xlsx/.csv, pratinjau dulu, maks. 500 baris).
- Bank Soal: validasi sama dengan input manual (pg min. 2 opsi, kunci harus salah satu opsi, bobot > 0). Baris bermasalah dilaporkan beserta nomor barisnya, baris benar tetap masuk.
- Pengguna: peran **siswa** atau **guru** (admin dibuat manual). Gelombang kosong = dibagi rata 1–5 menurut urutan baris. Sandi kosong = dibuat otomatis; daftar kredensial bisa diunduh **sekali** setelah impor dan tidak disimpan di mana pun. Impor ±50 pengguna per ±30 detik, jadi 470 siswa ± 5 menit (jangan tutup halaman).
- Pustaka SheetJS 0.20.3 dimuat dari cdn.sheetjs.com saat tombol dipakai (butuh internet).
- Tempel Kode.gs terbaru → New version; salin isi ZIP ke repo → push → Ctrl+Shift+R.

## K. Gambar pada soal & soal panjang
- Editor **Bank Soal**: kolom **Gambar Pendukung** (JPG/PNG/WebP) untuk soal pilihan ganda, benar-salah, maupun esai. Gambar otomatis dikecilkan (±900 px, ≤ ±65 KB), disimpan di folder Drive **🖼️ UjianKu Gambar Soal**, dan hanya ditampilkan ke peserta yang soalnya memang termasuk ujiannya (tidak dibuka publik).
- Batas teks satu soal naik menjadi **10.000 karakter** (±1.500–2.000 kata) dengan penghitung karakter. Cukup untuk wacana/cerita Bahasa Inggris atau Indonesia. Cache soal dipecah otomatis sehingga soal panjang tidak memperlambat ujian.
- Langkah: tempel Kode.gs terbaru → New version; frontend: salin ZIP → push. Tidak perlu menjalankan fungsi setup baru (kolom gambar dibuat otomatis saat soal pertama berisi gambar disimpan). Footer harus menunjukkan **v2.5**.
- Belum ada: gambar pada opsi jawaban, gambar lewat impor Excel (tambahkan lewat editor), satu wacana dipakai bersama beberapa soal.

## L. Hapus data, Hasil Excel (KKM 65), palet rumus
- **Hapus di setiap menu:** Pengguna, Mapel, Jadwal (tabel dengan kotak centang + **🗑 Hapus Terpilih**), Bank Soal (kotak centang pada daftar soal), CRM Kontak, Hasil Ujian, Template/Pejabat dokumen, dan Dokumen berstatus DITARIK. Bila data masih punya turunan (mis. mapel yang punya soal/jadwal, jadwal yang sudah ada hasil), sistem menjelaskan isinya dan meminta konfirmasi kedua sebelum ikut menghapus. Tidak bisa menghapus akun sendiri atau admin aktif terakhir. Dokumen yang sudah TERBIT harus ditarik dulu (demi jejak audit).
- **Hasil Ujian:** filter ujian/kelas, tombol **⬇ Unduh Excel** (.xlsx, 2 lembar: Hasil dan Ringkasan). **KKM 65**: nilai ≥ 65 Lulus, di bawah 65 Remidi (berlaku di dashboard peserta dan laporan).
- **Palet Simbol & Rumus** di editor Bank Soal: simbol (², √, π, ≤, ½, Δ, α…), rumus Matematika dan IPA siap sisip, tombol x² / x₂ untuk pangkat dan indeks, dan **✨ Rapikan rumus** (x^2 → x², H_2O → H₂O, sqrt( → √(, <= → ≤). Berupa teks Unicode, jadi tampil sama di HP, laptop, dan tidak butuh internet saat ujian.
- Langkah: tempel Kode.gs terbaru → New version; frontend: salin ZIP → push. Footer harus menunjukkan **v2.6**.

## M. Memastikan pembaruan benar-benar terpasang
1. **Cek versi:** halaman login menampilkan **UjianKu CBT v2.7**; footer dashboard menampilkan **App v… / Server v…**. Keduanya harus 2.7.
2. **Bukti file terbaru:** buka `https://ALAMAT-ANDA/js/admin.js`, tekan Ctrl+F, cari `mathBar`. Bila tidak ditemukan, berkas di hosting **belum** diganti (masalahnya di langkah unggah, bukan di aplikasi).
3. **Cara mengganti berkas:** ekstrak ZIP, salin **isi** folder `ujianku-cbt` (index.html, css, js, sw.js, manifest.json, version.json, ikon) ke **akar** repo, timpa berkas lama — kecuali `js/config.js` milik Anda. Jangan menaruh folder `ujianku-cbt` di dalam repo. Lalu `git add .` → `git commit -m "update"` → `git push`.
4. **Vercel:** buka dashboard → tab Deployments → pastikan deploy terbaru berstatus **Ready** dan memuat commit Anda. Bila memakai unggah manual/CLI, deploy ulang.
5. **Paksa muat ulang di browser:** F12 → Application → Service Workers → **Unregister**, lalu Storage → **Clear site data**, lalu Ctrl+Shift+R. Di HP: Pengaturan browser → hapus data situs.
6. Mulai v2.7, bila ada versi baru, aplikasi menampilkan pita **"Versi baru tersedia — Muat ulang sekarang"** (tidak muncul saat ujian berlangsung).

### Cara tercepat membersihkan versi lama (v2.8)
Buka `https://ALAMAT-ANDA/reset.html`. Jika halaman **"Pembersihan cache UjianKu CBT"** muncul, berkas terbaru sudah terpasang: cache dihapus otomatis dan aplikasi terbuka kembali. Jika muncul **404/halaman tidak ditemukan**, berkas baru **belum terunggah** ke hosting — ulangi langkah 3–4 di atas. Nama berkas ZIP kini memuat nomor versi (`ujianku-cbt-frontend-v2.8.zip`) agar tidak tertukar dengan unduhan lama.
