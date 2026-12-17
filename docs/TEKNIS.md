# BanjirGuard 4.5.2 | Pulau Hujan

## Resapan air pada versi 4.5.1

Pilih **Bangun kota → Kampung kecil → Turunkan hujan → Hujan deras**. Perhatikan **Daya serap tanah**. Setelah hujan, buka **Ke mana air pergi?** untuk melihat grafik. Kapasitas dihitung sebagai rata-rata lahan tanah yang memakai model. Air yang sudah meresap dihitung sebagai rata-rata seluruh kota.

Regresi linear menggunakan pola penurunan laju resapan dari pengukuran UMY. Angka laju tiap jenis lahan tetap mengikuti desain permainan. Model ini untuk belajar. Baca [panduan demo dan evaluasi](Water-Regression-4.5.1.md).

## Rotasi, penyimpanan dan persentase

- Di `frontend/island.mjs`, jangkar tetap di sudut barat laut. Contohnya `shop~1` berarti Toko berputar 90° searah jarum jam. Akhiran 2 dan 3 berarti 180° dan 270°. Setelah empat putaran, kunci kembali menjadi `shop`. Pengikut menyimpan `@indeks`. Fungsi `pieceAt` mempertahankan arah saat benda dipindahkan. Fungsi `keyAt` memberikan jenis dasar kepada simulasi dan model.
- `size` menukar lebar dan panjang untuk seperempat dan tiga perempat putaran. `turnInPlace` memeriksa batas, tapak sendiri dan rumput sebelum mengubah salinan peta. Tidak ada perubahan saat gagal. Putaran yang berhasil dapat dibatalkan. Penempatan benda baru dari kotak tetap mengikuti aturan penggantian versi 4.4.
- `frontend/scene.mjs` memutar pusat setiap komponen terhadap pusat tapak. `frontend/blocks.mjs` memutar geometri dan normal permukaan di shader WebGL. Denah, arah pratinjau, gambar kecil dan ukuran mengikuti orientasi benda. Sudut kamera tetap independen.
- Versi 4.5 membaca slot `bgIslands45` terlebih dahulu lalu mencoba `bgIslands42` (4.2–4.4) dan format lama pada asal peramban yang sama. Autosave hanya menulis ke kunci baru. Progres gelembung dan kuis tidak diubah. Simpanan berbasis berkas lokal bisa terpisah menurut lokasi berkas.
- Fungsi `coverage` menampilkan 100 × wet / 625 dengan paling banyak satu angka desimal dan koma Indonesia. Seluruh peta menjadi penyebut. Pembilang mencakup daratan dengan air setidaknya 20 mm dalam model, tanpa sungai, kolam, jembatan, rawa dan waduk. Bangunan dihitung sekali jika ada bagian tapak tergenang. Hasil ini menyatakan luas saat itu, bukan probabilitas banjir. Pengurutan AI dan perbandingan memakai data asli sebelum pembulatan.

Untuk menguji, jalankan `node tests/rotation.mjs`. Untuk Chrome dengan Node.js dan Playwright, buat ulang HTML lewat `node tests/standalone.cjs` lalu jalankan `node tests/rotation.cjs`.

[Belajar main • Jalur 14 gelembung](JELAJAH.md) tersedia di berkas luring dan http://127.0.0.1:8765/v4.5.2/ setelah server dijalankan.

Lihat [Tanya Ruru, cara kerja dan hasil uji](AI-KOTA.md). Bagian versi sebelumnya dipertahankan sebagai riwayat.

Buka [Panduan Pulau Hujan](../MULAI-DI-SINI.md) untuk bermain. Klik dua kali **Pulau-Hujan.html** untuk kota 25 × 25 dan kuis luring. Materi lab versi 3.0 di bawah ini tersedia melalui http://127.0.0.1:8765/lab.html setelah menjalankan start.cmd. Model AI lab tetap sama. Tanya Ruru memakai model kedua yang dilatih khusus untuk permainan.

# BanjirGuard 3.0 • Panduan teknis dan pemeliharaan

