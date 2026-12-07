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

## N. Deteksi soal ganda & cari No. soal (v2.9)
- **Soal ganda ditolak:** saat mengetik, peringatan merah muncul bila soal **sama persis** atau **sangat mirip (≥ 90%)** dengan soal lain pada mapel yang sama, lengkap dengan nomor soalnya dan tombol *Lihat soal itu*. Soal tidak dapat disimpan sampai diubah. Pada pilihan ganda, **pilihan jawaban ikut dibandingkan**, jadi soal dengan kalimat pembuka sama tetapi pilihan berbeda tetap boleh. Server juga memeriksa (tidak bisa dilewati), dan **impor Excel** melewati baris ganda dengan keterangan nomor barisnya.
- **Cari No. soal:** kolom "Ke No. soal" (Enter): `12` membuka soal No. 12 langsung di editor; `5-10` menampilkan soal No. 5 sampai 10. Nomor mengikuti urutan soal dalam mapel dan tetap sama walau daftar disaring.
- **Perbaiki salah ketik:** tombol **‹ Sebelumnya / Berikutnya ›** di editor untuk menelusuri soal satu per satu; sistem memperingatkan bila ada perubahan yang belum disimpan saat pindah soal.
- Langkah: tempel Kode.gs terbaru → New version; frontend: salin ZIP v2.9 → push → buka `/reset.html`. Login menampilkan **v2.9**.

## O. Impor soal dari Word & pembuatan soal dengan AI (v3.0)
**Impor Word (.docx):** Bank Soal → **📄 Impor Word** → unduh **template Word** → isi → unggah. Format: `1. teks soal`, pilihan `A.`–`E.` (satu baris per pilihan), lalu baris `Kunci: B`. Soal tanpa pilihan dianggap esai; dua pilihan "Benar/Salah" dianggap benar-salah. Daftar kunci di akhir dokumen (`Kunci jawaban: 1. B 2. C …`) juga dibaca. Sebelum disimpan Anda melihat **pratinjau** (siap / kunci tidak ketemu / duplikat) dan memilih soal mana yang disimpan. Tulis wacana di dalam soalnya sendiri; jangan memakai tabel/gambar. Pustaka pembaca Word (mammoth 1.8.0) dimuat dari jsDelivr saat tombol dipakai.

**Buat soal dengan AI:** Bank Soal → **🤖 Buat dengan AI** → pilih penyedia (Gemini / ChatGPT / Claude), isi judul, materi/topik, CP, TP, kelas, semester, tipe soal, level C1–C6, tingkat kesulitan (mudah/sedang/sulit), jumlah. Hasilnya **draf** dengan pembahasan; guru memeriksa lalu memilih soal yang disimpan (duplikat otomatis ditandai).
1. Admin: menu **Pengaturan AI** → isi kunci API penyedia yang dipakai (Gemini: aistudio.google.com/apikey · OpenAI: platform.openai.com/api-keys · Anthropic: console.anthropic.com). Kunci hanya disimpan di Script Properties dan tidak pernah dikirim ke browser. Nama model bisa diganti di halaman yang sama bila penyedia merilis versi baru.
2. Batas: maks. 20 soal per permintaan dan 10 permintaan per pengguna per jam. Pemakaian ditagih oleh penyedia AI sesuai akun Anda.
3. **Wajib diperiksa guru:** AI dapat keliru pada fakta maupun kunci jawaban. Materi/CP/TP yang diketik dikirim ke penyedia AI yang dipilih; jangan memasukkan data pribadi siswa.
4. Langkah pasang: tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.0 (termasuk `template-soal.docx`) → push → buka `/reset.html`.

## P. Impor PDF untuk soal Matematika/IPA (v3.1)
- **Mengapa PDF:** rumus Word (equation), pecahan bertumpuk, akar, dan gambar tidak bisa dibaca dari berkas .docx, sehingga soal Matematika terpotong. PDF menyimpan tampilan apa adanya.
- **Cara:** di Word pilih **File → Simpan sebagai → PDF**, lalu Bank Soal → **📑 Impor PDF**. Format penulisan tetap sama dengan template: nomor soal, pilihan A–E, lalu baris `Kunci: B` di bawah soal. Nomor dengan atau tanpa titik (`12.` / `12`) terbaca.
- **Mode gambar (disarankan):** tiap soal (kalimat soal, rumus, gambar, dan pilihan A–D) disimpan sebagai **satu gambar**; baris kunci **tidak** ikut ke gambar. Peserta melihat gambar soal dan menjawab dengan tombol A–D. Soal bergambar tidak dibandingkan lewat teks pada deteksi soal ganda. Teks pada soal bergambar tidak dapat dicari; kunci tetap bisa diubah di editor.
- **Mode teks:** soal dibaca sebagai teks (pangkat/indeks menjadi ², ₂). Hanya cocok bila soal tidak berisi rumus bertumpuk.
- **Pratinjau** menampilkan gambar tiap soal; periksa bahwa rumus terlihat jelas, lalu pilih soal yang disimpan. Gambar dikecilkan otomatis (±1000 px, ≤ ±70 KB) dan diunggah ke Drive saat Anda menekan **Simpan**.
- **Impor Word** juga diperbaiki: pilihan A–D otomatis dari daftar berhuruf/angka Word terbaca, pangkat/indeks dipertahankan, dan soal yang pilihannya berisi rumus ditandai merah dengan saran memakai Impor PDF.
- **PDF hasil pindai/foto** (tidak ada teks) tidak didukung. Pustaka pdf.js 3.11.174 dimuat dari cdnjs saat tombol dipakai.
- Langkah pasang: tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.1 → push → `/reset.html`. Login menampilkan **v3.1**.

