# BanjirGuard 4.5.2 | Pulau Hujan

## M32 · BanjirGuard 4.5.2 · 17 Desember 2026

- Bubu memandu latihan. Pilihan di peta menampilkan ukuran, sudut, Putar dan ✓. Rotasi bisa diulang dengan R. Esc menutup pilihan. Urungkan membatalkan perubahan terakhir.
- Kode simulasi dan model resapan 4.5.1 dipertahankan. Tidak ada perubahan format simpanan.
- Uji logika mencakup 17 jenis benda, empat orientasi, 40 eksperimen, neraca air, saran Ruru, API dan rekap. Uji Chrome mencakup kontrol sentuh dalam emulasi, tampilan 3D, latihan, kuis, grafik resapan dan jalur belajar. Belum diuji di perangkat seluler fisik.
- Bangun ulang berkas luring dengan `node tests/standalone.cjs`. Jalankan `node tests/rotation.mjs` dan `node tests/infiltration.mjs`. Uji peramban memerlukan Chrome, modul Playwright dan Python di PATH atau BG_PYTHON. Jalankan `node --require ./tests/local-chrome.cjs tests/rotation.cjs` dari direktori utama.

## M31 • Cabang 4.5.1 • 17 Desember 2026

- [x] Regresi linear dilatih pada 60 rasio interval dari 12 titik pengukuran UMY. Evaluasi silang dua lokasi pada menit 10–30 memberi MAE 0,1525 terhadap acuan konstan 0,1833. Asumsi setelah menit 30 memiliki hasil beragam. Lihat docs/Water-Regression-4.5.1.md.
- [x] Daya resap dinamis per lokasi, grafik selama hujan, neraca air, dan penjelasan latihan. Antarmuka 4.5 dipertahankan tanpa halaman prediksi atau anggaran 4.6. Kunci bgIslands45 tetap sama.
- [x] Regresor pohon Ruru dilatih ulang dengan simulasi baru. MAE skor 2,573 pada 404 contoh dari 24 kota uji, dibandingkan 5,404 untuk acuan rerata.
- [x] Uji Node infiltration, pulau, trial-maps, advisor, rotation dan water, serta Python smoke dan learning. Pemeriksaan termasuk 40 eksperimen, 17 jenis benda berputar, saluran, konservasi air, validasi model dan pembandingan terhadap parameter konstan.
- [x] Tampilan grafik ditinjau pada hasil Chrome 1366 × 768 dan 390 × 844 dalam emulasi. Pengujian peramban untuk kedua ukuran tersebut mencatat OK.
- [ ] Status akhir seluruh rangkaian peramban tidak terkonfirmasi. Pemeriksaan otomatis memblokir upaya telemetri peramban yang tidak diharapkan. Belum diuji di ponsel fisik, WSL pengguna atau pada banjir kota nyata. Dampak belajar belum diukur.

Untuk melanjutkan, baca docs/Water-Regression-4.5.1.md dan jalankan node tests/infiltration.mjs. Folder ai memuat CSV, skrip pelatihan dan laporan. Perubahan frontend memerlukan pembangunan ulang dengan node tests/standalone.cjs.

## M29 • Verifikasi 4.5 • 17 Desember 2026

- [x] Rotasi 90° sebelum dan sesudah pemasangan, tapak, gambar kecil, denah, WebGL, pergeseran, penyimpanan, impor slot lama, penghapusan dan pembatalan.
- [x] Tanya Ruru di editor, saat hujan dan setelah hujan. Luas genangan sebagai persentase di statistik, laporan, perbandingan, latihan, eksperimen dan saran.
- [x] `tests/rotation.mjs` menguji 17 jenis × 4 arah, batas dan tabrakan, luas, bangunan dan kesetaraan air untuk tapak yang sama. Contoh 595 dari 625 menghasilkan 95,2%.
- [x] `tests/rotation.cjs` lulus di Chrome headless 1366 × 768 WebGL dan 390 × 844 dengan emulasi sentuh tanpa WebGL. Termasuk membaca slot 4.4 sintetis, rotasi Toko, Lapangan mendatar, penolakan tabrakan, pemuatan ulang, perbandingan dan Tanya Ruru.
- [x] Uji regresi Node lulus untuk pulau, advisor, 40 eksperimen, air dan misi. Uji Chrome pulau, jalur belajar, fitur, luring dan revisi lulus. Uji Python API, riwayat dan rekap sintetis lulus. Model dan data latih dipertahankan.
- [ ] Belum diverifikasi pada ponsel fisik, peramban selain Chrome, WSL pengguna atau dengan siswa sungguhan. Tidak ada pengukuran baru tentang hasil belajar.

