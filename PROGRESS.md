# BanjirGuard 4.5.2 | Pulau Hujan

Lihat [Tanya Ruru, cara kerja dan hasil uji](docs/AI-KOTA.md). Bagian versi sebelumnya dipertahankan sebagai riwayat.

Buka [Panduan Pulau Hujan](MULAI-DI-SINI.md) untuk bermain. Klik dua kali **Pulau-Hujan.html** untuk kota 25 × 25 dan kuis luring. Materi lab versi 3.0 di bawah ini tersedia melalui http://127.0.0.1:8765/lab.html setelah menjalankan start.cmd. Model AI lab tetap sama. Tanya Ruru memakai model kedua yang dilatih khusus untuk permainan.

Verifikasi versi 4.0 pada Windows mencakup neraca air dan skenario, permainan Chrome 1366x768, 390x844 dan 820x1180 dalam emulasi, serta berkas luring 1280x720 dengan dan tanpa WebGL. Tes lab lama diarahkan ke lab.html. Belum ada uji anak atau pengukuran dampak pendidikan.

# BanjirGuard — 15 Des 2026
Verifikasi lampiran dan Python berjalan. Rencana pemilihan berdasarkan MAE validasi minimum, jika setara utamakan model sederhana. Tim perlu meninjau keputusan dan ketentuan AoL.

Prompt terverifikasi lengkap. Formulir menyebut COMP6065001, nama berkas COMP6056001. Tim perlu konfirmasi kode, metrik regresi. Catatan kebijakan lama digantikan oleh M3-M7. Ringkasan tahap Linux. Implementasi pemulihan mencakup antarmuka, API dan tes. Lima kandidat dilatih pada 35.000 baris dan dibandingkan pada 7.500 baris. Regresi jumlah dibekukan, MAE uji 8,2423e-17 pada 7.500 baris. ZIP awal lulus ekstraksi, tes dua peluncuran, API, modul JS dan integrasi dengan DOM tiruan. Chrome belum tersedia di tahap Linux.

M8. ZIP Downloads/archive (1).zip SHA256 3f0363cb851039b89b0b4606a6372128575c1cff693198c98947d4dcb6d4ab6e. flood.csv tanpa ID dipilih. Pisahkan train.csv, test.csv dan sample_submission.csv. Python 3.12.14 di ../.bg/Scripts/python.exe dengan paket numerik lokal. PyPI gagal DNS. Langkah berikutnya latih acuan dan uji API.

M1. flood.csv 50000 × 21 SHA256 9cf6a2339d7c7524620f99497801c278e3c1ed0aca8d0fde22a683508fa10e8d. NumPy 2.3.5 pandas 3.0.1. Perintah pengembangan lama sudah digantikan oleh README.md. API lokal 200, profil pertama 0,450. Uji akhir masih terkunci. Lanjut neraca air dan kota.

M2a. Modul neraca air dan geometri kota lokal tersedia. Node memeriksa contoh satu jam. Lanjut interaksi dan penyimpanan.

M3-M7. Ringkasan tahap Linux. Implementasi pemulihan mencakup antarmuka, API dan tes. Lima kandidat dilatih pada 35.000 baris dan dibandingkan pada 7.500 baris. Regresi jumlah dibekukan, MAE uji 8,2423e-17 pada 7.500 baris. ZIP awal lulus ekstraksi, tes dua peluncuran, API, modul JS dan integrasi dengan DOM tiruan. Chrome belum tersedia di tahap Linux.

M8. Menurut pembaruan pengguna, dosen mencabut batas persentase AI. Ketentuan lain termasuk deklarasi, pemahaman dan verifikasi tim tetap berlaku. Pemulihan paket Linux dan pengujian Windows dimulai.

M9. Model portabel dipulihkan dari parameter dan metrik log Linux bg-9cf6a233-sk lalu diperiksa pada Windows dengan least squares pada data latih dan validasi. SHA ZIP dan CSV cocok. Tidak menguji ulang holdout. API dan neraca lulus. Kuis berpasangan lokal ditambahkan. Berikutnya Chrome.