## Q. Perbaikan v3.2
- **Soal tidak bisa disimpan** ("ensureGambarCol_ is not defined"): sudah diperbaiki di Kode.gs — **wajib** tempel Kode.gs terbaru dan Deploy sebagai New version. Footer harus menunjukkan **Server v3.2**.
- **Impor Word mode gambar:** di 📄 Impor Word pilih **Mode gambar**. Word dikirim ke server, diubah ke PDF dengan konversi bawaan Google Drive, lalu tiap soal disimpan sebagai gambar (rumus dan gambar tampil apa adanya). Hasil konversi Google bisa sedikit berbeda dari tampilan Word; periksa pratinjau. Bila konversi gagal, simpan dari Word sebagai PDF dan pakai 📑 Impor PDF. File sementara di Drive dihapus otomatis.

## R. Galat "Penyedia AI menolak permintaan" (v3.3)
- Pesan **429 "You have no credits remaining"** berarti kunci OpenAI **diterima**, tetapi akun API-nya belum punya saldo. API OpenAI memakai saldo prabayar yang **terpisah** dari langganan ChatGPT Plus: isi di platform.openai.com/settings/organization/billing. Alternatif: gunakan **Gemini** (aistudio.google.com/apikey; umumnya tersedia kuota gratis terbatas) atau **Claude** (console.anthropic.com, perlu kredit).
- Mulai v3.3 pesan galat dijelaskan dalam bahasa Indonesia (kunci salah, saldo habis, model tidak dikenali), disertai tombol **"Coba dengan penyedia lain"**. Permintaan yang gagal tidak lagi menghabiskan jatah 10 permintaan per jam.
- Di **Pengaturan AI** ada tombol **🔌 Tes koneksi** per penyedia untuk memastikan kunci dan saldo bekerja sebelum dipakai guru. Simpan kunci dulu, baru tes.
- Tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.3 → push → `/reset.html`.

## S. Tampilan Situs: favicon, logo, nama, warna (v3.4)
- Menu admin **Tampilan Situs**: **unggah gambar** (PNG/JPG/WebP, dipotong persegi otomatis) atau **pilih ikon bawaan** (🎓 📝 🏫 📚 ✅ 🧠 💡 ⭐ atau inisial nama), atur **nama situs** (judul tab) dan **warna tema** browser HP, lalu **Simpan**. Ikon dipakai sebagai favicon tab, ikon layar utama iOS, dan logo kotak di sidebar/halaman login. Tersimpan di server (folder gambar Drive), sehingga berlaku di semua perangkat; versi tersimpan di browser agar tampil instan.
- Berkas ZIP kini membawa ikon bawaan baru (`favicon.ico`, `favicon-32.png`, `icon-192.png`, `icon-512.png`) sehingga tab tidak lagi polos walau belum ada ikon kustom.
- **Ikon aplikasi PWA** yang sudah dipasang di layar utama HP memakai `manifest.json` statis. Untuk menggantinya: di halaman Tampilan Situs klik **⬇ Unduh ikon untuk aplikasi HP**, lalu timpa `icon-192.png` dan `icon-512.png` di repo dan push. Pengguna perlu memasang ulang aplikasinya agar ikon berubah.
- **Tombol "Kembali ke bawaan"** menghapus ikon kustom dan nama. Tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.4 → push → `/reset.html`.