Lihat [Tanya Ruru, cara kerja dan hasil uji](docs/AI-KOTA.md). Bagian versi sebelumnya dipertahankan sebagai riwayat.

Buka [Panduan Pulau Hujan](MULAI-DI-SINI.md) untuk bermain. Klik dua kali **Pulau-Hujan.html** untuk kota 25 × 25 dan kuis luring. Materi lab versi 3.0 di bawah ini tersedia melalui http://127.0.0.1:8765/lab.html setelah menjalankan start.cmd. Model AI lab tetap sama. Tanya Ruru memakai model kedua yang dilatih khusus untuk permainan.





## M27 • Verifikasi 4.4 • 16 Desember 2026

- Belajar main membuka jalur 14 gelembung. Latihan Bubu dipertahankan. Tiga belas kegiatan lain mencakup resapan, saluran, tampungan, penataan bangunan, pergeseran risiko, cuaca dan dua rekomendasi AI berturut-turut. Lihat docs/JELAJAH.md.
- Lulus tests/trial-maps.mjs untuk seluruh 40 kondisi. Uji awal menemukan panah kiri tidak sepenuhnya kembali ke awal jalur. Perhitungan jarak geser diperbaiki. tests/trail.cjs lulus untuk 14/14 pada Chrome luring 1366 × 768 dengan WebGL dan server 390 × 844 dengan emulasi sentuh tanpa WebGL. Pemeriksaan mencakup jawaban salah dan benar, pemuatan ulang, slot kota yang tetap kosong dan langkah menuju Bangun kota.
- Lulus tests/pulau.cjs pada tiga ukuran, tests/pulau.mjs, tests/advisor.mjs, tests/offline.cjs, tests/features.cjs dan tests/revision.cjs. Seret tetikus serta panah papan ketik dan Enter juga diuji. Uji khusus lab lama tidak dijalankan ulang untuk revisi ini. Belum diuji di perangkat seluler fisik, Safari, Firefox, WSL atau kelas nyata.
- Lanjutkan dengan membaca MULAI-DI-SINI.md dan docs/JELAJAH.md. Versi terbaru memakai /v4.5/ serta penyimpanan kemajuan bgJourney44. Tidak ada pelatihan ulang model.

## M25 • Verifikasi 4.3 • 16 Desember 2026

- Ruru kini muncul di editor, saat hujan dan di laporan. Cuaca cerah memakai kicau. Pembersihan satu kali, termasuk lewat AI, dapat diurungkan sekali. Delapan langkah latihan dan umpan balik segera diterapkan. Hasil kuis 4.3 disimpan terpisah. Peta memakai slot 4.2.
- Pelatihan baru menghasilkan 1.618 contoh latihan pada 96 kota dan 404 contoh uji pada 24 kota. Galat absolut rata-rata 2,089 poin, dibandingkan 5,057 untuk nilai rerata latihan. Rincian ada di docs/AI-KOTA.md.
- Lulus tests/pulau.mjs, tests/advisor.mjs, tests/water.mjs, tests/smoke.py dan tests/learning.py. Asumsi awal pengujian enam kisi dikoreksi setelah memeriksa bahwa halaman beton menggantikan satu kisi sebelum siswa menambah selokan. Lima kisi diuji dalam latihan. Empat uji hujan menghasilkan 551, 551, 546, 545 petak.
- Lulus tests/features.cjs pada server /v4.3/ dengan sentuhan 390 × 844 dan HTML luring 1280 × 768. Termasuk uji dua sumbatan sekaligus, Urungkan, pratinjau saran, aksi pembersihan AI, dialog saat hujan dan warna jawaban. Lulus tests/pulau.cjs pada tiga ukuran, tests/revision.cjs serta tests/offline.cjs dengan dan tanpa WebGL. Lulus tests/chrome.cjs dan tests/complete.cjs untuk materi lama dan lab.
- Belum diuji pada perangkat seluler fisik, Safari, Firefox atau WSL. Sinyal audio digital terdeteksi, belum dinilai melalui pengeras suara fisik. Belum ada pengukuran dampak pada siswa atau validasi lapangan.
- Lanjutkan dari MULAI-DI-SINI.md dan docs/AI-KOTA.md. Gunakan node ai/train-advisor.mjs jika model perlu dilatih ulang dan node tests/standalone.cjs setelah setiap perubahan modul.

## M23 • Pemeriksaan 4.2 • 16 Desember 2026