M10. Chrome 158.0.8127.108 lulus empat ukuran 1366x768, 1920x1080, 820x1180, 390x844. Penyesuaian lanjutan untuk tampilan ponsel, kuis dan skrip Windows. Python WindowsApps tidak dapat dijalankan di sandbox. Gunakan instalasi langsung.
M11. Chrome 158 putaran kedua lulus semua empat ukuran, termasuk ekspor, ganti nama, hapus, pembukaan ulang, jeda, profil AI dan peralihan tampilan. Pengujian di 1366x768 juga menyelesaikan kuis berpasangan, ekspor dan hapus, misi pertama dan putaran saluran. Python 3.14.11 lulus uji API. start.cmd mengenali instalasi langsung dan berhasil mengikat port 8765 dengan pembukaan peramban dinonaktifkan untuk uji. Catatan perubahan kebijakan AI ada di docs/AOL.md. Rincian model ada di docs/EVALUASI.md. Tidak ada hasil peserta nyata.

M12. Rilis Windows BanjirGuard-2.0.zip. Ekstraksi bersih mengulang dua kali pemeriksaan start.cmd tanpa membuka jendela, tes API dan SQLite, tes neraca dan misi, tes rekap sintetis, lalu tes browser Chrome keempat ukuran pada Python 3.14.11. Tidak ada data peserta dalam paket. Skrip WSL belum diuji. Untuk melanjutkan, baca README dan docs, jalankan python tests/smoke.py dan node tests/water.mjs. Pertahankan model dan data uji. Prioritas lapangan adalah peninjauan tim, konfirmasi kode mata kuliah dan metrik regresi, serta kegiatan belajar dengan izin bila dilakukan. Deklarasi dan bukti kerja tim belum ditandatangani.

## M13 • Audit rilis akhir
SHA-256 paket 2.0 tetap 58f820b32a876f6a95f8edb4e516e13cb5499ce8375b10de732ed624c73c3c7a. Prompt yang telah dibaca cocok dengan sidik awal. Tes cepat air dan API lulus. Pertahankan model bg-9cf6a233-sk tanpa melatih ulang pada uji akhir. Kesenjangan teridentifikasi pada proyeksi Canvas tanpa depth buffer, pilihan objek di peta, gerak hujan, perbandingan satu angka, grafik di luar aplikasi, validasi riwayat dan cakupan uji. Lanjut WebGL2 lokal dan jalur 2D, modul belajar, transparansi dan pengujian lengkap. Python 3.12.14 dan Node 24.24.0 tersedia.

M14. Renderer WebGL2 dengan tiga kelompok instans, kontrol sudut, pemilihan objek, interpolasi dan fallback 2D terhubung. Delapan pelajaran interaktif baru, dashboard dengan sidik model, perbandingan lengkap, validasi basis data dan umpan balik misi terpasang. Lanjut pemeriksaan peramban.

M15. Suite Chrome dasar lulus empat ukuran. Suite lanjutan memeriksa WebGL dan perbandingan. Kunci pengujian otomatis modul mitigasi keliru, dikoreksi sesuai pilihan cek kondisi setempat. Pola hujan dibuat acak deterministik untuk menghapus garis berulang.

M16. Suite lengkap lulus termasuk 8 modul dalam 2 mode, semua 5 misi, simulasi hujan, kamera, pilihan objek, grafik, perubahan versi, model hilang dan hujan nol tanpa WebGL. Verifikasi numerik dan grafik berhasil dibuat ulang pada latih dan validasi. Tambahan diskusi tiga kampung dan rekap peserta per topik. Lanjut tes paket bersih.

## M17 • Rilis akhir 3.0
Ekstraksi paket bersih ke .bg-release3. Pada Python 3.14.11, start.cmd dua kali berhasil membuka port dalam mode pemeriksaan tanpa meluncurkan peramban bawaan. tests/smoke.py, tests/learning.py dan tests/water.mjs lulus. Kedua suite Chrome lulus dari ekstraksi yang sama pada server lokal terpisah. Berkas kode rilis harus identik dengan hasil ekstraksi tersebut. CHECKLIST.md merinci pengujian dan batasnya. docs/TEKNIS.md memuat cara reproduksi. Model portabel tetap sama dengan versi 2.0 (SHA-256 15e695b0b3759862d6a1f5eeb2ffdb28ef33667eeb9944e743aa82ff06bd2195). Tidak ada data peserta. Untuk sesi berikutnya, mulai dengan membaca README.md dan CHECKLIST.md lalu jalankan uji cepat. Jangan menyetel ulang berdasarkan data uji. Prioritas tersisa adalah uji lintas platform dan validasi pendidikan dengan izin.