## T. Kegiatan ujian & jam ujian (v3.5)
- **Jadwal Ujian** kini memuat **Kegiatan ujian**: **PH** (Penilaian Harian), **ASAS** (Asesmen Sumatif Akhir Semester), **US** (Ujian Sekolah), **ASAT** (Asesmen Sumatif Akhir Tahun). Kegiatan tampil di tabel jadwal, dashboard peserta, dropdown Monitoring, serta menjadi kolom dan filter di **Hasil Ujian** (termasuk Excel).
- **Waktu ujian**: pilih **tanggal**, lalu **pilihan jam** siap pakai (mis. 08.00 s/d 09.30, 07.30–09.00, 09.45–11.15, 10.00–11.30, 11.30–13.00, 13.00–14.30) atau atur sendiri jam mulai dan jam selesai. **Durasi dihitung otomatis** dari selisih jam. **Zona waktu** dapat dipilih (**WITA** bawaan, WIB, WIT) sehingga jam tidak bergeser bila admin memakai perangkat di zona lain; peserta melihat jam sesuai zona jadwal.
- Jadwal lama tetap berjalan (dianggap WITA, kegiatan PH) dan dapat dibuka dengan tombol Ubah untuk melengkapi. Kolom baru `kegiatan` dan `zona` di sheet Jadwal dibuat otomatis saat jadwal pertama disimpan.
- Tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.5 → push → `/reset.html`. Login menampilkan **v3.5**.

## U. Menu Profil untuk admin, guru, dan siswa (v3.6)
- Menu **Profil** kini ada untuk semua peran. Kartu kiri: **foto profil**, nama (dengan gelar), username, level, tombol **🔒 Ubah Password**, dan **Ganti Foto Profile** (.jpg/.jpeg/.png, maks. 1 MB; otomatis dipotong persegi dan dikecilkan). Kartu kanan **DETAIL DATA GURU / SISWA / ADMIN**: Guru/Admin — Nama, Gelar Depan, Gelar Belakang, L/P, TTL, NIP, NUPTK, email, Alamat; Siswa — Nama, L/P, TTL, NIS, NISN, Kelas, email, Alamat. Tombol **✏️ Ubah Data** untuk melengkapi. Nama, username/NIS, dan kelas diubah admin lewat menu Pengguna.
- **Ubah Password:** kata sandi lama + baru (minimal 8 karakter); dikunci 15 menit setelah 5 kali salah.
- **Foto** tampil juga di pojok kanan atas. Disimpan di Drive (folder gambar) dan hanya dapat dilihat pemiliknya dan admin.
- **Admin:** di menu **Pengguna** ada tombol **Profil** per baris untuk melihat dan melengkapi data serta foto pengguna lain.
- Sheet **Profil** dibuat otomatis saat pertama dipakai. Tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.6 → push → `/reset.html`.

## V. Login baru & Data Pengguna per peran (v3.7)
- **Login:** tampilan baru bergaya referensi (kartu dua panel: ilustrasi pendidikan di kiri, panel **LOGIN PENGGUNA** di kanan, kolom berbentuk pil dengan ikon, **Ingat saya**, **Lupa password?**, tombol LOGIN) dengan warna **biru dan putih**. Ikon mata untuk melihat/menyembunyikan sandi dan peringatan Caps Lock tetap ada. Logo kotak di kiri mengikuti ikon yang diatur di Tampilan Situs.
- **Data Pengguna:** data kini terpisah dalam tab **Administrator | Guru | Siswa** (dengan jumlah per tab). Kolom: No, Username, Nama Pengguna, (Kelas dan Gel. khusus Siswa), e-mail, Level, Status Aktif, **Login Terakhir**, **Status Online**, Opsi (**Profil**, Ubah, Nonaktifkan/Aktifkan, Hapus). Toolbar: **Copy, Excel, PDF, Print**, pilihan **jumlah baris** (15/25/50/100), kolom **Search**, **Hapus Terpilih**, dan halaman Prev/Next. Tombol **Tambah Pengguna** otomatis memilih peran sesuai tab; **Impor & Generate Pengguna** membuka impor Excel (sandi kosong dibuatkan otomatis).
- **Status Online:** *Online* = ada aktivitas dalam 30 menit terakhir, *Sedang ujian* = punya sesi ujian berjalan. **Login Terakhir:** admin/guru tersimpan di sheet; peserta tercatat selama 6 jam terakhir (dibatasi agar login serentak 470 peserta tetap ringan). Kolom **IP** pada contoh tidak tersedia karena Google Apps Script tidak memberi alamat IP pengunjung.
- Tempel Kode.gs terbaru → New version; frontend: salin ZIP v3.7 → push → `/reset.html`. Login menampilkan **v3.7**.

## W. Footer berkilau & pita versi dihapus (v3.8)
- Pita **"Versi baru tersedia — Muat ulang sekarang"** dihapus. Untuk memastikan versi terbaru terpasang, gunakan nomor versi di halaman login/footer atau buka `/reset.html`.
- **Footer** setelah login kini berlatar biru dengan **gradasi bergerak dan kilau yang melintas** (otomatis berhenti bila pengguna mengaktifkan "kurangi gerakan" di perangkatnya). Kode.gs tidak berubah pada versi ini (footer boleh menampilkan Server v3.7).