- Lulus tests/advisor.mjs, tests/pulau.mjs dan tests/water.mjs. Neraca air terjaga. Pada contoh Kampung kecil, membersihkan selokan indeks 82 saat Hujan deras menurunkan hitungan dari 551 menjadi 548 petak dan dari 57 menjadi 56 bangunan. Pelatihan ulang menghasilkan SHA-256 model saran 5313C038BF3F83FEF0C3B17A9581A5AD15528937ED4496253DF44943DE55B5B4.
- Lulus tests/features.cjs di Chrome 390 × 844 dengan sentuhan pada server versi 4.2 dan 1280 × 768 pada HTML tanpa jaringan. Mencakup sumbatan sampai tindakan terakhir, pembatalan, pembersihan, Urungkan, pratinjau dan penerapan saran, laporan, Kembali, empat penyangga audio berisi sinyal berbeda, jeda dan bisu.
- Lulus tests/revision.cjs, tests/offline.cjs, tests/pulau.cjs untuk putaran kamera, kuis awal dan akhir, penyimpanan, latihan dan simulasi. Mode luring diuji dengan dan tanpa WebGL. Lulus tests/smoke.py, tests/learning.py, tests/chrome.cjs dan tests/complete.cjs untuk regresi API, rekap serta fitur lab lama.
- Belum diverifikasi di WSL, perangkat seluler fisik, Safari atau Firefox. Audio diperiksa dari sinyal digital, belum didengarkan pada pengeras suara fisik. Belum ada uji belajar dengan siswa, validasi lapangan, atau jaminan solusi terbaik di antara semua kemungkinan.
- Untuk melanjutkan, baca MULAI-DI-SINI.md dan docs/AI-KOTA.md. Perbarui HTML luring lewat node tests/standalone.cjs setelah mengubah modul. Jalankan tes Chrome menggunakan Playwright dan arahkan BG_PYTHON ke Python bila diperlukan.

## M20 • Pemeriksaan 4.1 pada 16 Desember 2026

- Lulus uji logika tests/pulau.mjs untuk 27 jenis, batas peta, pertukaran, penghapusan, hitungan bangunan unik, satu contoh migrasi, neraca air dan tiga cuaca. Latihan hujan deras satu jam menghasilkan 547 petak tergenang sebelum taman dan 546 sesudahnya. Perubahan ini hanya berlaku untuk contoh tersebut.
- Lulus tests/pulau.cjs di Chrome pada 1366 × 768, 390 × 844 dan 820 × 1180 dengan server lokal, termasuk latihan, kuis awal yang dibuka, penyimpanan pulau dan kontrol cuaca. Lulus tests/offline.cjs dan tests/revision.cjs dengan dan tanpa WebGL. Uji revisi memeriksa koordinat setelah empat putaran, tapak di batas, Urungkan, kuis lengkap, rekap lokal, 45 aktivasi tombol dengan 45 nada per mode serta status bisu setelah muat ulang.
- Lulus tests/smoke.py, tests/learning.py, tests/water.mjs, tests/chrome.cjs dan tests/complete.cjs pada lingkungan Windows. Model AI dalam ZIP tetap identik dengan 4.0. SHA-256 model adalah 15e695b0b3759862d6a1f5eeb2ffdb28ef33667eeb9944e743aa82ff06bd2195.
- Belum diuji pada ponsel fisik, Safari, Firefox atau pengeras suara fisik. Uji suara mencatat pemanggilan osilator Web Audio. Tes tidak mengukur manfaat pembelajaran atau akurasi banjir di lapangan. Peta versi lama yang sangat padat mungkin tidak dapat diperluas.
- Untuk melanjutkan, baca MULAI-DI-SINI.md dan docs/TEKNIS.md. Ubah modul di frontend, jalankan node tests/standalone.cjs dan uji kembali sebelum membungkus arsip. Kode dan tes dibuat dengan bantuan AI.

Verifikasi versi 4.0 pada Windows mencakup neraca air dan skenario, permainan Chrome 1366x768, 390x844 dan 820x1180 dalam emulasi, serta berkas luring 1280x720 dengan dan tanpa WebGL. Tes lab lama diarahkan ke lab.html. Belum ada uji anak atau pengukuran dampak pendidikan.

# BanjirGuard 3.0 • Daftar pemeriksaan akhir
15 Desember 2026 · Windows · Chrome 158 · Python 3.14.11 · Node 24.24.0