## M18 • 16 Desember 2026 • Awal revisi 4.1

Arsip masukan 4.0 diverifikasi dengan SHA-256 D7E5FD53BD92CB504794083048DFFA43A8FC03C8E2FA1F958A7FBBAC5411A9F7. Kode permainan semula memakai 121 petak, satu benda per petak, putaran 45° dan kuis terpisah. Lingkup revisi berbantuan AI mencakup menu, kuis luring, kota 625 petak, tapak, kamera, suara, dokumentasi dan pengujian. Model AI dan data latihan dipertahankan.

## M19 • Implementasi 4.1

Tapak persegi panjang dipakai untuk 27 jenis benda. Penempatan, pertukaran, penghapusan, fitur Urungkan, perhitungan genangan, perenderan dan perluasan simpanan memakai pemilik tapak yang sama. Sembilan benda baru dan sekolah 2 × 2 merupakan keputusan desain tambahan. Kuis dua tahap kini dapat dibuka langsung sesudah tombol Bangun kota. Kamera berputar dalam empat posisi tetap. Klik tombol memakai Web Audio dengan pengaturan bisu. Saat pengetesan awal, beberapa tapak di peta kampung saling menimpa. Tata letak dikoreksi, pemeriksaan ditambahkan dan uji peta lulus.

## M20 • Pemeriksaan 4.1 pada 16 Desember 2026

- Lulus uji logika tests/pulau.mjs untuk 27 jenis, batas peta, pertukaran, penghapusan, hitungan bangunan unik, satu contoh migrasi, neraca air dan tiga cuaca. Latihan hujan deras satu jam menghasilkan 547 petak tergenang sebelum taman dan 546 sesudahnya. Perubahan ini hanya berlaku untuk contoh tersebut.
- Lulus tests/pulau.cjs di Chrome pada 1366 × 768, 390 × 844 dan 820 × 1180 dengan server lokal, termasuk latihan, kuis awal yang dibuka, penyimpanan pulau dan kontrol cuaca. Lulus tests/offline.cjs dan tests/revision.cjs dengan dan tanpa WebGL. Uji revisi memeriksa koordinat setelah empat putaran, tapak di batas, Urungkan, kuis lengkap, rekap lokal, 45 aktivasi tombol dengan 45 nada per mode serta status bisu setelah muat ulang.
- Lulus tests/smoke.py, tests/learning.py, tests/water.mjs, tests/chrome.cjs dan tests/complete.cjs pada lingkungan Windows. Model AI dalam ZIP tetap identik dengan 4.0. SHA-256 model adalah 15e695b0b3759862d6a1f5eeb2ffdb28ef33667eeb9944e743aa82ff06bd2195.
- Belum diuji pada ponsel fisik, Safari, Firefox atau pengeras suara fisik. Uji suara mencatat pemanggilan osilator Web Audio. Tes tidak mengukur manfaat pembelajaran atau akurasi banjir di lapangan. Peta versi lama yang sangat padat mungkin tidak dapat diperluas.
- Untuk melanjutkan, baca MULAI-DI-SINI.md dan docs/TEKNIS.md. Ubah modul di frontend, jalankan node tests/standalone.cjs dan uji kembali sebelum membungkus arsip. Kode dan tes dibuat dengan bantuan AI.

## M21 • Revisi 4.2 • 16 Desember 2026

Salinan baru berasal dari arsip 4.1 terverifikasi. Target revisi adalah saran tindakan berbasis kota pemain, selokan tersumbat dan bersih, audio cuaca, musik cerah, kuis pencegahan serta navigasi kembali. Model prediksi lama tetap terpisah dari agen permainan. Mulai dengan dua keadaan saluran dan uji perbandingan pada cuaca yang sama.

## M22 • Integrasi

Agen pohon regresi dan pemeriksaan simulasi sudah terpasang di server dan HTML luring. Dua keadaan selokan, interaksi membersihkan tiga benda, musik dan tiga cuaca, kuis berbasis kasus dan tombol Kembali terintegrasi. Percobaan awal menunjukkan taman tidak mengubah hitungan petak ketika semua saluran latihan tersumbat. Kondisi awal latihan taman dikembalikan ke saluran bersih agar perbandingan lama tetap bisa direproduksi (547 menjadi 546). Kampung dan pemasangan baru memakai sumbatan. Penyimpanan bgIslands42 terpisah dari bgIslands41. Alamat /v4.2/ menghindari masalah aset versi lama.