## Menjalankan aplikasi
Ekstrak semuanya ke folder yang dapat ditulis. Di Windows klik dua kali start.cmd atau gunakan python backend/server.py --open dari direktori BanjirGuard. Di Linux dan WSL gunakan sh start.sh. Demo memakai pustaka standar Python 3.11–3.14. Buka http://127.0.0.1:8765 jika tab tidak muncul. Gunakan Ctrl+C untuk berhenti. Tidak ada layanan awan, akses lokasi, model jarak jauh, akun, atau kunci API. Jangan membuka frontend/index.html langsung. Peramban membutuhkan server lokal untuk modul dan API.

Jika port telah dipakai, tutup proses BanjirGuard terdahulu atau gunakan $env:BG_PORT='8877' di PowerShell sebelum menjalankan server lalu buka alamat pada terminal. Perubahan port menghasilkan ruang penyimpanan peramban berbeda. Bila izin tulis gagal, ekstrak ulang ke direktori milik pengguna. Jangan jalankan dua salinan terhadap berkas catatan yang sama.

## Antarmuka dan aliran data
- frontend/index.html memuat app.mjs. style.css memberi tata letak dasar. theme.css mengatur warna, tampilan sempit, fokus dan gerakan. Tidak ada langkah bundel atau server pengembangan. Aplikasi sengaja memakai modul JS dan Python standar agar dapat dijalankan di ruang kelas tanpa pemasangan paket.
- frontend/water.mjs mendefinisikan step, budget dan mission. Fungsi yang sama digunakan untuk kedua kota, delapan pelajaran, tiga contoh lingkungan dan lima misi. Semua nilai fisik berupa asumsi pendidikan.
- frontend/terrain.mjs membentuk prisma, atap limasan dan tajuk poligonal. WebGL2 mengelompokkan instans dalam tiga jenis geometri dengan pencahayaan arah, proyeksi ortografis dan penyangga kedalaman. Konteks bersama menggambar kedua kanvas secara bergantian. Rasio gambar internal paling tinggi 2. Bayangan sederhana tidak memakai peta bayangan. Tidak ada model bangunan pihak ketiga.
- frontend/city.mjs menyediakan jalur Canvas 2D bila WebGL2 tidak tersedia. Arah berputar, zoom dan pergeseran kamera digunakan bersama. Sudut elevasi hanya untuk 3D. Tombol 2D, Pusatkan, pilihan objek terdekat, tombol panah dan Enter menyediakan alternatif interaksi. Objek dipilih dengan jarak dari jangkar proyeksi sehingga objek yang bertumpuk bisa sulit dipilih. Gunakan Kenali objek untuk membaca penjelasan tanpa menunjuk peta.
- frontend/lessons.mjs memuat parameter, penjelasan dan pilihan jawaban. Panel diskusi membandingkan tiga kondisi kawasan fiktif. panels.mjs menyajikan evaluasi dan perbandingan catatan. quiz.mjs memisahkan hasil belajar dari prediksi.
- backend/server.py menjalankan HTTP loopback, menyediakan berkas frontend, validasi, prediksi dan SQLite. Hanya artefak JSON lokal yang dibaca ketika server dimulai. Tidak ada endpoint pelatihan.

## Waktu dan volume air
Misalkan intensitas hujan r mm/jam, fraksi resapan g, kapasitas tanah k = 20 mm/jam, kapasitas saluran d mm/jam dan lama langkah h = durasi/24 jam. Untuk setiap kota mulai W = 0. Di tiap langkah hitung A = W + rh, I = min(A, gkh), D = min(A − I, dh), lalu W baru = A − I − D. I dan D diakumulasi. Dengan laju nonnegatif, I tidak melebihi A dan D tidak melebihi A − I. Jadi sisa nonnegatif dan jumlah hujan sama dengan resapan ditambah aliran keluar dan sisa. Pengujian satu jam 30, 0,5, 20, 8 menghasilkan 10 mm, 8 mm dan 12 mm.