## Selesai dan diperiksa
|Persyaratan|Hasil dan bukti|
|---|---|
|Model terlatih dan API|Regresi jumlah bg-9cf6a233-sk dari pelatihan lima model. Profil acuan 0,450 dan perubahan satu skor menjadi 0,400 sesuai tampilan dan API. Parameter portabel diperiksa terhadap data latih dan validasi.|
|Kota 3D|WebGL2, geometri lokal, tiga kelompok instans, kamera bersama, rotasi, elevasi, zoom, geser, pemusatan dan pemilihan objek. Uji memeriksa gambar awal identik dan piksel nonkosong.|
|Hujan dan air|Animasi bergerak, langkah waktu tetap, hujan nol, tanpa WebGL, jeda, muat ulang, putar ulang dan reset. Uji satu jam menghasilkan 10 mm meresap, 8 mm keluar dan 12 mm tersisa.|
|Dua eksperimen|Dugaan, satu perubahan, pengamatan dan penjelasan. Sisa 18 ke 12 mm pada kedua putaran dengan jalur air berbeda.|
|Delapan modul|Banjir, curah hujan, vegetasi, urbanisasi, saluran, sampah, sungai dan mitigasi. Dua tingkat penjelasan. Setiap modul diuji dengan jawaban benar dan salah serta penggeser masukan.|
|Diskusi masyarakat|Tiga kampung rekaan, kondisi awal dan dua alternatif. Tiga tabel diperiksa.|
|Lima misi|Target, biaya rekaan, batas belanja Rp100 juta, pembatalan, pengamatan, refleksi, jawaban dan lencana. Semua misi dituntaskan otomatis.|
|Riwayat dan perbandingan|SQLite, simpan, ubah judul, buka, bandingkan dua catatan, ekspor JSON, hapus dan baca arsip versi berbeda.|
|Kuis awal dan akhir|Dua bentuk dengan 10 soal masing-masing, termasuk penerapan baru. Penyimpanan pasangan atas pilihan pengguna, hapus, ekspor, persentase per topik dan analisis lokal. Data uji hanya sintetis.|
|Transparansi|Metrik validasi dan uji dipisahkan. Tiga grafik SVG, versi dan 20 rentang skor. Pemeriksaan keadaan tanpa model dan perubahan versi.|
|Tata letak|Chrome pada 1366×768, 1920×1080, 820×1180 dan 390×844. Alur utama, tombol Enter, kontrol ponsel, mode pengurangan gerak dan ekspor diuji.|
|Paket|Ekstraksi bersih, dua kali pemeriksaan pengikatan port lewat start.cmd, tes API, rekap, neraca dan kedua suite Chrome. Tidak memerlukan pelatihan saat menjalankan aplikasi.|

## Bukti pengujian
- tests/smoke.py untuk validasi API, SQLite, ketersediaan model dan grafik.
- tests/water.mjs dan tests/learning.py untuk neraca, aturan misi dan data kuis sintetis.
- tests/chrome.cjs untuk alur utama empat ukuran layar dan satu alur lengkap kuis.
- tests/complete.cjs untuk grafik, kamera, animasi, pembandingan, semua modul, semua misi dan penanganan tanpa model atau WebGL. Kasus perubahan model dijalankan pada salinan sementara.
- ai/training/verify.py untuk sidik ZIP dan CSV, grup, dukungan nilai, koefisien serta validasi. Lihat docs/EVALUASI.md untuk asal pengukuran dan pemulihan ekspor.

## Belum selesai di luar perangkat lunak
- Tidak ada fitur aplikasi dalam daftar permintaan yang sengaja ditunda. Penelitian dengan peserta, bukti manfaat sosial aktual, deklarasi bertanda tangan, kontribusi pribadi, laporan dan presentasi resmi mahasiswa belum diselesaikan atas nama tim. Paket menyediakan panduan dan templat.
- Dosen masih perlu mengonfirmasi kode mata kuliah dan bagaimana metrik regresi dinilai. Pencabutan batas persentase bantuan AI mengikuti keterangan pengguna. Ketentuan lain tetap berlaku.

## Belum diverifikasi atau dibatasi lingkungan
- WSL, Safari, Firefox, perangkat sentuh fisik, pembaca layar dan kepatuhan WCAG menyeluruh belum diperiksa. Ukuran ponsel dan tablet menggunakan viewport Chrome.
- Pemanggilan otomatis peramban bawaan sistem dari start.cmd dinonaktifkan saat pemeriksaan. Chrome membuka server lokal melalui pengujian terpisah.
- Pelatihan lima model dan uji akhir berlangsung pada Linux dalam tahap terdahulu. Rilis Windows memakai JSON numerik yang direkonstruksi dan diverifikasi. Biner joblib asli tidak berada dalam ZIP 3.0. Reproduksi penuh jalur --full setelah revisi pembuatan grafik belum diuji pada Windows.
- Asal geografis, definisi label dan lisensi izin distribusi data mentah belum terverifikasi. Tidak ada klaim prakiraan banjir, penghematan nyata atau peningkatan hasil belajar. R² adalah metrik regresi.