## M23 • Pemeriksaan 4.2 • 16 Desember 2026

- Lulus tests/advisor.mjs, tests/pulau.mjs dan tests/water.mjs. Neraca air terjaga. Pada contoh Kampung kecil, membersihkan selokan indeks 82 saat Hujan deras menurunkan hitungan dari 551 menjadi 548 petak dan dari 57 menjadi 56 bangunan. Pelatihan ulang menghasilkan SHA-256 model saran 5313C038BF3F83FEF0C3B17A9581A5AD15528937ED4496253DF44943DE55B5B4.
- Lulus tests/features.cjs di Chrome 390 × 844 dengan sentuhan pada server versi 4.2 dan 1280 × 768 pada HTML tanpa jaringan. Mencakup sumbatan sampai tindakan terakhir, pembatalan, pembersihan, Urungkan, pratinjau dan penerapan saran, laporan, Kembali, empat penyangga audio berisi sinyal berbeda, jeda dan bisu.
- Lulus tests/revision.cjs, tests/offline.cjs, tests/pulau.cjs untuk putaran kamera, kuis awal dan akhir, penyimpanan, latihan dan simulasi. Mode luring diuji dengan dan tanpa WebGL. Lulus tests/smoke.py, tests/learning.py, tests/chrome.cjs dan tests/complete.cjs untuk regresi API, rekap serta fitur lab lama.
- Belum diverifikasi di WSL, perangkat seluler fisik, Safari atau Firefox. Audio diperiksa dari sinyal digital, belum didengarkan pada pengeras suara fisik. Belum ada uji belajar dengan siswa, validasi lapangan, atau jaminan solusi terbaik di antara semua kemungkinan.
- Untuk melanjutkan, baca MULAI-DI-SINI.md dan docs/AI-KOTA.md. Perbarui HTML luring lewat node tests/standalone.cjs setelah mengubah modul. Jalankan tes Chrome menggunakan Playwright dan arahkan BG_PYTHON ke Python bila diperlukan.

## M24 • Pulau Hujan 4.3 • 16 Desember 2026

Arsip 4.2 cocok dengan SHA-256 E5BA6C98081A2FB858B9A697A61D402E664788F1DE668805BA9350002D74CC1B. Revisi mencakup bersihkan semua selokan, burung, panduan burung hantu, latihan berurutan dan umpan balik langsung. Fungsi clearDrains dipakai bersama oleh editor, pengujian saran dan pembentukan data latihan. Kandidat pembersihan sekarang satu tindakan per kota. Tambahan fitur mencakup luas tindakan dan jumlah kedalaman awal. Pelatihan ulang menggunakan seed dan pembagian kota yang sama.

## M25 • Verifikasi 4.3 • 16 Desember 2026

- Ruru kini muncul di editor, saat hujan dan di laporan. Cuaca cerah memakai kicau. Pembersihan satu kali, termasuk lewat AI, dapat diurungkan sekali. Delapan langkah latihan dan umpan balik segera diterapkan. Hasil kuis 4.3 disimpan terpisah. Peta memakai slot 4.2.
- Pelatihan baru menghasilkan 1.618 contoh latihan pada 96 kota dan 404 contoh uji pada 24 kota. Galat absolut rata-rata 2,089 poin, dibandingkan 5,057 untuk nilai rerata latihan. Rincian ada di docs/AI-KOTA.md.
- Lulus tests/pulau.mjs, tests/advisor.mjs, tests/water.mjs, tests/smoke.py dan tests/learning.py. Asumsi awal pengujian enam kisi dikoreksi setelah memeriksa bahwa halaman beton menggantikan satu kisi sebelum siswa menambah selokan. Lima kisi diuji dalam latihan. Empat uji hujan menghasilkan 551, 551, 546, 545 petak.
- Lulus tests/features.cjs pada server /v4.3/ dengan sentuhan 390 × 844 dan HTML luring 1280 × 768. Termasuk uji dua sumbatan sekaligus, Urungkan, pratinjau saran, aksi pembersihan AI, dialog saat hujan dan warna jawaban. Lulus tests/pulau.cjs pada tiga ukuran, tests/revision.cjs serta tests/offline.cjs dengan dan tanpa WebGL. Lulus tests/chrome.cjs dan tests/complete.cjs untuk materi lama dan lab.
- Belum diuji pada perangkat seluler fisik, Safari, Firefox atau WSL. Sinyal audio digital terdeteksi, belum dinilai melalui pengeras suara fisik. Belum ada pengukuran dampak pada siswa atau validasi lapangan.
- Lanjutkan dari MULAI-DI-SINI.md dan docs/AI-KOTA.md. Gunakan node ai/train-advisor.mjs jika model perlu dilatih ulang dan node tests/standalone.cjs setelah setiap perubahan modul.