Jam simulasi memiliki 24 langkah tetap masing-masing 160 milidetik waktu layar. Setiap pembaruan menghitung ulang neraca hingga langkah absolut. Jika peramban melewatkan bingkai, jumlah air tidak tergantung kecepatan gambar. Hanya gambar air diinterpolasi di antara dua nilai neraca. Partikel hujan deterministik memakai benih 7 yang sama. Opsi pengurangan gerak menonaktifkan tetes dan interpolasi. Jeda membekukan langkah, Ulangi memulai percobaan dengan masukan sama, Atur Ulang memulihkan kondisi awal putaran. Perubahan masukan membatalkan hasil sebelumnya. Sungai biru adalah unsur peta tetap. Genangan baru hanya digambar bila sisa positif.

Luas petak, lebar jalan yang berwarna biru dan tinggi visual tidak berskala fisik. Tidak ada saturasi tanah, aliran lintas daerah, topografi, arus balik, perubahan waktu intensitas, atau kalibrasi terhadap kota nyata. Lihat README untuk pemetaan masukan. Jangan menghubungkan skor AI dengan mm/jam tanpa bukti kalibrasi.

## API lokal
|Permintaan|Masukan atau hasil|
|---|---|
|GET /api/model|Versi, nama fitur terurut, profil latih, himpunan nilai, koefisien dan metrik|
|POST /api/predict|Objek JSON dengan tepat 20 kunci. Mengembalikan score dan version. Angka harus hingga, bukan boolean dan termasuk support per fitur.|
|GET /api/evaluation|Ukuran pembagian dan kenaikan MAE validasi setelah pengacakan|
|GET /api/plot/prediksi, /api/plot/residu, /api/plot/permutasi|SVG validasi, hanya jika identitas model dan SHA-256 cocok dengan manifest|
|GET /api/history|Daftar catatan terbaru dahulu|
|POST /api/history|Objek name dan state, mengembalikan id|
|PATCH /api/history/{id}|Objek dengan name baru, isi numerik tetap|
|DELETE /api/history/{id}|Hapus satu catatan|

Contoh PowerShell saat server menyala

```powershell
$url = 'http://127.0.0.1:8765/api'
$m = Invoke-RestMethod "$url/model"
$profil = [ordered]@{}
for ($i=0; $i -lt $m.features.Count; $i++) {
    $profil[$m.features[$i]] = $m.profile[$i]
}
Invoke-RestMethod "$url/predict" -Method Post -ContentType 'application/json' -Body ($profil | ConvertTo-Json)
```

Profil awal memberi 0,450 dan DrainageSystems = 0 memberi 0,400. Presisi pemeriksaan numerik 10⁻¹², tampilan hingga tiga angka desimal dengan toleransi 0,0005. Respons 400 untuk masukan salah, 403 untuk asal asing, 404 untuk alamat tak dikenal, 409 untuk grafik berbeda versi, 503 untuk model atau grafik yang tidak tersedia. Isi permintaan maksimum 64.000 byte. Server ini hanya untuk komputer lokal tepercaya.

## Catatan dan penilaian
SQLite menyimpan tabel runs dengan id, name dan body berupa JSON. State menyimpan params, tick, outputs, seed, version, modelVersion, ai, budget, moves, mode, mi, guess, reason serta screen. Anggaran satuannya juta rupiah. Profil dan indeks disimpan ketika kegiatan AI sudah dilakukan. Jika model tidak digunakan, ai bernilai null. Perbandingan memakai hasil tersimpan. Perbedaan versi atau perhitungan membuat hasil lama dibuka sebagai arsip tanpa menimpa keluaran. Untuk migrasi cadangkan riwayat.sqlite setelah menghentikan server. Berkas ini tidak masuk paket.

Kunci penyimpanan peramban bg untuk keadaan terakhir, bgBadges untuk nomor misi tuntas, bg-learning-1 untuk kuis berpasangan yang disetujui. Kuis awal dan akhir harus dikerjakan dalam satu tab tanpa muat ulang. Tidak ada penyimpanan otomatis jawaban kuis ke server. Rekap menampilkan rata-rata selisih dan persentase benar tiap topik. Analisis tambahan dan batas interpretasi dijelaskan dalam EVALUASI.md. Hapus catatan lokal setelah kegiatan sesuai izin. Ekspor yang sudah diunduh merupakan salinan terpisah.