## M26 • Peta pembelajaran 4.4 • 16 Desember 2026

Berkas awal 4.3 diverifikasi terhadap SHA-256 12DBDA261390DC0BF13E7288D78A24D63B460157FBA34232DE4EC61723B18329. Sasaran revisi adalah jalur gelembung pada Belajar main, eksplorasi seluruh strategi kota, pencatatan kemajuan lokal dan pemeliharaan latihan delapan langkah. Eksperimen memakai simulasi asli pada salinan peta yang terpisah dari pulau siswa.

## M27 • Verifikasi 4.4 • 16 Desember 2026

- Belajar main membuka jalur 14 gelembung. Latihan Bubu dipertahankan. Tiga belas kegiatan lain mencakup resapan, saluran, tampungan, penataan bangunan, pergeseran risiko, cuaca dan dua rekomendasi AI berturut-turut. Lihat docs/JELAJAH.md.
- Lulus tests/trial-maps.mjs untuk seluruh 40 kondisi. Uji awal menemukan panah kiri tidak sepenuhnya kembali ke awal jalur. Perhitungan jarak geser diperbaiki. tests/trail.cjs lulus untuk 14/14 pada Chrome luring 1366 × 768 dengan WebGL dan server 390 × 844 dengan emulasi sentuh tanpa WebGL. Pemeriksaan mencakup jawaban salah dan benar, pemuatan ulang, slot kota yang tetap kosong dan langkah menuju Bangun kota.
- Lulus tests/pulau.cjs pada tiga ukuran, tests/pulau.mjs, tests/advisor.mjs, tests/offline.cjs, tests/features.cjs dan tests/revision.cjs. Seret tetikus serta panah papan ketik dan Enter juga diuji. Uji khusus lab lama tidak dijalankan ulang untuk revisi ini. Belum diuji di perangkat seluler fisik, Safari, Firefox, WSL atau kelas nyata.
- Lanjutkan dengan membaca MULAI-DI-SINI.md dan docs/JELAJAH.md. Versi terbaru memakai /v4.5/ serta penyimpanan kemajuan bgJourney44. Tidak ada pelatihan ulang model.

## M28 • 17 Desember 2026 • Rotasi dan cakupan genangan

Arsip 4.4 diverifikasi dengan SHA-256 84DFDA931C91A0DFCCCD1DF617F98243ABF7627E6D553F99E859127F00001002. Revisi 4.5 menambah rotasi benda terpisah dari kamera, menu Tanya Ruru, dan persentase terhadap seluruh 625 petak. Kunci lama tetap berlaku. Hanya jangkar benda yang diputar diberi akhiran orientasi. Solver dan penilaian AI tetap memakai jenis dasar dan hitungan asli.

## M29 • Verifikasi 4.5 • 17 Desember 2026

- [x] Rotasi 90° sebelum dan sesudah pemasangan, tapak, gambar kecil, denah, WebGL, pergeseran, penyimpanan, impor slot lama, penghapusan dan pembatalan.
- [x] Tanya Ruru di editor, saat hujan dan setelah hujan. Luas genangan sebagai persentase di statistik, laporan, perbandingan, latihan, eksperimen dan saran.
- [x] `tests/rotation.mjs` menguji 17 jenis × 4 arah, batas dan tabrakan, luas, bangunan dan kesetaraan air untuk tapak yang sama. Contoh 595 dari 625 menghasilkan 95,2%.
- [x] `tests/rotation.cjs` lulus di Chrome headless 1366 × 768 WebGL dan 390 × 844 dengan emulasi sentuh tanpa WebGL. Termasuk membaca slot 4.4 sintetis, rotasi Toko, Lapangan mendatar, penolakan tabrakan, pemuatan ulang, perbandingan dan Tanya Ruru.
- [x] Uji regresi Node lulus untuk pulau, advisor, 40 eksperimen, air dan misi. Uji Chrome pulau, jalur belajar, fitur, luring dan revisi lulus. Uji Python API, riwayat dan rekap sintetis lulus. Model dan data latih dipertahankan.
- [ ] Belum diverifikasi pada ponsel fisik, peramban selain Chrome, WSL pengguna atau dengan siswa sungguhan. Tidak ada pengukuran baru tentang hasil belajar.

Berkas sumber berada di frontend. Panduan pemeliharaan dan format simpanan ada di docs/TEKNIS.md. Dokumentasi bantuan AI ada di docs/AOL.md.

## M30 • 17 Desember 2026 • Cabang 4.5.1

Sumber kerja adalah arsip 4.5 sebelumnya (232393 byte, SHA-256 529c3c4bfb18da102f21447ae547f027e2b542075418aac51a99fa21958f4fe4). Ukuran sama dengan lampiran duplikat 4.5(1), tetapi unduhan duplikat tidak dapat diverifikasi. Tanpa fitur versi 4.6. Sasaran perubahan adalah mempelajari penurunan laju infiltrasi dari percobaan lapangan UMY dengan regresi linear, lalu memakai hasilnya dalam neraca air. Pengujian perlu mencakup aliran, konservasi air, latihan, Ruru dan versi luring.

## M31 • Cabang 4.5.1 • 17 Desember 2026

- [x] Regresi linear dilatih pada 60 rasio interval dari 12 titik pengukuran UMY. Evaluasi silang dua lokasi pada menit 10–30 memberi MAE 0,1525 terhadap acuan konstan 0,1833. Asumsi setelah menit 30 memiliki hasil beragam. Lihat docs/Water-Regression-4.5.1.md.
- [x] Daya resap dinamis per lokasi, grafik selama hujan, neraca air, dan penjelasan latihan. Antarmuka 4.5 dipertahankan tanpa halaman prediksi atau anggaran 4.6. Kunci bgIslands45 tetap sama.
- [x] Regresor pohon Ruru dilatih ulang dengan simulasi baru. MAE skor 2,573 pada 404 contoh dari 24 kota uji, dibandingkan 5,404 untuk acuan rerata.
- [x] Uji Node infiltration, pulau, trial-maps, advisor, rotation dan water, serta Python smoke dan learning. Pemeriksaan termasuk 40 eksperimen, 17 jenis benda berputar, saluran, konservasi air, validasi model dan pembandingan terhadap parameter konstan.
- [x] Tampilan grafik ditinjau pada hasil Chrome 1366 × 768 dan 390 × 844 dalam emulasi. Pengujian peramban untuk kedua ukuran tersebut mencatat OK.
- [ ] Status akhir seluruh rangkaian peramban tidak terkonfirmasi. Pemeriksaan otomatis memblokir upaya telemetri peramban yang tidak diharapkan. Belum diuji di ponsel fisik, WSL pengguna atau pada banjir kota nyata. Dampak belajar belum diukur.

Untuk melanjutkan, baca docs/Water-Regression-4.5.1.md dan jalankan node tests/infiltration.mjs. Folder ai memuat CSV, skrip pelatihan dan laporan. Perubahan frontend memerlukan pembangunan ulang dengan node tests/standalone.cjs.

## M32 · BanjirGuard 4.5.2 · 17 Desember 2026

- Bubu memandu latihan. Pilihan di peta menampilkan ukuran, sudut, Putar dan ✓. Rotasi bisa diulang dengan R. Esc menutup pilihan. Urungkan membatalkan perubahan terakhir.
- Kode simulasi dan model resapan 4.5.1 dipertahankan. Tidak ada perubahan format simpanan.
- Uji logika mencakup 17 jenis benda, empat orientasi, 40 eksperimen, neraca air, saran Ruru, API dan rekap. Uji Chrome mencakup kontrol sentuh dalam emulasi, tampilan 3D, latihan, kuis, grafik resapan dan jalur belajar. Belum diuji di perangkat seluler fisik.
- Bangun ulang berkas luring dengan `node tests/standalone.cjs`. Jalankan `node tests/rotation.mjs` dan `node tests/infiltration.mjs`. Uji peramban memerlukan Chrome, modul Playwright dan Python di PATH atau BG_PYTHON. Jalankan `node --require ./tests/local-chrome.cjs tests/rotation.cjs` dari direktori utama.