## Pengembangan dan pengujian
Jalankan dari folder BanjirGuard. Node hanya untuk pengujian, bukan demo. Tes browser memakai Playwright, Chrome, port 18972 dan 18973 serta data sementara. Gunakan npm install --no-save playwright di salinan pengembangan jika belum tersedia. Bila nama perintah Python berbeda, isi BG_PYTHON dengan jalur absolut python.exe.

```text
python -B tests/smoke.py
python -B tests/learning.py
node tests/water.mjs
node tests/chrome.cjs
node tests/complete.cjs
```

Untuk audit numerik, gunakan lingkungan virtual Python 3.12 terpisah dengan paket di requirements.lock, kemudian python ai/training/verify.py "jalur/archive (1).zip". Skrip ini membaca ZIP, memeriksa sidik, kecocokan parameter hasil latih dan metrik validasi, serta menulis ulang grafik dan manifest. Tidak mengevaluasi ulang data uji. Untuk replikasi lima model gunakan python ai/training/train.py "jalur/archive (1).zip" --full hanya di salinan khusus reproduksi. Run baru memperoleh identitas berbeda agar catatan lama tetap historis. Jalur lengkap menghasilkan sum.joblib, model.json, catatan audit, metrik, grafik PNG dan grafik validasi SVG. Mode tanpa --full hanya untuk pembanding pengembangan dan tidak memperbarui grafik lengkap. Jangan gunakan data uji sebagai umpan balik pengembangan atau memuat artefak joblib dari sumber tak tepercaya.

Jika mengubah persamaan, naikkan versi air-1 beserta logika migrasi dan pengujian. Jika mengubah dukungan fitur, lakukan audit ulang dan beri versi baru. Perubahan butir kuis perlu kunci penyimpanan baru agar dua instrumen berbeda tidak digabungkan.

## Pemeliharaan permainan 4.1

- frontend/island.mjs menyimpan 625 sel secara berurutan per baris. Indeks i = 25y + x. Sel pertama sebuah tapak menyimpan kunci benda, sel lain menyimpan @ diikuti indeks pemilik. Fungsi cells menghitung satu persegi panjang utuh. edit menyiapkan salinan baru atau mengembalikan null jika tidak muat. valid menolak referensi rusak. Ubah items, sizes, warna, glyph dan model 3D bersama ketika menambah jenis benda.
- start menyalin jenis penutup tanah ke tiap sel sebelum simulasi. Besar resapan berlaku per petak. Fungsi affected mengumpulkan indeks pemilik unik jika minimal satu petak bangunan mencapai ambang 20 mm. Perairan dan jembatan tidak dihitung sebagai darat. Parameter benda baru bersifat ilustratif.
- play.mjs menyimpan seperempat putaran pada cam.turn dari 0 sampai 3. Sudut awal dalam radian adalah 0,62 pada 3D dan 0 pada denah. Keduanya menambahkan turn × π/2. scene.mjs menggambar satu benda pada pusat tapaknya, memproyeksikan koordinat melalui kamera dan membalik proyeksi untuk memilih petak. Koordinat dunia, sumber air, tetangga dan arah aliran tetap.
- quiz.mjs dipakai bersama oleh permainan dan lab. Mode permainan memberikan fungsi untuk membuka pilihan kota setelah kuis awal. sound.mjs membuat nada 80 ms pada aktivasi tombol melalui Web Audio. Status tersimpan pada bgSound. Tidak perlu berkas audio atau jaringan.
- Jalankan node tests/standalone.cjs untuk menyatukan modul ke Pulau-Hujan.html lalu uji ulang. Jalankan node tests/pulau.mjs, node tests/pulau.cjs, node tests/offline.cjs dan node tests/revision.cjs dari direktori BanjirGuard. Tiga tes .cjs terakhir menggunakan Playwright dan Chrome. BG_PYTHON dapat menunjuk ke python.exe untuk pengujian server. BG_SHOTS dapat menunjuk ke folder tangkapan layar yang sudah ada.
